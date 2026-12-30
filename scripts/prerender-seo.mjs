import fs from 'node:fs/promises';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');

const notFoundHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>404 — Page Not Found | Denesh Baskaran</title>
    <meta name="robots" content="noindex" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        min-height: 100dvh;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #F8FAFC;
        color: #0F172A;
        font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        padding: 24px;
        text-align: center;
      }
      .card { max-width: 440px; }
      .pill {
        display: inline-block;
        font-family: "JetBrains Mono", ui-monospace, monospace;
        font-size: 12px;
        font-weight: 600;
        color: #1D4ED8;
        background: #FFFFFF;
        border: 1px solid #E2E8F0;
        border-radius: 999px;
        padding: 6px 14px;
      }
      h1 { margin-top: 20px; font-size: 32px; letter-spacing: -0.025em; }
      p { margin-top: 12px; font-size: 15px; line-height: 1.6; color: #475569; }
      a {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        margin-top: 28px;
        min-height: 48px;
        padding: 0 24px;
        border-radius: 999px;
        background: #0F172A;
        color: #FFFFFF;
        text-decoration: none;
        font-size: 14px;
        font-weight: 600;
      }
      a:hover { background: #1D4ED8; }
    </style>
  </head>
  <body>
    <main class="card">
      <span class="pill">404 · PAGE NOT FOUND</span>
      <h1>This page doesn't exist.</h1>
      <p>Head back to Denesh Baskaran's portfolio to view live engineering builds, client automation solutions, or get in touch.</p>
      <a href="/">← Back to Portfolio</a>
    </main>
  </body>
</html>
`;

async function main() {
  await fs.writeFile(path.join(distDir, '404.html'), notFoundHtml, 'utf8');
  console.log('Emitted dist/404.html for Cloudflare Workers 404-page handling.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
