# Final Portfolio Audit & Release Candidate Report

**Final Status: `CONDITIONAL PASS`** - All local engineering, content, accessibility, security, SEO prerendering, and build verification gates pass. Only live production-only checks (deployed Netlify Forms delivery, custom/production URL verification after push, and CDN Brotli mobile Lighthouse measurement) remain pending deployment.

---

## 1. Executive Summary

Phase 3 resolved all remaining pre-release items identified in Phase 2:
1. Updated `resumeViewUrl` and `resumeDownloadUrl` in `src/data/profile.ts` to the verified `Kishor_Maity_Resume_2027_Live.pdf` Google Drive links (`1mMUF6yJx_zNMMuVbB0BweAWp1P1WrIwB`) and verified unauthenticated HTTP 200 public view + PDF download (`77,864` bytes, containing `CGPA: 8.41/10` and `InnerWhispers`).
2. Resolved all `7` development dependency advisories cleanly without `--force` by upgrading `vitest` and `@vitest/coverage-v8` to `^5.1.2` and `@testing-library/jest-dom` to `^8.0.0`, bringing `npm audit` to **0 vulnerabilities** (`0` production, `0` dev).
3. Reconciled the earlier duplicate Lighthouse output notice against the actual saved JSON artifacts on disk: local `vite preview` consistently scores **Desktop 97–98 / 100 / 100 / 100** (`0.9–1.0 s` FCP/LCP) and **Mobile 90–91 / 100 / 100 / 100** (`2.8–2.9 s` simulated slow-4G FCP/LCP, `0 ms` TBT, `0–0.004` CLS).

---

## 2. Independent Baseline & Phase 3 Scope

- **Phase 2 Baseline Issues Resolved in Phase 3:**
  - `resumeViewUrl` / `resumeDownloadUrl` were `null` pending the latest Drive URL (`[INSERT LATEST GOOGLE DRIVE LINK HERE]`).
  - `npm audit` reported `7` devDependency advisories in `vitest@3.2.7` / `tinypool` / `glob` / `minimatch` / `test-exclude`.
  - One Phase 2 system notification line conflicted on mobile Lighthouse (`100` vs. `90`), requiring reconciliation directly against the saved JSON files.
  - `dist/404.html` and unknown-route rendering needed explicit verification in `scripts/browser-audit.mjs`.

---

## 3. Identified Issues and Final Resolution

| Severity | Finding | Resolution |
|---|---|---|
| **Blocker (Cleared)** | Missing public Google Drive URL for `Kishor_Maity_Resume_2027_Live.pdf` | Configured `resumeViewUrl` & `resumeDownloadUrl` in `src/data/profile.ts` (`1mMUF6yJx_zNMMuVbB0BweAWp1P1WrIwB`); verified HTTP 200 view & PDF download |
| **Medium (Cleared)** | `7` devDependency advisories (`vitest@3.2.7` / `tinypool` / `glob` / `minimatch`) | Upgraded `vitest@^5.1.2`, `@vitest/coverage-v8@^5.1.2`, and `@testing-library/jest-dom@^8.0.0` without `--force`; `npm audit` = `0` vulnerabilities |
| **Low (Cleared)** | Conflicting mobile Lighthouse report line (`100` vs. `90`) | Audited all 8 saved Lighthouse JSON reports directly on disk; confirmed local `vite preview` Mobile Performance is `90` (Desktop `98`) |
| **Live-Only (Open)** | Contact form delivery & CDN performance require deployed Netlify edge | Documented in `RELEASE_CHECKLIST.md` for post-deploy verification |

---

## 4. Implemented Corrections (Phase 2 + Phase 3)

- **Profile & Resume (`src/data/profile.ts`):** `CGPA: 8.41/10`, `kishormaity.bitm@gmail.com`, `AI/ML Engineer | LLM Engineering | Agentic AI | Software Development`, verified Drive view + download URLs (`1mMUF6yJx_zNMMuVbB0BweAWp1P1WrIwB`), and unaccented `resume` spelling throughout.
- **Typed Content Modules:** `src/data/experience.ts`, `src/data/achievements.ts`, `src/data/certifications.ts`, `src/data/skills.ts`, `src/data/projects.ts`, `src/data/journey.ts`.
- **Static SEO & Prerendering (`src/entry-server.tsx`, `scripts/prerender.mjs`, `src/main.tsx`):** Prerenders all 13 public routes (both `<route>.html` and `<route>/index.html`) plus `dist/404.html`, inlines critical CSS (`34.86 kB` raw / `7.22 kB` gzip), and preserves `hydrateRoot` / `createRoot` fallback safety.
- **Contact Form (`src/pages/ContactPage.tsx`, `index.html`):** Single primary Netlify Forms mechanism (`name="contact"`, `bot-field` honeypot), duplicate-submit ref guard, accessible validation, and `mailto:` fallback.
- **Dependencies (`package.json`, `package-lock.json`):** Upgraded `vitest@^5.1.2`, `@vitest/coverage-v8@^5.1.2`, `@testing-library/jest-dom@^8.0.0` (`0` vulnerabilities, no `--force`).

