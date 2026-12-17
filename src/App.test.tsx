import { describe, expect, it, vi, afterEach } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import { FEATURED_PROJECTS, PROJECTS } from './data/projects';
import { CERTIFICATIONS } from './data/certifications';
import { ACHIEVEMENT_ENTRIES } from './data/achievements';
import { PROFILE } from './data/profile';
import { getPrerenderRoutes, getRouteMetadata } from './entry-server';

function renderAt(pathUrl: string) {
  return render(
    <MemoryRouter initialEntries={[pathUrl]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Portfolio routing, content, and interactions', () => {
  it('renders homepage with approved headline, 3 featured projects, and minimal footer', () => {
    renderAt('/');
    expect(screen.getByRole('heading', { name: 'Kishor Maity', level: 1 })).toBeInTheDocument();
    expect(
      screen.getByText('Building reliable AI systems and software products.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /View My Work/i })).toHaveAttribute('href', '/projects');
    expect(screen.getByRole('link', { name: /Get in Touch/i })).toHaveAttribute('href', '/contact');

    expect(FEATURED_PROJECTS).toHaveLength(3);
    for (const p of FEATURED_PROJECTS) {
      expect(screen.getByRole('heading', { name: p.title })).toBeInTheDocument();
    }

    const codeRegion = screen.getByRole('region', { name: /LangGraph coordinator code excerpt/i });
    expect(codeRegion).toHaveAttribute('tabindex', '0');

    expect(screen.getByRole('link', { name: new RegExp(PROFILE.email) })).toHaveAttribute(
      'href',
      `mailto:${PROFILE.email}`,
    );
  });

  it('navigates and toggles accessible mobile menu with Escape support', () => {
    renderAt('/');
    const menuBtn = screen.getByRole('button', { name: /Open navigation menu/i });
    expect(menuBtn).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(menuBtn);
    expect(menuBtn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('navigation', { name: 'Mobile navigation' })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
    expect(
      screen.queryByRole('navigation', { name: 'Mobile navigation' }),
    ).not.toBeInTheDocument();
  });

  it('filters all 8 projects by category on /projects and handles optional links cleanly', () => {
    renderAt('/projects');
    expect(PROJECTS).toHaveLength(8);
    expect(screen.getAllByRole('article')).toHaveLength(8);

    fireEvent.click(screen.getByRole('button', { name: 'Agentic AI' }));
    expect(screen.getAllByRole('article')).toHaveLength(2);
    expect(screen.getByText('Wayfarer - Multi-Agent AI Travel Agent')).toBeInTheDocument();
    expect(screen.getByText('Nexuron Order Resolution Agent')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'LLM & RAG' }));
    expect(screen.getAllByRole('article')).toHaveLength(2);
    expect(screen.getByText('IntelliDocs - Google Drive Semantic Search')).toBeInTheDocument();
    expect(screen.getByText('Vaani (The Relay) - Citation-Grounded RAG & LLM Gateway')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'All' }));
    expect(screen.getAllByRole('article')).toHaveLength(8);
  });

  it('renders every project slug with required case study sections and optional metadata guards', () => {
    for (const project of PROJECTS) {
      const { unmount } = renderAt(`/projects/${project.slug}`);
      expect(screen.getByRole('heading', { name: project.title, level: 1 })).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: 'Problem Statement' })).toBeInTheDocument();
      expect(
        screen.getByRole('heading', { name: 'Proposed & Implemented Solution' }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole('heading', { name: 'Individual Contributions' }),
      ).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: 'System Architecture' })).toBeInTheDocument();
      expect(
        screen.getByRole('heading', { name: 'Engineering Decisions & Trade-offs' }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole('heading', { name: 'Reliability & Failure Handling' }),
      ).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: 'Testing & Evaluation' })).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: 'Results & Limitations' })).toBeInTheDocument();

      if (project.repoUrl) {
        const repoLink = screen.getByRole('link', { name: /View Repository/i });
        expect(repoLink).toHaveAttribute('href', project.repoUrl);
        expect(repoLink).toHaveAttribute('rel', 'noopener noreferrer');
      } else {
        expect(screen.queryByRole('link', { name: /View Repository/i })).not.toBeInTheDocument();
      }

      if (project.liveDemoUrl) {
        const demoLink = screen.getByRole('link', { name: /Live Demo/i });
        expect(demoLink).toHaveAttribute('href', project.liveDemoUrl);
        expect(demoLink).toHaveAttribute('rel', 'noopener noreferrer');
      } else {
        expect(screen.queryByRole('link', { name: /Live Demo/i })).not.toBeInTheDocument();
      }

      expect(document.title).toContain(project.shortTitle);
      unmount();
    }
  });

  it('handles invalid project slugs and unknown routes cleanly', () => {
    const invalidProject = renderAt('/projects/non-existent-slug');
    expect(
      screen.getByRole('heading', { name: 'Project case study not found' }),
    ).toBeInTheDocument();
    invalidProject.unmount();

    renderAt('/unknown-route');
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Back to Home/i })).toHaveAttribute('href', '/');
  });

  it('displays CGPA 8.41/10, organization-first experience, completed research, separate leadership roles, and all 9 certifications', () => {
    const about = renderAt('/about');
    expect(screen.getByText(/CGPA 8\.41\/10/)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'InnerWhispers' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'KIIT - COIR MedTech' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Training Wheels' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Birla Institute of Technology, Mesra' }),
    ).toBeInTheDocument();
    expect(screen.getByText('AI & Automation Intern')).toBeInTheDocument();
    expect(screen.getByText('Freelance Full-Stack Developer')).toBeInTheDocument();
    expect(screen.getByText('Undergraduate Researcher - AI & Cybersecurity')).toBeInTheDocument();
    expect(screen.getByText('December 2025 - May 2026')).toBeInTheDocument();
    expect(screen.getByText('Completed')).toBeInTheDocument();
    expect(screen.getByText(/Dr\. Kamta Nath Mishra and Dr\. Soumya Ray/)).toBeInTheDocument();
    expect(screen.getByText(/NextAuth and Firebase/i)).toBeInTheDocument();

    const bodyText = document.body.textContent ?? '';
    expect(bodyText).not.toMatch(/deoghar|off[- ]campus|pravas|r(?:\u00e9sum[e\u00e9]|esum\u00e9)/i);
    expect(screen.getByRole('heading', { name: 'Technical Skills' })).toBeInTheDocument();
    expect(document.title).toBe('About - Kishor Maity');
    about.unmount();

    renderAt('/journey');
    expect(CERTIFICATIONS).toHaveLength(9);
    for (const cert of CERTIFICATIONS) {
      expect(screen.getByText(cert.title)).toBeInTheDocument();
    }
    for (const ach of ACHIEVEMENT_ENTRIES) {
      expect(screen.getByText(ach.organization)).toBeInTheDocument();
      expect(screen.getByText(ach.role)).toBeInTheDocument();
    }
    const journeyText = document.body.textContent ?? '';
    expect(journeyText).not.toMatch(/deoghar|off[- ]campus|pravas|r(?:\u00e9sum[e\u00e9]|esum\u00e9)/i);
  });

  it('renders valid View Resume, Download Resume, and Navbar Resume links', () => {
    renderAt('/about');
    expect(PROFILE.resumeViewUrl).toBeTruthy();
    expect(PROFILE.resumeDownloadUrl).toBeTruthy();

    const navResume = screen.getByRole('link', { name: 'Resume' });
    expect(navResume).toHaveAttribute('href', PROFILE.resumeViewUrl);
    expect(navResume).toHaveAttribute('rel', 'noopener noreferrer');

    const viewLink = screen.getByRole('link', { name: /View Resume/i });
    expect(viewLink).toHaveAttribute('href', PROFILE.resumeViewUrl);
    expect(viewLink).toHaveAttribute('rel', 'noopener noreferrer');

    const dlLink = screen.getByRole('link', { name: /Download Resume/i });
    expect(dlLink).toHaveAttribute('href', PROFILE.resumeDownloadUrl);
    expect(dlLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('validates contact form inputs and handles production success, HTTP errors, and network failures', async () => {
    renderAt('/contact');

    // Validation errors on empty submit
    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));
    const nameInput = screen.getByLabelText(/Name/i);
    expect(nameInput).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText(/Please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter a valid email address/i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter a message of at least 10 characters/i)).toBeInTheDocument();

    // Populate valid fields and simulate deployed Netlify origin
    vi.stubGlobal('location', {
      ...window.location,
      hostname: 'kishor-maity-portfolio.netlify.app',
    });

    const emailInput = screen.getByRole('textbox', { name: /^Email/i });
    fireEvent.change(nameInput, { target: { value: 'Recruiter Test' } });
    fireEvent.change(emailInput, { target: { value: 'recruiter@example.com' } });
    fireEvent.change(screen.getByLabelText(/Message/i), {
      target: { value: 'Interested in discussing an AI engineering internship opportunity.' },
    });

    // 1. Successful submission
    const fetchMock = vi.fn().mockResolvedValueOnce({ ok: true, status: 200 });
    vi.stubGlobal('fetch', fetchMock);
    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));
    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(/Message received/i);
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);

    // 2. HTTP 500 failure
    fireEvent.change(screen.getByRole('textbox', { name: /^Name/i }), { target: { value: 'Recruiter Test' } });
    fireEvent.change(screen.getByRole('textbox', { name: /^Email/i }), { target: { value: 'recruiter@example.com' } });
    fireEvent.change(screen.getByLabelText(/Message/i), {
      target: { value: 'Testing HTTP 500 response handling on form submit.' },
    });
    fetchMock.mockResolvedValueOnce({ ok: false, status: 500 });
    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));
    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(/could not be delivered/i);
    });

    // 3. Network rejection
    fetchMock.mockRejectedValueOnce(new Error('Network down'));
    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));
    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(/could not be delivered/i);
    });

    vi.unstubAllGlobals();
  });

  it('generates prerender route list and unique metadata for every public path', () => {
    const routes = getPrerenderRoutes();
    expect(routes).toContain('/');
    expect(routes).toContain('/projects');
    expect(routes).toContain('/projects/wayfarer');
    expect(routes).toContain('/about');
    expect(routes).toContain('/journey');
    expect(routes).toContain('/contact');

    const wayfarerMeta = getRouteMetadata('/projects/wayfarer');
    expect(wayfarerMeta.title).toContain('Wayfarer');
    expect(wayfarerMeta.ogType).toBe('article');
    expect(wayfarerMeta.canonical).toBe('https://kishor-maity-portfolio.netlify.app/projects/wayfarer');
  });
});
