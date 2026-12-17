# Release Checklist - Portfolio Release Candidate

**Status:** `CONDITIONAL PASS` (Local verification complete; live Netlify deployment & post-deploy checks pending)

---

## 1. Pre-Commit Local Verification (Completed)

- [x] `npm run typecheck` (`0` errors)
- [x] `npm run lint` (`0` errors/warnings)
- [x] `npm test` (`9/9` passing on Vitest `5.1.2`)
- [x] `npm run build` (`tsc -b` + client build + SSR build + `scripts/prerender.mjs` generating 13 static routes + `404.html`)
- [x] `npm run audit:browser` (`0` console/page/network errors, `0` axe-core WCAG 2.2 AA violations, `0` overflow across `360px`–`1920px`, `15` screenshots updated)
- [x] `npm audit` (`0` vulnerabilities across all `279` packages)
- [x] Resume URLs verified (`https://drive.google.com/file/d/1mMUF6yJx_zNMMuVbB0BweAWp1P1WrIwB/view?usp=sharing` and `uc?export=download&id=1mMUF6yJx_zNMMuVbB0BweAWp1P1WrIwB`, HTTP `200`, `Kishor_Maity_Resume_2027_Live.pdf` / CGPA `8.41/10`)
- [x] External GitHub & live demo URLs checked (`12/12` HTTP `200`; LinkedIn automated `999`)

---

## 2. Proposed Git Commit File List

### Modified Tracked Files
- `.gitignore`
- `README.md`
- `index.html`
- `netlify.toml`

### Deleted Obsolete Tracked Files
- `SETUP.md`
- `manifest.json`
- `resume-sample.txt`
- `script.js`
- `sw.js`
- `vercel.json`

### New Files to Stage (`git add`)
- `.nvmrc`
- `FINAL_PORTFOLIO_AUDIT.md`
- `RELEASE_CHECKLIST.md`
- `eslint.config.js`
- `package.json`
- `package-lock.json`
- `tsconfig.json`
- `tsconfig.app.json`
- `tsconfig.node.json`
- `vite.config.ts`
- `vitest.config.ts`
- `public/favicon.svg`
- `public/robots.txt`
- `public/sitemap.xml`
- `public/images/kishor-maity.jpg`
- `public/images/kishor-maity.webp`
- `public/images/og-cover.png`
- `scripts/browser-audit.mjs`
- `scripts/prerender.mjs`
- `src/vite-env.d.ts`
- `src/index.css`
- `src/main.tsx`
- `src/entry-server.tsx`
- `src/App.tsx`
- `src/App.test.tsx`
- `src/test/setup.ts`
- `src/data/profile.ts`
- `src/data/experience.ts`
- `src/data/achievements.ts`
- `src/data/certifications.ts`
- `src/data/skills.ts`
- `src/data/projects.ts`
- `src/data/journey.ts`
- `src/components/common/BrandMark.tsx`
- `src/components/common/SeoHead.tsx`
- `src/components/experience/ExperienceCard.tsx`
- `src/components/home/HeroVisualization.tsx`
- `src/components/layout/Layout.tsx`
- `src/components/layout/Navbar.tsx`
- `src/components/layout/Footer.tsx`
- `src/components/projects/ProjectIcon.tsx`
- `src/components/projects/ProjectVisual.tsx`
- `src/components/projects/ArchitectureDiagram.tsx`
- `src/pages/HomePage.tsx`
- `src/pages/ProjectsPage.tsx`
- `src/pages/ProjectDetailPage.tsx`
- `src/pages/AboutPage.tsx`
- `src/pages/JourneyPage.tsx`
- `src/pages/ContactPage.tsx`
- `src/pages/NotFoundPage.tsx`
- `audit-artifacts/screenshots/*` *(PNG verification screenshots; outside `public/`, excluded from `dist/`)*

### Explicitly Excluded (Never Commit)
- `node_modules/`
- `dist/`
- `dist-ssr/`
- `web3forms.config.js` *(gitignored local legacy config)*
- `*.tsbuildinfo` *(gitignored)*

---

## 3. Recommended Commit Message

```text
feat(portfolio): release React/TypeScript/Vite portfolio with 2027 resume and prerendered routes
```

---

## 4. Production Deployment & Post-Deploy Checks (Pending Deployment)

1. Review `git status` and stage/commit the approved file list above, then push to `origin/main`.
2. Verify Netlify CI builds with Node `22` (`.nvmrc`), runs `npm run build`, and publishes `dist/`.
3. Verify direct navigation & hard refresh on deployed URLs:
   - `https://kishor-maity-portfolio.netlify.app/`
   - `https://kishor-maity-portfolio.netlify.app/projects/wayfarer`
   - `https://kishor-maity-portfolio.netlify.app/about`
   - `https://kishor-maity-portfolio.netlify.app/journey`
   - `https://kishor-maity-portfolio.netlify.app/contact`
   - Non-existent route returning HTTP `404` (`404.html`).
4. Verify **Netlify Forms** in Netlify Dashboard -> Forms (`contact` detected from `index.html`) and submit one live test inquiry via `/contact` to confirm email notification delivery.
5. Verify social-preview tags (`curl -s https://kishor-maity-portfolio.netlify.app/projects/wayfarer | grep -E "title|og:"`) and re-run mobile Lighthouse against the live HTTPS + Brotli Netlify CDN.
