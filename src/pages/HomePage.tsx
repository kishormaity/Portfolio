import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { FEATURED_PROJECTS } from '../data/projects';
import { SeoHead } from '../components/common/SeoHead';
import { HeroVisualization } from '../components/home/HeroVisualization';
import { ProjectIcon } from '../components/projects/ProjectIcon';

export function HomePage() {
  return (
    <>
      <SeoHead
        title="Kishor Maity - AI Systems & Software Engineer"
        description="Portfolio of Kishor Maity, B.Tech CSE undergraduate at BIT Mesra (2027), building reliable AI systems, RAG pipelines, agentic workflows, and full-stack software."
        path="/"
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/[0.06] bg-[#0B0E1A]">
        {/* Restrained radial ambient background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_75%_35%,rgba(139,92,246,0.12),transparent_70%),radial-gradient(40%_45%_at_15%_20%,rgba(139,92,246,0.06),transparent_65%)]"
        />

        {/* Subtle bottom wave ribbon echoing reference */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 left-0 h-20 w-full opacity-45 sm:h-28"
        >
          <defs>
            <linearGradient id="heroWave" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(139,92,246,0.02)" />
              <stop offset="45%" stopColor="rgba(139,92,246,0.22)" />
              <stop offset="100%" stopColor="rgba(167,139,250,0.06)" />
            </linearGradient>
          </defs>
          <path
            d="M0,90 C280,35 560,110 880,62 C1120,26 1300,58 1440,36 L1440,120 L0,120 Z"
            fill="url(#heroWave)"
          />
          <path
            d="M0,90 C280,35 560,110 880,62 C1120,26 1300,58 1440,36"
            fill="none"
            stroke="rgba(167,139,250,0.25)"
            strokeWidth="1"
          />
        </svg>

        <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-12 sm:px-8 lg:pb-24 lg:pt-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left column */}
            <div className="lg:col-span-5">
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#111525] px-3 py-1 text-xs font-medium text-[#A3A8B8]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" aria-hidden="true" />
                <span>{PROFILE.availabilityNote}</span>
              </p>

              <h1 className="text-4xl font-bold tracking-tight text-[#F5F5FA] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
                {PROFILE.name}
              </h1>

              <p className="mt-3 text-xl font-semibold leading-snug text-[#A78BFA] sm:text-2xl lg:text-[1.65rem]">
                {PROFILE.roleHeadline}
              </p>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A3A8B8]">
                {PROFILE.heroDescription}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#7C3AED] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6D28D9]"
                >
                  <span>View My Work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center rounded-lg border border-white/15 bg-white/[0.02] px-5 py-3 text-sm font-semibold text-[#F5F5FA] transition-colors hover:border-[#A78BFA]/50 hover:bg-white/[0.05]"
                >
                  Get in Touch
                </Link>
              </div>
            </div>

            {/* Right column */}
            <div className="lg:col-span-7">
              <HeroVisualization />
            </div>
          </div>
        </div>
      </section>

      {/* Highlighted Work */}
      <section className="bg-[#0B0E1A] py-16 sm:py-20" aria-labelledby="highlighted-work-heading">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-8 flex items-baseline justify-between gap-4">
            <h2
              id="highlighted-work-heading"
              className="text-2xl font-semibold tracking-tight text-[#F5F5FA] sm:text-[1.75rem]"
            >
              Highlighted Work
            </h2>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A78BFA] transition-colors hover:text-[#F5F5FA]"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {FEATURED_PROJECTS.slice(0, 3).map((project) => (
              <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                className="surface-card card-violet-corner group flex flex-col justify-between rounded-xl p-6"
              >
                <div>
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-[#171B2D]">
                      <ProjectIcon name={project.icon} className="h-5 w-5 text-[#A78BFA]" />
                    </div>
                    <h3 className="text-lg font-semibold leading-snug text-[#F5F5FA] transition-colors group-hover:text-white">
                      {project.title}
                    </h3>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#A3A8B8]">
                    {project.homepageSummary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between pt-2">
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-[#A3A8B8]">
                    {project.homepageCategoryLabel}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#A3A8B8] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#A78BFA]"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
