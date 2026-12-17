import {
  Award,
  Building2,
  ExternalLink,
  FlaskConical,
  Globe,
  GraduationCap,
  Terminal,
} from 'lucide-react';

export type OrganizationIconKind =
  | 'company'
  | 'research'
  | 'product'
  | 'education'
  | 'leadership'
  | 'hackathon';

export interface ExperienceCardProps {
  organization: string;
  role: string;
  period: string;
  badge: string;
  status?: string;
  location?: string;
  supervisors?: string[];
  projectTitle?: string;
  websiteUrl?: string;
  websiteLabel?: string;
  iconKind?: OrganizationIconKind;
  summary: string;
  contributions?: string[];
  technologies?: string[];
  note?: string;
  headingLevel?: 'h2' | 'h3';
}

function OrgIcon({ kind }: { kind: OrganizationIconKind }) {
  const cls = 'h-4 w-4 text-[#A78BFA]';
  switch (kind) {
    case 'research':
      return <FlaskConical className={cls} aria-hidden="true" />;
    case 'product':
      return <Globe className={cls} aria-hidden="true" />;
    case 'education':
      return <GraduationCap className={cls} aria-hidden="true" />;
    case 'leadership':
      return <Award className={cls} aria-hidden="true" />;
    case 'hackathon':
      return <Terminal className={cls} aria-hidden="true" />;
    case 'company':
    default:
      return <Building2 className={cls} aria-hidden="true" />;
  }
}

export function ExperienceCard({
  organization,
  role,
  period,
  badge,
  status,
  location,
  supervisors,
  projectTitle,
  websiteUrl,
  websiteLabel = 'Live Website',
  iconKind = 'company',
  summary,
  contributions,
  technologies,
  note,
  headingLevel = 'h3',
}: ExperienceCardProps) {
  const HeadingTag = headingLevel;

  return (
    <article className="rounded-xl border border-white/[0.08] bg-[#111525] p-5 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3.5">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-[#171B2D]">
            <OrgIcon kind={iconKind} />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <HeadingTag className="text-xl font-semibold tracking-tight text-[#F5F5FA] sm:text-[1.35rem]">
                {organization}
              </HeadingTag>
              {websiteUrl && (
                <a
                  href={websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-md border border-white/12 bg-[#171B2D] px-2.5 py-0.5 text-xs font-medium text-[#A78BFA] transition-colors hover:border-[#A78BFA]/50 hover:text-[#F5F5FA]"
                >
                  <span>{websiteLabel}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
            </div>

            <p className="mt-0.5 text-[15px] font-medium text-[#A78BFA] sm:text-base">{role}</p>

            <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#A3A8B8]">
              <span className="font-mono text-[#A3A8B8]">{period}</span>
              <span className="text-white/25" aria-hidden="true">
                ·
              </span>
              <span className="rounded-full border border-white/10 bg-[#171B2D] px-2.5 py-0.5 font-medium text-[#F5F5FA]/90">
                {badge}
              </span>
              {status && (
                <>
                  <span className="text-white/25" aria-hidden="true">
                    ·
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-[#A3A8B8]">
                    {status}
                  </span>
                </>
              )}
              {location && (
                <>
                  <span className="text-white/25" aria-hidden="true">
                    ·
                  </span>
                  <span>{location}</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {supervisors && supervisors.length > 0 && (
        <div className="mt-4 rounded-lg border border-white/[0.07] bg-[#0E1220] px-3.5 py-2 text-xs text-[#A3A8B8]">
          <span className="font-medium text-[#F5F5FA]">Research Supervisors: </span>
          <span>{supervisors.join(' and ')}</span>
        </div>
      )}

      {projectTitle && (
        <p className="mt-3 text-xs font-medium text-[#F5F5FA]/90">
          Research Project: <span className="text-[#A78BFA]">{projectTitle}</span>
        </p>
      )}

      <p className="mt-4 text-sm leading-relaxed text-[#A3A8B8]">{summary}</p>

      {contributions && contributions.length > 0 && (
        <ul className="mt-3.5 space-y-2 text-sm leading-relaxed text-[#A3A8B8]">
          {contributions.map((bullet) => (
            <li key={bullet} className="flex gap-2.5">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]"
                aria-hidden="true"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      )}

      {technologies && technologies.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="rounded border border-white/[0.08] bg-[#171B2D] px-2 py-0.5 font-mono text-[11px] text-[#A3A8B8]"
            >
              {tech}
            </span>
          ))}
        </div>
      )}

      {note && (
        <p className="mt-4 border-t border-white/[0.06] pt-3 text-xs text-[#7C8296]">{note}</p>
      )}
    </article>
  );
}
