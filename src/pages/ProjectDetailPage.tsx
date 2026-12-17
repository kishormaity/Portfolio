import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react';
import { getProjectBySlug, PROJECTS } from '../data/projects';
import { SeoHead } from '../components/common/SeoHead';
import { ArchitectureDiagram } from '../components/projects/ArchitectureDiagram';
import { ProjectIcon } from '../components/projects/ProjectIcon';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return (
      <>
        <SeoHead
          title="Project Not Found - Kishor Maity"
          description="The requested project case study could not be found."
          path={slug ? `/projects/${slug}` : '/projects'}
        />
        <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
          <h1 className="text-3xl font-bold text-[#F5F5FA]">Project case study not found</h1>
          <p className="mt-3 text-[#A3A8B8]">
            The project URL may have changed or does not exist.
          </p>
          <Link
            to="/projects"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#7C3AED] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#6D28D9]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Projects</span>
          </Link>
        </div>
      </>
    );
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIdx > 0 ? PROJECTS[currentIdx - 1] : null;
  const nextProject = currentIdx < PROJECTS.length - 1 ? PROJECTS[currentIdx + 1] : null;

  return (
    <>
      <SeoHead
        title={`${project.shortTitle} - Case Study | Kishor Maity`}
        description={project.cardSummary}
        path={`/projects/${project.slug}`}
        type="article"
      />

      <article className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A3A8B8] transition-colors hover:text-[#F5F5FA]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>All Projects</span>
        </Link>

        {/* Overview Header */}
        <header className="mt-6 border-b border-white/[0.08] pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 bg-[#171B2D]">
              <ProjectIcon name={project.icon} className="h-5 w-5 text-[#A78BFA]" />
            </div>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-[#A78BFA]">
              {project.category}
            </span>
            <span className="rounded border border-white/10 bg-[#111525] px-2.5 py-1 font-mono text-xs text-[#A3A8B8]">
              {project.deploymentType}
            </span>
            <span className="font-mono text-xs text-[#7C8296]">{project.timeline}</span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#F5F5FA] sm:text-4xl">
            {project.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#A3A8B8] sm:text-lg">
            {project.overview}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#111525] px-4 py-2 text-sm font-medium text-[#F5F5FA] transition-colors hover:border-[#A78BFA]/50"
              >
                <Github className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
                <span>View Repository</span>
              </a>
            )}
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#7C3AED] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#6D28D9]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
          </div>

          {project.liveDemoNote && (
            <p className="mt-3 text-xs leading-relaxed text-[#A3A8B8]">{project.liveDemoNote}</p>
          )}

          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded border border-white/[0.08] bg-[#111525] px-2.5 py-1 font-mono text-xs text-[#A3A8B8]"
              >
                {tech}
              </span>
            ))}
          </div>
        </header>

        {/* Case Study Sections */}
        <div className="mt-10 space-y-12">
          <section aria-labelledby="problem-heading">
            <h2 id="problem-heading" className="text-xl font-semibold text-[#F5F5FA]">
              Problem Statement
            </h2>
            <p className="mt-3 leading-relaxed text-[#A3A8B8]">{project.problemStatement}</p>
          </section>

          <section aria-labelledby="solution-heading">
            <h2 id="solution-heading" className="text-xl font-semibold text-[#F5F5FA]">
              Proposed &amp; Implemented Solution
            </h2>
            <p className="mt-3 leading-relaxed text-[#A3A8B8]">{project.solution}</p>
          </section>

          <section aria-labelledby="contributions-heading">
            <h2 id="contributions-heading" className="text-xl font-semibold text-[#F5F5FA]">
              Individual Contributions
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#A3A8B8] sm:text-base">
              {project.individualContributions.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="architecture-heading">
            <h2 id="architecture-heading" className="text-xl font-semibold text-[#F5F5FA]">
              System Architecture
            </h2>
            <p className="mt-3 mb-5 leading-relaxed text-[#A3A8B8]">{project.architectureSummary}</p>
            <ArchitectureDiagram stages={project.architectureStages} projectTitle={project.title} />
          </section>

          <section aria-labelledby="implementation-heading">
            <h2 id="implementation-heading" className="text-xl font-semibold text-[#F5F5FA]">
              Technical Implementation
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {project.technicalImplementation.map((item) => (
                <div
                  key={item.topic}
                  className="rounded-xl border border-white/[0.08] bg-[#111525] p-5"
                >
                  <h3 className="text-sm font-semibold text-[#F5F5FA]">{item.topic}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A3A8B8]">{item.summary}</p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="decisions-heading">
            <h2 id="decisions-heading" className="text-xl font-semibold text-[#F5F5FA]">
              Engineering Decisions &amp; Trade-offs
            </h2>
            <div className="mt-4 space-y-4">
              {project.engineeringDecisions.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/[0.08] bg-[#111525] p-5"
                >
                  <h3 className="text-base font-semibold text-[#F5F5FA]">{item.title}</h3>
                  <div className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#A3A8B8]">
                    <p>
                      <span className="font-medium text-[#F5F5FA]">Decision: </span>
                      {item.decision}
                    </p>
                    <p>
                      <span className="font-medium text-[#A78BFA]">Trade-off: </span>
                      {item.tradeoff}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="reliability-heading">
            <h2 id="reliability-heading" className="text-xl font-semibold text-[#F5F5FA]">
              Reliability &amp; Failure Handling
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#A3A8B8] sm:text-base">
              {project.reliabilityAndFailureHandling.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A78BFA]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="challenges-heading">
            <h2 id="challenges-heading" className="text-xl font-semibold text-[#F5F5FA]">
              Engineering Challenges
            </h2>
            <div className="mt-4 space-y-4">
              {project.engineeringChallenges.map((challenge) => (
                <div
                  key={challenge.title}
                  className="rounded-xl border border-white/[0.08] bg-[#111525] p-5"
                >
                  <h3 className="text-base font-semibold text-[#F5F5FA]">{challenge.title}</h3>
                  <div className="mt-3 space-y-2 text-sm leading-relaxed text-[#A3A8B8]">
                    <p>
                      <span className="font-medium text-[#F5F5FA]">Challenge: </span>
                      {challenge.problem}
                    </p>
                    <p>
                      <span className="font-medium text-[#A78BFA]">Resolution: </span>
                      {challenge.resolution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="testing-heading">
            <h2 id="testing-heading" className="text-xl font-semibold text-[#F5F5FA]">
              Testing &amp; Evaluation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#A3A8B8]">
              {project.testingAndEvaluation.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="results-heading">
            <h2 id="results-heading" className="text-xl font-semibold text-[#F5F5FA]">
              Results &amp; Limitations
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-white/[0.08] bg-[#111525] p-5">
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#A78BFA]">
                  Verified Capabilities
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#A3A8B8]">
                  {project.verifiedResults.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#111525] p-5">
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#A3A8B8]">
                  Known Limitations &amp; Next Steps
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#A3A8B8]">
                  {project.limitationsAndNextSteps.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/30"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section aria-labelledby="lessons-heading">
            <h2 id="lessons-heading" className="text-xl font-semibold text-[#F5F5FA]">
              Lessons Learned
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#A3A8B8] sm:text-base">
              {project.lessonsLearned.map((lesson) => (
                <li key={lesson} className="flex gap-3">
                  <span
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A78BFA]"
                    aria-hidden="true"
                  />
                  <span>{lesson}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Next / Previous Case Study */}
        <nav
          aria-label="Case study pagination"
          className="mt-14 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-2"
        >
          {prevProject ? (
            <Link
              to={`/projects/${prevProject.slug}`}
              className="surface-card rounded-xl p-4 text-left"
            >
              <span className="inline-flex items-center gap-1 font-mono text-xs text-[#7C8296]">
                <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                <span>Previous</span>
              </span>
              <div className="mt-1 text-sm font-semibold text-[#F5F5FA]">
                {prevProject.shortTitle}
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              to={`/projects/${nextProject.slug}`}
              className="surface-card rounded-xl p-4 text-right"
            >
              <span className="inline-flex items-center justify-end gap-1 font-mono text-xs text-[#7C8296]">
                <span>Next</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </span>
              <div className="mt-1 text-sm font-semibold text-[#F5F5FA]">
                {nextProject.shortTitle}
              </div>
            </Link>
          )}
        </nav>
      </article>
    </>
  );
}
