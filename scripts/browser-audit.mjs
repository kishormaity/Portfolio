import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

// Load playwright-core and axe-core from local node_modules or scratch verification dir
const require = createRequire(import.meta.url);
function resolveTool(pkg) {
  for (const base of [
    process.cwd(),
    path.resolve(
      'C:/Users/BIT/.gemini/antigravity/brain/473f7ab5-8e63-497a-b828-75a9d8520ebd/scratch/verify',
    ),
  ]) {
    const candidate = path.join(base, 'node_modules', pkg);
    if (fs.existsSync(candidate)) {
      return require(candidate);
    }
  }
  throw new Error(`Cannot locate ${pkg}. Install playwright-core and axe-core to run browser audits.`);
}

const { chromium } = resolveTool('playwright-core');
const axe = resolveTool('axe-core');

const BASE_URL = process.env.PORTFOLIO_AUDIT_URL ?? 'http://127.0.0.1:4173';
const SCREENSHOT_DIR = path.resolve('audit-artifacts/screenshots');
fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

const ROUTES = [
  '/',
  '/projects',
  '/projects/wayfarer',
  '/projects/intellidocs',
  '/projects/neuroroute',
  '/projects/nexuron-order-resolution-agent',
  '/projects/vaani',
  '/projects/bangkok-buildable',
  '/projects/ai-risk-sentinel',
  '/projects/training-wheels',
  '/about',
  '/journey',
  '/contact',
];

const VIEWPORTS = [
  { name: '360', width: 360, height: 800 },
  { name: '390', width: 390, height: 844 },
  { name: '768', width: 768, height: 1024 },
  { name: '1024', width: 1024, height: 768 },
  { name: '1440', width: 1440, height: 900 },
  { name: '1920', width: 1920, height: 1080 },
];

const CORE_ROUTES = ['/', '/projects', '/projects/wayfarer', '/about', '/journey', '/contact'];

