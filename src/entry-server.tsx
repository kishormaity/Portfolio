import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import { PROFILE, SITE_URL } from './data/profile';
import { PROJECTS, getProjectBySlug } from './data/projects';

export interface PrerenderMeta {
  title: string;
  description: string;
  canonical: string;
  ogType: 'website' | 'article';
}

export function getRouteMetadata(routePath: string): PrerenderMeta {
  if (routePath === '/') {
    return {
      title: `${PROFILE.name} - AI Systems & Software Engineer`,
      description: `Portfolio of ${PROFILE.name}, B.Tech CSE undergraduate at BIT Mesra (${PROFILE.graduationYear}), building reliable AI systems, RAG pipelines, agentic workflows, and full-stack software.`,
      canonical: `${SITE_URL}/`,
      ogType: 'website',
    };
  }
  if (routePath === '/projects') {
    return {
      title: `Projects - ${PROFILE.name}`,
      description:
        'Engineering case studies and repositories across Agentic AI, LLM & RAG systems, AI/ML infrastructure, and full-stack software.',
      canonical: `${SITE_URL}/projects`,
      ogType: 'website',
    };
  }
  if (routePath === '/about') {
    return {
      title: `About - ${PROFILE.name}`,
      description: `Background, B.Tech CSE education at BIT Mesra (CGPA ${PROFILE.cgpa}), internship experience, technical expertise, and areas of interest for ${PROFILE.name}.`,
      canonical: `${SITE_URL}/about`,
      ogType: 'website',
    };
  }
  if (routePath === '/journey') {
    return {
      title: `Journey - ${PROFILE.name}`,
      description: `Chronological record of ${PROFILE.name}'s education, internships, research, leadership positions, achievements, hackathons, and verified certifications.`,
      canonical: `${SITE_URL}/journey`,
      ogType: 'website',
    };
  }
  if (routePath === '/contact') {
    return {
      title: `Contact - ${PROFILE.name}`,
      description: `Contact ${PROFILE.name} for AI/ML engineering, LLM systems, backend, and full-stack software engineering internships or entry-level opportunities.`,
      canonical: `${SITE_URL}/contact`,
      ogType: 'website',
    };
  }
  if (routePath.startsWith('/projects/')) {
    const slug = routePath.slice('/projects/'.length);
    const project = getProjectBySlug(slug);
    if (project) {
      return {
        title: `${project.shortTitle} - Case Study | ${PROFILE.name}`,
        description: project.cardSummary,
        canonical: `${SITE_URL}/projects/${project.slug}`,
        ogType: 'article',
      };
    }
  }
  return {
    title: `Page Not Found - ${PROFILE.name}`,
    description: 'The requested page could not be found.',
    canonical: `${SITE_URL}${routePath}`,
    ogType: 'website',
  };
}

export function getPrerenderRoutes(): string[] {
  return [
    '/',
    '/projects',
    ...PROJECTS.map((p) => `/projects/${p.slug}`),
    '/about',
    '/journey',
    '/contact',
  ];
}

export function renderRoute(routePath: string): { html: string; meta: PrerenderMeta } {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={routePath}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  );
  return { html, meta: getRouteMetadata(routePath) };
}
