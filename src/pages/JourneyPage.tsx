import { useState } from 'react';
import { JOURNEY_TIMELINE, type JourneyCategory } from '../data/journey';
import { CERTIFICATION_CATEGORIES, CERTIFICATIONS } from '../data/certifications';
import { SeoHead } from '../components/common/SeoHead';
import { ExperienceCard, type OrganizationIconKind } from '../components/experience/ExperienceCard';

type JourneyFilter = 'all' | JourneyCategory | 'certifications';

const FILTER_TABS: { id: JourneyFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'experience', label: 'Experience & Research' },
  { id: 'education', label: 'Education' },
  { id: 'leadership', label: 'Leadership & Achievements' },
  { id: 'hackathon', label: 'Hackathons' },
  { id: 'certifications', label: 'Certifications' },
];

function getIconKind(
  category: JourneyCategory,
  badge: string,
  organization: string,
): OrganizationIconKind {
  if (category === 'education') return 'education';
  if (category === 'leadership') return 'leadership';
  if (category === 'hackathon') return 'hackathon';
  if (badge === 'Undergraduate Research' || organization.includes('COIR MedTech')) return 'research';
  if (badge === 'Freelance') return 'product';
  return 'company';
}

export function JourneyPage() {
  const [filter, setFilter] = useState<JourneyFilter>('all');

  const showTimeline = filter !== 'certifications';
  const showCertifications = filter === 'all' || filter === 'certifications';

  const entries =
    filter === 'all' || filter === 'certifications'
      ? JOURNEY_TIMELINE
      : JOURNEY_TIMELINE.filter((entry) => entry.category === filter);

  return (
    <>
      <SeoHead
        title="Journey - Kishor Maity"
        description="Chronological record of Kishor Maity's education, internships, research, leadership positions, achievements, hackathons, and verified certifications."
        path="/journey"
      />

      <div className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-16">
        <header>
          <p className="font-mono text-xs uppercase tracking-widest text-[#A78BFA]">Timeline</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#F5F5FA] sm:text-4xl">
            Experience, Education &amp; Credentials
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A3A8B8]">
            Verified record of internships, undergraduate research, academic milestones, student
            leadership, hackathons, and technical certifications.
          </p>
        </header>

        {/* Filter tabs */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter journey entries"
        >
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                aria-pressed={active}
                className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  active
                    ? 'border-[#8B5CF6] bg-[#8B5CF6]/18 text-[#F5F5FA]'
                    : 'border-white/10 bg-[#111525] text-[#A3A8B8] hover:border-white/20 hover:text-[#F5F5FA]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Chronological Timeline */}
        {showTimeline && (
          <ol className="relative mt-10 space-y-6 border-l border-white/12 pl-6 sm:pl-8">
            {entries.map((entry) => (
              <li key={entry.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-[#8B5CF6] bg-[#0B0E1A] sm:-left-[39px]"
                />

                <ExperienceCard
                  organization={entry.organization}
                  role={entry.role}
                  period={entry.period}
                  badge={entry.badge}
                  status={entry.status}
                  location={entry.location}
                  supervisors={entry.supervisors}
                  projectTitle={entry.projectTitle}
                  websiteUrl={entry.linkUrl}
                  websiteLabel={entry.linkLabel}
                  iconKind={getIconKind(entry.category, entry.badge, entry.organization)}
                  summary={entry.summary}
                  contributions={entry.highlights}
                  note={entry.note}
                  headingLevel="h2"
                />
              </li>
            ))}
          </ol>
        )}

        {/* Certifications Section */}
        {showCertifications && (
          <section
            className={showTimeline ? 'mt-16 border-t border-white/[0.08] pt-12' : 'mt-10'}
            aria-labelledby="certifications-heading"
          >
            <h2 id="certifications-heading" className="text-2xl font-semibold text-[#F5F5FA]">
              Certifications &amp; Professional Development
            </h2>
            <p className="mt-2 text-sm text-[#A3A8B8]">
              Nine verified courses, bootcamps, and credentials organized by focus area.
            </p>

            <div className="mt-6 space-y-8">
              {CERTIFICATION_CATEGORIES.map((category) => {
                const items = CERTIFICATIONS.filter((c) => c.category === category);
                return (
                  <div key={category}>
                    <h3 className="font-mono text-xs uppercase tracking-wider text-[#A78BFA]">
                      {category}
                    </h3>
                    <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {items.map((cert) => (
                        <article
                          key={cert.id}
                          className={`rounded-xl border p-4 ${
                            cert.featured
                              ? 'border-[#8B5CF6]/30 bg-[#111525]'
                              : 'border-white/[0.08] bg-[#111525]/80'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-xs font-medium text-[#A78BFA]">{cert.issuer}</p>
                            <span className="shrink-0 font-mono text-[11px] text-[#A3A8B8]">
                              {cert.date}
                            </span>
                          </div>
                          <h4 className="mt-1.5 text-sm font-semibold text-[#F5F5FA]">
                            {cert.title}
                          </h4>
                          {cert.note && (
                            <p className="mt-2 text-[11px] text-[#7C8296]">{cert.note}</p>
                          )}
                        </article>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
