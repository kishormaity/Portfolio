import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { BrandMark } from '../common/BrandMark';

const NAV_ITEMS = [
  { label: 'Work', to: '/projects' },
  { label: 'About', to: '/about' },
  { label: 'Journey', to: '/journey' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const hasPublicResume = Boolean(PROFILE.resumeViewUrl);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#0B0E1A]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          className="group flex items-center gap-2.5 text-[#F5F5FA] transition-opacity hover:opacity-90"
          aria-label="Kishor Maity - Home"
        >
          <BrandMark className="h-6 w-6 shrink-0" />
          <span className="text-[15px] font-semibold tracking-tight">{PROFILE.name}</span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium transition-colors ${
                  isActive ? 'text-[#F5F5FA]' : 'text-[#A3A8B8] hover:text-[#F5F5FA]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[21px] h-[2px] rounded-full bg-[#8B5CF6]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}

          {hasPublicResume && PROFILE.resumeViewUrl ? (
            <a
              href={PROFILE.resumeViewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md border border-white/12 bg-white/[0.03] px-3 py-1.5 text-sm font-medium text-[#F5F5FA] transition-colors hover:border-[#8B5CF6]/60 hover:bg-[#8B5CF6]/10"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
            </a>
          ) : (
            <Link
              to="/about#resume"
              className="inline-flex items-center gap-1 rounded-md border border-white/12 bg-white/[0.03] px-3 py-1.5 text-sm font-medium text-[#F5F5FA] transition-colors hover:border-[#8B5CF6]/60 hover:bg-[#8B5CF6]/10"
            >
              <span>Resume</span>
            </Link>
          )}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#111525] text-[#F5F5FA] transition-colors hover:border-[#A78BFA]/40 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-white/[0.08] bg-[#0B0E1A] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#8B5CF6]/15 text-[#F5F5FA]'
                      : 'text-[#A3A8B8] hover:bg-white/[0.04] hover:text-[#F5F5FA]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            {hasPublicResume && PROFILE.resumeViewUrl ? (
              <a
                href={PROFILE.resumeViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-between rounded-lg border border-white/12 bg-[#111525] px-3 py-2.5 text-base font-medium text-[#F5F5FA] hover:border-[#8B5CF6]/60"
              >
                <span>Resume (PDF)</span>
                <ArrowUpRight className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
              </a>
            ) : (
              <Link
                to="/about#resume"
                className="mt-2 inline-flex items-center justify-between rounded-lg border border-white/12 bg-[#111525] px-3 py-2.5 text-base font-medium text-[#F5F5FA] hover:border-[#8B5CF6]/60"
              >
                <span>Resume</span>
              </Link>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
