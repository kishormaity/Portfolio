# Kishor Maity - Portfolio

Personal engineering portfolio for **Kishor Maity** (B.Tech CSE, BIT Mesra '27), showcasing work across agentic AI systems, LLM/RAG pipelines, ML infrastructure, and full-stack software engineering.

## Stack

- **Framework:** React 19 + TypeScript + Vite 7 (with build-time static route prerendering)
- **Routing:** React Router (`/` · `/projects` · `/projects/:slug` · `/about` · `/journey` · `/contact`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React
- **Testing:** Vitest + React Testing Library + Playwright / axe-core browser audits

## Content Management

All portfolio content lives in typed data modules under `src/data/`:

- `src/data/profile.ts` - bio summary, CGPA, resume URLs, email, and social profiles
- `src/data/experience.ts` - internships, research, and freelance experience
- `src/data/projects.ts` - featured projects, categories, architecture diagrams, decisions, challenges, and validation outcomes
- `src/data/skills.ts` - categorized technical skills
- `src/data/certifications.ts` - categorized certifications
- `src/data/achievements.ts` - competition qualifiers and separate leadership positions
- `src/data/journey.ts` - education and unified chronological timeline

## Scripts

```bash
npm install
npm run dev            # local development server
npm run typecheck      # TypeScript check
npm run lint           # ESLint check
npm test               # Vitest unit & component suite
npm run build          # production client + SSR prerender build to dist/
npm run preview        # preview dist/ locally on port 4173
npm run audit:browser  # run Playwright + axe-core + responsive + screenshot audit against preview
```

## Netlify Deployment

`netlify.toml` and `.nvmrc` (`22`) are preconfigured with:

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Static routes:** every valid route prerendered to `dist/<route>/index.html` plus `dist/404.html` (`/* -> /404.html` status `404`)
- **Contact form:** Netlify Forms (`name="contact"`, static form declaration in `index.html`) with a direct `mailto:` fallback
