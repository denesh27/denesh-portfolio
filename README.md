# Denesh Baskaran — Portfolio

Executive dual-audience portfolio built with **Vite + React + TypeScript + Tailwind CSS v4**, engineered for both **Software Engineering recruiters** and **Malaysian SME web/automation clients**.

> The original static HTML/CSS/JS portfolio is archived cleanly on the `legacy-static` git branch.

## Local Development

```bash
npm install
npm run dev
```

## Verification & Production Build

```bash
npm run typecheck
npm test
npm run build
npm run preview
```

## RM0 Contact Form Automation (Google Apps Script + Cloudflare `/api/contact`)

When deployed on Cloudflare Workers, submitting the portfolio Contact form posts to `/api/contact` (`worker/index.js`), which relays cleanly to `automation/PortfolioLeadCRM.gs`:
- Logs every recruiter or client lead into a Google Sheet (`Leads` tab) with Lead IDs (`PL-101`, `PL-102`, ...).
- Emails you immediately (`[HIRING LEAD]` or `[CLIENT LEAD]`) with 1-tap Email & WhatsApp reply buttons.
- Sends a tailored auto-reply confirmation to the sender (Resume PDF + GitHub/LinkedIn for recruiters; live Kilat Studio & SejukKlang demos for business clients).

### 3-Step Setup
1. Open Google Sheets → create a sheet named **Denesh Portfolio Leads** → **Extensions → Apps Script** → paste `automation/PortfolioLeadCRM.gs`.
2. In Apps Script **Project Settings → Script Properties**, add `PORTFOLIO_SECRET` (any secret passphrase), then **Deploy → New deployment → Web app** (`Execute as: Me`, `Who has access: Anyone`).
3. In **Cloudflare Dashboard → Workers & Pages → `denesh-portfolio` → Settings → Variables and Secrets (Runtime)**, add:
   - `GAS_PORTFOLIO_WEBHOOK_URL` (your Apps Script Web App `/exec` URL)
   - `GAS_PORTFOLIO_SECRET` (matching `PORTFOLIO_SECRET`)

If those runtime variables are not set yet (e.g. local preview), the form gracefully provides instant pre-filled **WhatsApp** & **Email** handoff buttons so zero leads are ever lost.
