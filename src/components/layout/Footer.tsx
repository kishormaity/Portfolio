import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#0B0E1A]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#A3A8B8]">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 transition-colors hover:text-[#F5F5FA]"
          >
            <Mail className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
            <span>{PROFILE.email}</span>
          </a>
          <span className="text-white/20" aria-hidden="true">
            ·
          </span>
          <span className="text-xs text-[#7C8296]">
            &copy; {year} {PROFILE.name}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Kishor Maity on GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#111525] text-[#A3A8B8] transition-colors hover:border-[#A78BFA]/40 hover:text-[#F5F5FA]"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Kishor Maity on LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#111525] text-[#A3A8B8] transition-colors hover:border-[#A78BFA]/40 hover:text-[#F5F5FA]"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
