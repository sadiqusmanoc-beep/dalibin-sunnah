import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const playwrightCoreCandidates = [
  process.env.PLAYWRIGHT_CORE_PATH,
  '/tmp/pdfgen/node_modules/playwright-core',
  'playwright-core',
].filter(Boolean);

let chromium;
for (const candidate of playwrightCoreCandidates) {
  try {
    ({chromium} = require(candidate));
    if (chromium) break;
  } catch {
    // Try next candidate
  }
}
if (!chromium) {
  throw new Error('Could not load playwright-core from PLAYWRIGHT_CORE_PATH or node_modules.');
}

const root = process.cwd();
const websiteDir = path.join(root, 'website');
const outputPdf = path.join(websiteDir, 'Hayatuka-Ya-Ghulam.pdf');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

function findBrowserExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return undefined;
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  const resolved = path.resolve(websiteDir, rel);
  if (!resolved.startsWith(websiteDir) || !fs.existsSync(resolved) || fs.statSync(resolved).isDirectory()) {
    res.statusCode = 404;
    res.end('Not found');
    return;
  }
  const ext = path.extname(resolved).toLowerCase();
  res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
  fs.createReadStream(resolved).pipe(res);
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const {port} = server.address();

let browser;
try {
  const executablePath = findBrowserExecutable();
  browser = await chromium.launch({
    ...(executablePath ? {executablePath} : {}),
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  });
  const page = await browser.newPage();
  await page.goto(`http://127.0.0.1:${port}/hayatuka-ya-ghulam.html`, {
    waitUntil: 'networkidle',
    timeout: 30000,
  }).catch(() => {});

  await page.evaluate(async () => {
    if (document.fonts && document.fonts.ready) {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 6000)),
      ]);
    }
  });

  await page.pdf({
    path: outputPdf,
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
  });

  const stat = fs.statSync(outputPdf);
  if (stat.size < 50_000) {
    throw new Error(`Generated PDF unexpectedly small (${stat.size} bytes).`);
  }
  console.log(`Generated ${outputPdf} (${(stat.size / 1024).toFixed(1)} KB)`);
} finally {
  if (browser) await browser.close();
  server.close();
}
