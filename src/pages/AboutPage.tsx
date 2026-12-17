import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { EXPERIENCE_ENTRIES } from '../data/experience';
import { SKILL_CATEGORIES } from '../data/skills';
import { SeoHead } from '../components/common/SeoHead';
import { ExperienceCard } from '../components/experience/ExperienceCard';

export function AboutPage() {
  const hasPublicResume = Boolean(PROFILE.resumeViewUrl && PROFILE.resumeDownloadUrl);

  return (
    <>
      <SeoHead
        title="About - Kishor Maity"
        description="Background, B.Tech CSE education at BIT Mesra (CGPA 8.41/10), internship experience, technical expertise, and areas of interest for Kishor Maity."
        path="/about"
      />

      <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-16">
        {/* Intro + Photo */}
        <section className="grid grid-cols-1 items-start gap-10 border-b border-white/[0.08] pb-12 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="font-mono text-xs uppercase tracking-widest text-[#A78BFA]">About</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#F5F5FA] sm:text-4xl">
              {PROFILE.name}
            </h1>
            <p className="mt-2 text-base font-medium text-[#A78BFA] sm:text-lg">
              {PROFILE.positioning}
            </p>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#A3A8B8]">
              <p>
                I am a B.Tech Computer Science and Engineering undergraduate at{' '}
                {PROFILE.university} (graduating {PROFILE.graduationYear}, CGPA {PROFILE.cgpa})
                with internship, research, and freelance engineering experience in LLM
                applications, retrieval-augmented generation, and agentic AI systems.
              </p>
              <p>
                My engineering work focuses on building Python and TypeScript systems where
                language models operate behind deterministic guardrails: validated LangGraph DAGs,
                hybrid dense and sparse retrieval, pgvector knowledge bases, Model Context Protocol
                (MCP) tool boundaries, and reproducible test harnesses.
              </p>
            </div>

            {/* Resume block */}
            <div id="resume" className="mt-8 scroll-mt-24">
              {hasPublicResume && PROFILE.resumeViewUrl && PROFILE.resumeDownloadUrl ? (
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={PROFILE.resumeDownloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#7C3AED] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6D28D9]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>
                  <a
                    href={PROFILE.resumeViewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#111525] px-4 py-2.5 text-sm font-medium text-[#F5F5FA] transition-colors hover:border-[#A78BFA]/50"
                  >
                    <ExternalLink className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
                    <span>View Resume</span>
                  </a>
                  <Link
                    to="/journey"
                    className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-[#A78BFA] transition-colors hover:text-[#F5F5FA]"
                  >
                    <span>View Journey</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              ) : (
                <div className="rounded-xl border border-white/10 bg-[#111525] p-4">
                  <p className="text-sm font-medium text-[#F5F5FA]">
                    Latest Resume ({PROFILE.resumeFilename})
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#A3A8B8]">
                    Public Google Drive resume link is pending update in site configuration. Please
                    request the latest PDF directly via email or explore full experience details on
                    the Journey page.
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${PROFILE.email}?subject=${encodeURIComponent('Resume Request')}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#7C3AED] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#6D28D9]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Request Resume via Email</span>
                    </a>
                    <Link
                      to="/journey"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A78BFA] hover:text-[#F5F5FA]"
                    >
                      <span>View Experience &amp; Credentials</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="md:col-span-4">
            <div className="overflow-hidden rounded-xl border border-white/12 bg-[#111525] p-3">
              <picture>
                <source srcSet={PROFILE.photoUrl} type="image/webp" />
                <img
                  src={PROFILE.photoFallbackUrl}
                  alt="Portrait of Kishor Maity"
                  width={480}
                  height={480}
                  className="aspect-square w-full rounded-lg object-cover object-top"
                />
              </picture>
              <div className="mt-3 space-y-2 px-1 pb-1 text-xs text-[#A3A8B8]">
                <div className="flex items-center gap-2 text-[#F5F5FA]">
                  <GraduationCap className="h-4 w-4 shrink-0 text-[#A78BFA]" aria-hidden="true" />
                  <span>{PROFILE.university}</span>
                </div>
                <p className="pl-6">
                  {PROFILE.degree} · 2023 - {PROFILE.graduationYear}
                </p>
                <p className="pl-6 font-mono text-[#F5F5FA]">CGPA: {PROFILE.cgpa}</p>
                <div className="flex items-center gap-3 pt-2">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="inline-flex items-center gap-1.5 text-[#A3A8B8] hover:text-[#F5F5FA]"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="inline-flex items-center gap-1.5 text-[#A3A8B8] hover:text-[#F5F5FA]"
                  >
                    <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    aria-label="Send email"
                    className="inline-flex items-center gap-1.5 text-[#A3A8B8] hover:text-[#F5F5FA]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Email</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience & Research Overview */}
        <section className="border-b border-white/[0.08] py-12" aria-labelledby="experience-heading">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="experience-heading" className="text-2xl font-semibold text-[#F5F5FA]">
              Experience &amp; Research
            </h2>
            <Link
              to="/journey"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A78BFA] hover:text-[#F5F5FA]"
            >
              <span>Full Timeline</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 space-y-5">
            {EXPERIENCE_ENTRIES.map((exp) => (
              <ExperienceCard
                key={exp.id}
                organization={exp.organization}
                role={exp.role}
                period={exp.period}
                badge={exp.employmentType}
                status={exp.status}
                location={exp.location}
                supervisors={exp.supervisors}
                projectTitle={exp.projectTitle}
                websiteUrl={exp.websiteUrl}
                iconKind={exp.iconKind}
                summary={exp.summary}
                contributions={exp.contributions}
                technologies={exp.technologies}
                note={exp.scopeNote}
                headingLevel="h3"
              />
            ))}
          </div>
        </section>

        {/* Areas of Interest */}
        <section className="border-b border-white/[0.08] py-12" aria-labelledby="interests-heading">
          <h2 id="interests-heading" className="text-2xl font-semibold text-[#F5F5FA]">
            Primary Areas of Interest
          </h2>
          <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm text-[#A3A8B8] sm:grid-cols-2 lg:grid-cols-3">
            {PROFILE.areasOfInterest.map((area) => (
              <li
                key={area}
                className="flex items-center gap-2.5 rounded-lg border border-white/[0.08] bg-[#111525] px-4 py-2.5"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]" aria-hidden="true" />
                <span>{area}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Technical Expertise */}
        <section className="pt-12" aria-labelledby="expertise-heading">
          <h2 id="expertise-heading" className="text-2xl font-semibold text-[#F5F5FA]">
            Technical Skills
          </h2>
          <p className="mt-2 text-sm text-[#A3A8B8]">
            Verified tools, frameworks, and engineering fundamentals across resume and project work.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {SKILL_CATEGORIES.map((category) => (
              <div
                key={category.id}
                className="rounded-xl border border-white/[0.08] bg-[#111525] p-6"
              >
                <h3 className="text-base font-semibold text-[#F5F5FA]">{category.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-white/[0.08] bg-[#171B2D] px-2.5 py-1 text-xs font-medium text-[#F5F5FA]/90"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
