import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
} from '../data/projects';
import { SeoHead } from '../components/common/SeoHead';
import { ProjectVisual } from '../components/projects/ProjectVisual';

type FilterValue = 'All' | ProjectCategory;

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<FilterValue>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  const filterOptions: FilterValue[] = ['All', ...PROJECT_CATEGORIES];

  return (
    <>
      <SeoHead
        title="Projects - Kishor Maity"
        description="Engineering case studies and repositories across Agentic AI, LLM & RAG systems, AI/ML infrastructure, and full-stack software."
        path="/projects"
      />

      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <header className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[#A78BFA]">
            Selected Engineering Work
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#F5F5FA] sm:text-4xl">
            Projects &amp; Case Studies
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#A3A8B8]">
            Systems built around multi-agent orchestration, citation-grounded retrieval, adaptive LLM
            routing, policy-bound tool execution, and full-stack web engineering. Each case study
            documents verified capabilities, test outcomes, and known limitations.
          </p>
        </header>

        {/* Category Filter */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          {filterOptions.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  active
                    ? 'border-[#8B5CF6] bg-[#8B5CF6]/18 text-[#F5F5FA]'
                    : 'border-white/10 bg-[#111525] text-[#A3A8B8] hover:border-white/20 hover:text-[#F5F5FA]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.slug}
              className="surface-card flex flex-col overflow-hidden rounded-xl"
            >
              <ProjectVisual project={project} />

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-xs font-medium text-[#A78BFA]">
                      {project.category}
                    </span>
                    <span className="font-mono text-xs text-[#7C8296]">{project.timeline}</span>
                  </div>

                  <h2 className="mt-3 text-xl font-semibold text-[#F5F5FA]">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="transition-colors hover:text-[#A78BFA]"
                    >
                      {project.title}
                    </Link>
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#A3A8B8]">
                    {project.cardSummary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/[0.08] bg-[#111525] px-2 py-0.5 font-mono text-[11px] text-[#A3A8B8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A78BFA] transition-colors hover:text-[#F5F5FA]"
                  >
                    <span>Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>

                  <div className="flex items-center gap-4 text-xs font-medium text-[#A3A8B8]">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F5F5FA]"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F5F5FA]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
