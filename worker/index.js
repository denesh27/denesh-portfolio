const MAX_BODY_BYTES = 16 * 1024;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}

async function readBoundedText(request, maxBytes) {
  const contentLength = Number(request.headers.get('content-length') || '0');
  if (Number.isFinite(contentLength) && contentLength > maxBytes) {
    throw new Error('PAYLOAD_TOO_LARGE');
  }

  if (!request.body) return '';

  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let total = 0;
  let text = '';

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        throw new Error('PAYLOAD_TOO_LARGE');
      }
      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
    return text;
  } finally {
    reader.releaseLock();
  }
}

function validateContactPayload(body) {
  const name = String(body?.name ?? '').trim();
  const email = String(body?.email ?? '').trim();
  const message = String(body?.message ?? '').trim();
  const intent = body?.intent === 'client' ? 'client' : 'hiring';
  const phone = String(body?.phone ?? '').trim().slice(0, 40);
  const organization = String(body?.organization ?? '').trim().slice(0, 160);
  const selectedPackage = String(body?.selectedPackage ?? '').trim().slice(0, 120);
  const honeypot = String(body?.website ?? '').trim();

  if (honeypot) {
    return { isSpam: true };
  }

  if (name.length < 2 || !EMAIL_REGEX.test(email) || message.length < 10) {
    return { error: 'Please provide a valid name, email, and message (at least 10 characters).' };
  }

  return {
    isSpam: false,
    data: {
      intent,
      selectedPackage,
      name: name.slice(0, 120),
      email: email.slice(0, 160),
      phone,
      organization,
      message: message.slice(0, 2000),
    },
  };
}

async function handleContactPost(request, env) {
  let rawText;
  try {
    rawText = await readBoundedText(request, MAX_BODY_BYTES);
  } catch (err) {
    if (err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE') {
      return jsonResponse({ ok: false, error: 'Payload too large.' }, 413);
    }
    return jsonResponse({ ok: false, error: 'Unable to read request body.' }, 400);
  }

  let parsed;
  try {
    parsed = rawText ? JSON.parse(rawText) : {};
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON payload.' }, 400);
  }

  const checked = validateContactPayload(parsed);
  if (checked.isSpam) {
    return jsonResponse({ ok: true, leadId: 'PL-FILTERED' }, 200);
  }
  if (checked.error) {
    return jsonResponse({ ok: false, error: checked.error }, 400);
  }

  const webhookUrl = typeof env?.GAS_PORTFOLIO_WEBHOOK_URL === 'string'
    ? env.GAS_PORTFOLIO_WEBHOOK_URL.trim()
    : '';
  const webhookSecret = typeof env?.GAS_PORTFOLIO_SECRET === 'string'
    ? env.GAS_PORTFOLIO_SECRET.trim()
    : '';

  if (!webhookUrl) {
    console.warn(JSON.stringify({ event: 'contact_webhook_unconfigured' }));
    return jsonResponse({ ok: false, error: 'Automation webhook not configured.' }, 503);
  }

  let targetUrl;
  try {
    const parsedUrl = new URL(webhookUrl);
    if (webhookSecret) {
      parsedUrl.searchParams.set('secret', webhookSecret);
    }
    targetUrl = parsedUrl.toString();
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid webhook URL configuration.' }, 500);
  }

  try {
    const upstream = await fetch(targetUrl, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      redirect: 'follow',
      signal: AbortSignal.timeout(12000),
      body: JSON.stringify({
        ...checked.data,
        secret: webhookSecret || undefined,
      }),
    });

    const responseText = await upstream.text();
    let upstreamJson = null;
    try {
      upstreamJson = JSON.parse(responseText);
    } catch {
      upstreamJson = null;
    }

    if (!upstream.ok || (upstreamJson && upstreamJson.ok === false)) {
      console.error(
        JSON.stringify({
          event: 'contact_upstream_error',
          status: upstream.status,
          intent: checked.data.intent,
        })
      );
      return jsonResponse({ ok: false, error: 'Upstream automation error.' }, 502);
    }

    console.log(
      JSON.stringify({
        event: 'contact_lead_logged',
        intent: checked.data.intent,
        leadId: upstreamJson?.leadId ?? 'OK',
      })
    );

    return jsonResponse(
      {
        ok: true,
        leadId: upstreamJson?.leadId ?? null,
      },
      200
    );
  } catch (err) {
    console.error(
      JSON.stringify({
        event: 'contact_upstream_timeout_or_network',
        message: err instanceof Error ? err.message : String(err),
      })
    );
    return jsonResponse({ ok: false, error: 'Unable to reach lead automation service.' }, 502);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/contact') {
      if (request.method === 'POST') {
        return handleContactPost(request, env);
      }
      if (request.method === 'GET') {
        return jsonResponse({ ok: true, endpoint: '/api/contact', configured: Boolean(env?.GAS_PORTFOLIO_WEBHOOK_URL) }, 200);
      }
      return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405);
    }

    if (env?.ASSETS && typeof env.ASSETS.fetch === 'function') {
      return env.ASSETS.fetch(request);
    }

    return new Response('Not Found', { status: 404 });
  },
};
