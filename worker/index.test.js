import { describe, expect, it, vi, afterEach } from 'vitest';
import worker from './index.js';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Portfolio Cloudflare Worker /api/contact', () => {
  it('passes non-API requests through to env.ASSETS', async () => {
    const assetResponse = new Response('<html>ok</html>', { status: 200 });
    const fetchMock = vi.fn().mockResolvedValue(assetResponse);
    const req = new Request('https://denesh-portfolio.workers.dev/');

    const res = await worker.fetch(req, { ASSETS: { fetch: fetchMock } });
    expect(res.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it('rejects invalid contact submissions with HTTP 400', async () => {
    const req = new Request('https://denesh-portfolio.workers.dev/api/contact', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ name: 'A', email: 'bad', message: 'hi' }),
    });

    const res = await worker.fetch(req, {});
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.ok).toBe(false);
  });

  it('quietly drops honeypot spam submissions without calling upstream', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const req = new Request('https://denesh-portfolio.workers.dev/api/contact', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        name: 'Spam Bot',
        email: 'bot@spam.example',
        message: 'Buy crypto now at our sketchy website!',
        website: 'http://spam.example',
      }),
    });

    const res = await worker.fetch(req, { GAS_PORTFOLIO_WEBHOOK_URL: 'https://script.google.com/macros/s/test/exec' });
    expect(res.status).toBe(200);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('relays valid client inquiry to Apps Script and returns 200 OK with leadId', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ ok: true, leadId: 'PL-105' }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      })
    );

    const req = new Request('https://denesh-portfolio.workers.dev/api/contact', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        intent: 'client',
        selectedPackage: 'Website + Live Automation (RM 950)',
        name: 'Encik Hafiz',
        email: 'hafiz@workshop.my',
        phone: '012-3456789',
        organization: 'Klang Auto Care',
        message: 'Looking for a website with live booking for my detailing shop.',
      }),
    });

    const res = await worker.fetch(req, {
      GAS_PORTFOLIO_WEBHOOK_URL: 'https://script.google.com/macros/s/demo/exec',
      GAS_PORTFOLIO_SECRET: 'topsecret123',
    });

    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data).toEqual({ ok: true, leadId: 'PL-105' });
    expect(fetchSpy).toHaveBeenCalledOnce();
    const [calledUrl, calledInit] = fetchSpy.mock.calls[0];
    expect(String(calledUrl)).toContain('secret=topsecret123');
    expect(calledInit.redirect).toBe('follow');
  });

  it('returns 503 when GAS_PORTFOLIO_WEBHOOK_URL is not configured', async () => {
    const req = new Request('https://denesh-portfolio.workers.dev/api/contact', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        intent: 'hiring',
        name: 'Sarah Tan',
        email: 'sarah@company.my',
        message: 'Would love to schedule a technical interview this week.',
      }),
    });

    const res = await worker.fetch(req, {});
    expect(res.status).toBe(503);
  });
});
