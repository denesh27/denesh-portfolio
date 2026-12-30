/**
 * Denesh Baskaran — Portfolio Lead Automation (RM0 Google Apps Script)
 *
 * What it does:
 * 1. Logs every portfolio inquiry (Recruiter or Business Client) into Google Sheets ("Leads").
 * 2. Sends an instant HTML alert email to Denesh with 1-tap Email & WhatsApp reply buttons.
 * 3. Sends a smart, tailored confirmation auto-reply to the sender:
 *    - Hiring / Recruiter -> includes Resume PDF, GitHub & LinkedIn links
 *    - Business Client    -> includes selected package & live Kilat Studio / SejukKlang demos
 *
 * Setup (2 minutes):
 * 1. Open Google Sheets -> Create a new sheet named "Denesh Portfolio Leads".
 * 2. Extensions -> Apps Script -> Paste this entire file and save.
 * 3. In Project Settings -> Script Properties, add:
 *      PORTFOLIO_SECRET = <your_random_secret_string>
 * 4. Click Deploy -> New deployment -> Web app:
 *      Execute as: Me
 *      Who has access: Anyone
 * 5. Copy the Web App URL (https://script.google.com/macros/s/.../exec) and set
 *    GAS_PORTFOLIO_WEBHOOK_URL + GAS_PORTFOLIO_SECRET in Cloudflare Workers Runtime Variables.
 */

const CONFIG = {
  OWNER_NAME: 'Denesh Baskaran',
  OWNER_EMAIL: 'denesh040427@gmail.com',
  OWNER_PHONE_DISPLAY: '010-259-4127',
  OWNER_WHATSAPP: '60102594127',
  PORTFOLIO_URL: 'https://denesh-portfolio.denesh040427.workers.dev',
  RESUME_URL: 'https://denesh-portfolio.denesh040427.workers.dev/DENESH_BASKARAN_RESUME.pdf',
  KILAT_DEMO_URL: 'https://kilat-studio-klang.denesh040427.workers.dev/',
  SEJUKKLANG_DEMO_URL: 'https://sejukklang-aircond.denesh040427.workers.dev/',
  GITHUB_URL: 'https://github.com/denesh27',
  LINKEDIN_URL: 'https://www.linkedin.com/in/denesh-baskaran/',
  SHEET_NAME: 'Leads',
};

function getOrCreateLeadsSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.SHEET_NAME);
    const headers = [
      'Lead ID',
      'Timestamp',
      'Inquiry Type',
      'Selected Package',
      'Name',
      'Email',
      'Phone / WhatsApp',
      'Company / Business',
      'Message',
      'Status',
    ];
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet
      .getRange(1, 1, 1, headers.length)
      .setBackground('#0F172A')
      .setFontColor('#FFFFFF')
      .setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function escapeHtml_(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizePhoneForWa_(rawPhone) {
  const digits = String(rawPhone || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('60')) return digits;
  if (digits.startsWith('0')) return '60' + digits.slice(1);
  return digits;
}

function jsonOut_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doGet() {
  return jsonOut_({ ok: true, service: 'Denesh Portfolio Lead CRM', status: 'healthy' });
}

function doPost(e) {
  try {
    const expectedSecret = PropertiesService.getScriptProperties().getProperty('PORTFOLIO_SECRET') || '';
    const rawBody = (e && e.postData && e.postData.contents) || '{}';
    const body = JSON.parse(rawBody);
    const incomingSecret = (e && e.parameter && e.parameter.secret) || body.secret || '';

    if (expectedSecret && incomingSecret !== expectedSecret) {
      return jsonOut_({ ok: false, error: 'Unauthorized' });
    }

    const intent = body.intent === 'client' ? 'client' : 'hiring';
    const name = String(body.name || '').trim().slice(0, 120);
    const email = String(body.email || '').trim().slice(0, 160);
    const phone = String(body.phone || '').trim().slice(0, 40);
    const organization = String(body.organization || '').trim().slice(0, 160);
    const selectedPackage = String(body.selectedPackage || '').trim().slice(0, 120);
    const message = String(body.message || '').trim().slice(0, 2000);

    if (name.length < 2 || !email || message.length < 10) {
      return jsonOut_({ ok: false, error: 'Missing required fields' });
    }

    const sheet = getOrCreateLeadsSheet_();
    const nextNum = Math.max(101, sheet.getLastRow() + 100);
    const leadId = 'PL-' + nextNum;
    const timestamp = Utilities.formatDate(new Date(), 'Asia/Kuala_Lumpur', 'yyyy-MM-dd HH:mm:ss');
    const typeLabel = intent === 'hiring' ? 'Hiring / SE Role' : 'Business Client';

    sheet.appendRow([
      leadId,
      timestamp,
      typeLabel,
      selectedPackage || '-',
      name,
      email,
      phone || '-',
      organization || '-',
      message,
      'New',
    ]);

    sendOwnerAlert_({
      leadId,
      timestamp,
      intent,
      typeLabel,
      selectedPackage,
      name,
      email,
      phone,
      organization,
      message,
    });

    sendSenderAutoReply_({
      leadId,
      intent,
      selectedPackage,
      name,
      email,
    });

    return jsonOut_({ ok: true, leadId: leadId });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

function sendOwnerAlert_(lead) {
  const tag = lead.intent === 'hiring' ? '[HIRING LEAD]' : '[CLIENT LEAD]';
  const subject = `${tag} ${lead.leadId} — ${lead.name}${lead.organization ? ' (' + lead.organization + ')' : ''}`;
  const waDigits = normalizePhoneForWa_(lead.phone);
  const waLink = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent(
        `Hi ${lead.name}, thanks for reaching out via my portfolio (${lead.leadId})!`
      )}`
    : '';

  const htmlBody = `
    <div style="font-family:Inter,Segoe UI,Arial,sans-serif;max-width:600px;margin:0 auto;color:#0F172A;background:#F8FAFC;padding:24px;border-radius:16px;">
      <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:24px;">
        <p style="margin:0;font-size:12px;font-weight:700;color:#1D4ED8;letter-spacing:0.08em;text-transform:uppercase;">
          ${escapeHtml_(tag)} · ${escapeHtml_(lead.leadId)}
        </p>
        <h2 style="margin:8px 0 16px;font-size:20px;color:#0F172A;">New Portfolio Inquiry from ${escapeHtml_(lead.name)}</h2>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr><td style="padding:6px 0;color:#475569;width:140px;">Type</td><td style="padding:6px 0;font-weight:600;">${escapeHtml_(lead.typeLabel)}</td></tr>
          ${lead.selectedPackage ? `<tr><td style="padding:6px 0;color:#475569;">Package</td><td style="padding:6px 0;font-weight:600;color:#1D4ED8;">${escapeHtml_(lead.selectedPackage)}</td></tr>` : ''}
          <tr><td style="padding:6px 0;color:#475569;">Email</td><td style="padding:6px 0;"><a href="mailto:${escapeHtml_(lead.email)}" style="color:#1D4ED8;">${escapeHtml_(lead.email)}</a></td></tr>
          ${lead.phone ? `<tr><td style="padding:6px 0;color:#475569;">Phone / WA</td><td style="padding:6px 0;">${escapeHtml_(lead.phone)}</td></tr>` : ''}
          ${lead.organization ? `<tr><td style="padding:6px 0;color:#475569;">Company</td><td style="padding:6px 0;">${escapeHtml_(lead.organization)}</td></tr>` : ''}
          <tr><td style="padding:6px 0;color:#475569;">Submitted</td><td style="padding:6px 0;">${escapeHtml_(lead.timestamp)} MYT</td></tr>
        </table>
        <div style="margin-top:16px;padding:14px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;font-size:14px;line-height:1.6;white-space:pre-wrap;">${escapeHtml_(lead.message)}</div>
        <div style="margin-top:20px;">
          <a href="mailto:${escapeHtml_(lead.email)}?subject=${encodeURIComponent('Re: Your inquiry to Denesh Baskaran (' + lead.leadId + ')')}" style="display:inline-block;padding:10px 18px;background:#0F172A;color:#FFFFFF;text-decoration:none;border-radius:999px;font-size:13px;font-weight:600;margin-right:8px;">Reply by Email</a>
          ${waLink ? `<a href="${waLink}" style="display:inline-block;padding:10px 18px;background:#15803D;color:#FFFFFF;text-decoration:none;border-radius:999px;font-size:13px;font-weight:600;">Reply on WhatsApp</a>` : ''}
        </div>
      </div>
    </div>
  `;

  MailApp.sendEmail({
    to: CONFIG.OWNER_EMAIL,
    replyTo: lead.email,
    subject: subject,
    htmlBody: htmlBody,
  });
}

function sendSenderAutoReply_(lead) {
  const isHiring = lead.intent === 'hiring';
  const subject = isHiring
    ? `Thanks for reaching out — Denesh Baskaran (${lead.leadId})`
    : `Received your project inquiry (${lead.leadId}) — Denesh Baskaran`;

  const resourceBlock = isHiring
    ? `
      <p style="margin:14px 0 8px;font-size:14px;color:#334155;">For your convenience, here are my direct engineering links:</p>
      <ul style="margin:0;padding-left:18px;font-size:14px;line-height:1.8;color:#334155;">
        <li><a href="${CONFIG.RESUME_URL}" style="color:#1D4ED8;font-weight:600;">Download Resume PDF</a></li>
        <li><a href="${CONFIG.GITHUB_URL}" style="color:#1D4ED8;font-weight:600;">GitHub (github.com/denesh27)</a></li>
        <li><a href="${CONFIG.LINKEDIN_URL}" style="color:#1D4ED8;font-weight:600;">LinkedIn Profile</a></li>
      </ul>
    `
    : `
      ${lead.selectedPackage ? `<p style="margin:12px 0;padding:10px 14px;background:#EFF6FF;border:1px solid #BFDBFE;border-radius:10px;font-size:13px;color:#1E3A8A;"><strong>Selected Package:</strong> ${escapeHtml_(lead.selectedPackage)}</p>` : ''}
      <p style="margin:14px 0 8px;font-size:14px;color:#334155;">While I review your brief, feel free to test two of my live Malaysian business demos:</p>
      <ul style="margin:0;padding-left:18px;font-size:14px;line-height:1.8;color:#334155;">
        <li><a href="${CONFIG.KILAT_DEMO_URL}" style="color:#1D4ED8;font-weight:600;">Kilat Studio Klang — 3D Showroom &amp; Live Bay Booking</a></li>
        <li><a href="${CONFIG.SEJUKKLANG_DEMO_URL}" style="color:#1D4ED8;font-weight:600;">SejukKlang Aircond — Local SEO &amp; RM0 Executive CRM</a></li>
      </ul>
    `;

  const htmlBody = `
    <div style="font-family:Inter,Segoe UI,Arial,sans-serif;max-width:580px;margin:0 auto;color:#0F172A;background:#F8FAFC;padding:24px;border-radius:16px;">
      <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:24px;">
        <p style="margin:0;font-size:12px;font-weight:700;color:#1D4ED8;letter-spacing:0.08em;text-transform:uppercase;">
          REFERENCE · ${escapeHtml_(lead.leadId)}
        </p>
        <h2 style="margin:8px 0 12px;font-size:20px;color:#0F172A;">Hi ${escapeHtml_(lead.name)},</h2>
        <p style="margin:0;font-size:14px;line-height:1.65;color:#334155;">
          Thank you for getting in touch via my portfolio. I've received your note and will reply personally within a few hours.
        </p>
        ${resourceBlock}
        <p style="margin:18px 0 0;font-size:14px;line-height:1.6;color:#334155;">
          Need a faster response? You can also WhatsApp me directly at
          <a href="https://wa.me/${CONFIG.OWNER_WHATSAPP}" style="color:#15803D;font-weight:600;">${CONFIG.OWNER_PHONE_DISPLAY}</a>.
        </p>
        <p style="margin:18px 0 0;font-size:14px;color:#0F172A;font-weight:600;">
          Best regards,<br/>${CONFIG.OWNER_NAME}<br/>
          <span style="font-weight:400;font-size:12px;color:#64748B;">Software Engineer &amp; Web Automation Builder · Klang Valley, MY</span>
        </p>
      </div>
    </div>
  `;

  MailApp.sendEmail({
    to: lead.email,
    replyTo: CONFIG.OWNER_EMAIL,
    subject: subject,
    htmlBody: htmlBody,
  });
}

/**
 * Run once inside Apps Script editor to grant Sheet & Mail permissions and test row logging.
 */
function testPortfolioAutomation() {
  const sheet = getOrCreateLeadsSheet_();
  Logger.log('Leads sheet ready: ' + sheet.getName() + ' (rows: ' + sheet.getLastRow() + ')');
}