async function run() {
  const browser = await chromium.launch({
    executablePath:
      process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
    args: ['--no-sandbox'],
  });

  const errors = [];
  const axeViolations = [];
  const overflowIssues = [];
  const seoChecks = [];
  const internalLinkFailures = [];

  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(`Console error on ${page.url()}: ${msg.text()}`);
      }
    });
    page.on('pageerror', (err) => {
      errors.push(`Page error on ${page.url()}: ${err.message}`);
    });
    page.on('requestfailed', (req) => {
      if (req.url().startsWith(BASE_URL)) {
        errors.push(`Failed internal request ${req.url()}: ${req.failure()?.errorText}`);
      }
    });

    // 1. Check non-JS static HTML metadata (curl/fetch equivalent) + hydrated SEO + internal links
    for (const route of ROUTES) {
      const staticRes = await fetch(`${BASE_URL}${route}`);
      const staticHtml = await staticRes.text();
      const staticTitleMatch = staticHtml.match(/<title>([\s\S]*?)<\/title>/i);
      const staticOgTitleMatch = staticHtml.match(
        /<meta\s+property="og:title"\s+content="([^"]*)"/i,
      );
      const staticForbidden = /deoghar|off[- ]campus|pravas|r(?:\u00e9sum[e\u00e9]|esum\u00e9)/i.test(
        staticHtml,
      );
      if (staticForbidden) {
        errors.push(`Forbidden stale text found in static HTML for ${route}`);
      }

      await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle' });
      await page.waitForSelector('h1');

      const seo = await page.evaluate(() => ({
        title: document.title,
        description:
          document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '',
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? '',
        h1Count: document.querySelectorAll('h1').length,
        h1Text: document.querySelector('h1')?.textContent?.trim() ?? '',
        internalHrefs: Array.from(document.querySelectorAll('a[href^="/"]')).map((a) =>
          a.getAttribute('href'),
        ),
      }));

      for (const href of seo.internalHrefs) {
        if (!href) continue;
        const cleanHref = href.split('#')[0] || '/';
        const check = await fetch(`${BASE_URL}${cleanHref}`);
        if (!check.ok) {
          internalLinkFailures.push({ route, href, status: check.status });
        }
      }

      seoChecks.push({
        route,
        staticStatus: staticRes.status,
        staticTitle: staticTitleMatch?.[1] ?? '',
        staticOgTitle: staticOgTitleMatch?.[1] ?? '',
        hydratedTitle: seo.title,
        canonical: seo.canonical,
        h1Count: seo.h1Count,
        h1Text: seo.h1Text,
      });
    }

    // 2. Run axe-core WCAG 2.2 AA across core routes
    for (const route of CORE_ROUTES) {
      await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle' });
      await page.waitForSelector('h1');
      await page.addScriptTag({ content: axe.source });
      const results = await page.evaluate(async () => {
        return await window.axe.run(document, {
          runOnly: {
            type: 'tag',
            values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
          },
        });
      });

      if (results.violations.length > 0) {
        axeViolations.push({
          route,
          violations: results.violations.map((v) => ({
            id: v.id,
            impact: v.impact,
            nodes: v.nodes.map((n) => n.html),
          })),
        });
      }
    }

    // 3. Responsive horizontal overflow across 6 viewports on core routes
    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      for (const route of CORE_ROUTES) {
        await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle' });
        await page.waitForSelector('h1');
        const overflow = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));
        if (overflow.scrollWidth > overflow.innerWidth) {
          overflowIssues.push({ viewport: vp.name, route, ...overflow });
        }
      }
    }

    // 4. Interactive checks: keyboard focusability, projects filter, contact local alert, mobile drawer
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE_URL}/projects`, { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'Agentic AI' }).click();
    const agenticCount = await page.locator('article').count();
    await page.getByRole('button', { name: 'All' }).click();
    const allCount = await page.locator('article').count();

    await page.goto(`${BASE_URL}/contact`, { waitUntil: 'networkidle' });
    await page.fill('#contact-name', 'Test Reviewer');
    await page.fill('#contact-email', 'reviewer@example.com');
    await page.fill('#contact-message', 'Checking contact form behavior on localhost.');
    await page.getByRole('button', { name: /Send Message/i }).click();
    const contactAlert = await page.getByRole('alert').textContent();

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: /Open navigation menu/i }).click();
    const mobileNavVisible = await page.locator('#mobile-navigation').isVisible();
    await page.keyboard.press('Escape');
    const mobileNavAfterEsc = await page.locator('#mobile-navigation').isVisible();

    // Check prefers-reduced-motion disables animations cleanly
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
    const reducedMotionAnimation = await page.evaluate(() => {
      const el = document.querySelector('.animate-flow-arrow');
      return el ? window.getComputedStyle(el).animationName : 'missing';
    });

    // Check 404 prerendered page & unknown route fallback
    const notFoundRes = await fetch(`${BASE_URL}/404.html`);
    const notFoundHtml = await notFoundRes.text();
    const has404Title = /Page Not Found - Kishor Maity/i.test(notFoundHtml);
    const hasNetlifyHiddenForm =
      notFoundHtml.includes('name="contact"') && notFoundHtml.includes('netlify');
    await page.goto(`${BASE_URL}/definitely-missing-route`, { waitUntil: 'networkidle' });
    const missingRouteH1 = await page.locator('h1').textContent();

    // 5. Capture all required screenshots
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'mobile-home.png'), fullPage: true });

    await page.goto(`${BASE_URL}/journey`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'mobile-journey.png'), fullPage: true });

    await page.setViewportSize({ width: 1440, height: 900 });
    const desktopShots = [
      { route: '/', file: 'desktop-home.png' },
      { route: '/projects', file: 'projects.png' },
      { route: '/projects/wayfarer', file: 'case-wayfarer.png' },
      { route: '/projects/intellidocs', file: 'case-intellidocs.png' },
      { route: '/projects/neuroroute', file: 'case-neuroroute.png' },
      { route: '/projects/nexuron-order-resolution-agent', file: 'case-nexuron.png' },
      { route: '/projects/vaani', file: 'case-vaani.png' },
      { route: '/projects/bangkok-buildable', file: 'case-bangkok-buildable.png' },
      { route: '/projects/ai-risk-sentinel', file: 'case-ai-risk-sentinel.png' },
      { route: '/projects/training-wheels', file: 'case-training-wheels.png' },
      { route: '/about', file: 'about.png' },
      { route: '/journey', file: 'journey.png' },
      { route: '/contact', file: 'contact.png' },
    ];
    for (const s of desktopShots) {
      await page.goto(`${BASE_URL}${s.route}`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(200);
      await page.screenshot({ path: path.join(SCREENSHOT_DIR, s.file), fullPage: true });
    }

    console.log(
      JSON.stringify(
        {
          errors,
          axeViolations,
          overflowIssues,
          internalLinkFailures,
          seoChecks,
          interactive: {
            agenticCount,
            allCount,
            contactLocalAlert: contactAlert?.trim(),
            mobileNavVisible,
            mobileNavAfterEsc,
            reducedMotionAnimation,
            has404Title,
            hasNetlifyHiddenForm,
            missingRouteH1: missingRouteH1?.trim(),
          },
          screenshotsCaptured: desktopShots.length + 2,
        },
        null,
        2,
      ),
    );
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