---

## 5. Verified Professional Information

- **Education:** B.Tech in Computer Science and Engineering, Birla Institute of Technology, Mesra (`2023 - 2027`, **CGPA: 8.41/10**); Higher Secondary Grade A+ (Top 3 Percentile) & Secondary Grade AA (Top 1%).
- **Experience:**
  - **AI & Automation Intern | InnerWhispers** (`May 2026 - August 2026`)
  - **KIIT - COIR MedTech | Research Intern** (`December 2025 - January 2026`, Bhubaneswar, Odisha, India)
  - **Training Wheels | Freelance Full-Stack Developer** (`May 2025 - July 2025`, `https://www.trainingwheels.in/`)
  - **Birla Institute of Technology, Mesra | Undergraduate Researcher - AI & Cybersecurity** (`December 2025 - May 2026`, `Completed`, supervised by Dr. Kamta Nath Mishra and Dr. Soumya Ray)
- **Achievements & Leadership (separate entries):**
  - **Final Round Qualifier - HMEL Energy Quest 3.0** (`HPCL-Mittal Energy Limited`, among `10,570` registrations from `92` colleges)
  - **President - IEEE Student Branch, BIT Mesra** (`August 2025 - August 2026`, `30+` members)
  - **Secretary General - Photographic Society, BIT Mesra** (`August 2025 - August 2026`)
- **All 9 Verified Certifications:** Time Series Analysis (IIT Guwahati C&A Club, May 2025), BEST Bootcamp on Embedded Security and Trust (IIT Kharagpur, Mar 2025), Postman API Fundamentals Student Expert (Badgr, Dec 2024), Summer Analytics 2024 (IIT Guwahati C&A Club, Jul 2024), Foundations of Cybersecurity (Google, Jul 2023), Foundations: Data, Data, Everywhere (Google, Jul 2023), Cross Platform Mobile App Development (Amity University Tashkent, Jun 2024), Java (Basic) Certificate (HackerRank, Jul 2024), C# (Basic) Certificate (HackerRank, Dec 2024).
- **Resume Verification:**
  - View URL (`https://drive.google.com/file/d/1mMUF6yJx_zNMMuVbB0BweAWp1P1WrIwB/view?usp=sharing`): HTTP `200`, title `Kishor__Maity__Resume.pdf - Google Drive`.
  - Download URL (`https://drive.google.com/uc?export=download&id=1mMUF6yJx_zNMMuVbB0BweAWp1P1WrIwB`): HTTP `200`, `77,864` bytes valid `%PDF` (`1` page, confirmed `8.41/10` and `InnerWhispers`).

---

## 6. Project-Specific Verification Sources & Links

| Project | Classification | Repository (`200 OK`) | Live Demo (`200 OK` unless noted) |
|---|---|---|---|
| **Wayfarer** | Ongoing Development | `github.com/kishormaity/Travel_Agent` (`main` `774ce69` + local `feature/wayfarer-v2-reliability` Phases B-F) | `travel-agent-six-tau.vercel.app/` (HTTP 200; live backend/API not exercised) |
| **IntelliDocs** | Publicly Deployed (Preview) | `github.com/kishormaity/google-drive-semantic-search` (`89ee479`) | `intellidocs-nu.vercel.app/` (HTTP 200; preview status & ephemeral Render disk noted) |
| **NeuroRoute** | Research Prototype | `github.com/kishormaity/NeuroRoute` (`2a4a8f3`) | None (GitHub only) |
| **Nexuron Agent** | Benchmark Environment | `github.com/kishormaity/nexuron-order-resolution-agent` (`f49cab8`) | None (GitHub only) |
| **Vaani (The Relay)** | Research Prototype | `github.com/kishormaity/Vaani` (`0ebe968`) | None (GitHub only) |
| **Bangkok Buildable** | Publicly Deployed | `github.com/kishormaity/bangkok-buildable` (`d15eb38`) | `glittery-cactus-7fd7c5.netlify.app/` (HTTP 200) |
| **AI Risk Sentinel** | Research Prototype | `github.com/kishormaity/Razorpay_Buildathon` (`1086624`) | None (GitHub only) |
| **Training Wheels** | Publicly Deployed | Private freelance repository | `www.trainingwheels.in/` (HTTP 200) |

---

## 7. Reconciled Lighthouse Performance Results

Measured locally against `vite preview` (`http://127.0.0.1:4173/`, uncompressed local server, Lighthouse headless Chrome):

