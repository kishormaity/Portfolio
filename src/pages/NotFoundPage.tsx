import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SeoHead } from '../components/common/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found - Kishor Maity"
        description="The requested page could not be found."
        path="/404"
      />
      <div className="mx-auto max-w-3xl px-5 py-24 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-widest text-[#A78BFA]">404</p>
        <h1 className="mt-2 text-3xl font-bold text-[#F5F5FA]">Page not found</h1>
        <p className="mt-3 text-base text-[#A3A8B8]">
          The route you requested does not exist on this site.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#7C3AED] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#6D28D9]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-[#F5F5FA] hover:border-[#A78BFA]/50"
          >
            View All Projects
          </Link>
        </div>
      </div>
    </>
  );
}