| Saved JSON Report | Timestamp (UTC) | Mode | Perf | A11y | BP | SEO | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|---|---|
| `lh-desktop.json` | `06:58:15Z` | Desktop | `98` | `100` | `100` | `100` | `0.9 s` | `0.9 s` | `0 ms` | `0.015` |
| `lh-desktop-after.json` | `09:15:14Z` | Desktop | `98` | `100` | `100` | `100` | `0.9 s` | `0.9 s` | `0 ms` | `0.015` |
| `lh-desktop-final.json` | `13:14:50Z` | Desktop | `98` | `100` | `100` | `100` | `0.9 s` | `0.9 s` | `0 ms` | `0.015` |
| **`lh-desktop-rc.json`** | `13:56:29Z` | **Desktop** | **`97`** | **`100`** | **`100`** | **`100`** | **`1.0 s`** | **`1.0 s`** | **`0 ms`** | **`0.015`** |
| `lh-mobile.json` | `06:57:55Z` | Mobile (4G) | `91` | `100` | `100` | `100` | `2.8 s` | `2.8 s` | `50 ms` | `0.004` |
| `lh-mobile-after.json` | `09:14:58Z` | Mobile (4G) | `90` | `100` | `100` | `100` | `2.9 s` | `2.9 s` | `0 ms` | `0` |
| `lh-mobile-final.json` | `13:14:33Z` | Mobile (4G) | `90` | `100` | `100` | `100` | `2.9 s` | `2.9 s` | `0 ms` | `0` |
| **`lh-mobile-rc.json`** | `13:56:12Z` | **Mobile (4G)** | **`91`** | **`100`** | **`100`** | **`100`** | **`2.8 s`** | **`2.8 s`** | **`0 ms`** | **`0.004`** |

*Reconciliation note:* An earlier duplicate task-completion message transiently displayed `100` in stdout, whereas every saved mobile JSON artifact on disk (`lh-mobile-after.json`, `lh-mobile-final.json`, `lh-mobile-rc.json`) consistently records **90–91** (`2.8–2.9 s` simulated slow-4G FCP/LCP, `0 ms` TBT, `0–0.004` CLS). Local `vite preview` serves uncompressed HTML+CSS (`~86 KB`) without CDN Brotli/gzip compression; post-deploy Netlify HTTPS + Brotli should be re-measured after launch.

---

## 8. Accessibility, Security, Tests, and Build Verification

- **Accessibility:** `0` `axe-core` WCAG 2.2 AA violations across all 6 core routes; verified keyboard-focusable code region (`tabIndex={0}`), `>= 4.5:1` `#7C3AED` button contrast, Escape closing mobile navigation, accessible form validation (`aria-invalid` / `aria-describedby`), single `<h1>` per page, and `prefers-reduced-motion: reduce` (`animationName: "none"`). Screen readers and physical mobile devices were not tested locally.
- **Security (`npm audit`):** **`0` vulnerabilities** (`0` info/low/moderate/high/critical across all `279` packages). No secrets or private credentials exist in source or `dist/` (`web3forms.config.js` stays gitignored locally and unused).
- **Automated Tests (`npm test`):** `vitest run` (`v5.1.2`) — `1` file, **9/9 tests passed** (covering all primary routes, 8 project slugs, invalid slug/404, filtering, mobile nav + Escape, active resume links, contact validation/success/500/network errors, and prerender metadata).
- **Browser Audit (`npm run audit:browser`):** **0** console/page/network errors, **0** broken internal links, **0** horizontal overflow across `360px`–`1920px`, static non-JS metadata verified across all 13 routes, `dist/404.html` + Netlify static form presence verified, `15` screenshots updated in `audit-artifacts/screenshots/`.
- **Production Build (`npm run build`):** Succeeded (`tsc -b`, `vite build`, SSR build, `scripts/prerender.mjs`), generating `dist/index.html`, `dist/404.html`, and all `12` sub-route HTML pairs.

---

## 9. Deployment Readiness & Release Artifacts

- **Deployment Readiness:** Configured via `netlify.toml` (`npm run build`, `publish = "dist"`, security/cache headers, `/* -> /404.html` status `404`), `.nvmrc` (`22`), `public/robots.txt`, `public/sitemap.xml`, and `index.html` static Netlify form declaration.
- **Release Checklist:** Created [RELEASE_CHECKLIST.md](file:///c:/Users/BIT/Downloads/Portfolio/RELEASE_CHECKLIST.md) with the exact commit file list, recommended commit message, and post-deploy verification steps.
- **Screenshots (`audit-artifacts/screenshots/`):** `desktop-home.png`, `mobile-home.png`, `mobile-journey.png`, `projects.png`, `about.png`, `journey.png`, `contact.png`, all 8 project case-study PNGs (`case-*.png`), plus preserved `before-about.png` and `before-journey.png` comparison captures.
