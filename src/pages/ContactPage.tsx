import { useRef, useState, type FormEvent } from 'react';
import { Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SeoHead } from '../components/common/SeoHead';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmitStatus =
  | { state: 'idle' }
  | { state: 'submitting' }
  | { state: 'success'; detail: string }
  | { state: 'error'; detail: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(name: string, email: string, message: string): FormErrors {
  const errors: FormErrors = {};
  if (name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }
  return errors;
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [botField, setBotField] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ state: 'idle' });
  const [copied, setCopied] = useState(false);
  const submittingRef = useRef(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (submittingRef.current || botField.trim().length > 0) {
      return;
    }

    const validation = validateForm(name, email, message);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }

    const isLocalHost =
      window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    if (isLocalHost) {
      setStatus({
        state: 'error',
        detail:
          'Netlify Forms delivery is only active on the deployed Netlify environment. Use the direct email link below to reach me immediately.',
      });
      return;
    }

    submittingRef.current = true;
    setStatus({ state: 'submitting' });

    try {
      const encoded = new URLSearchParams({
        'form-name': 'contact',
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim() || 'Portfolio Contact',
        message: message.trim(),
      });

      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encoded.toString(),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      setStatus({
        state: 'success',
        detail: 'Message received. I will get back to you as soon as possible.',
      });
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setStatus({
        state: 'error',
        detail:
          'Your message could not be delivered right now. Please email me directly using the fallback link below.',
      });
    } finally {
      submittingRef.current = false;
    }
  }

  const mailtoFallbackHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    subject.trim() || 'Portfolio Inquiry',
  )}&body=${encodeURIComponent(message.trim())}`;

  return (
    <>
      <SeoHead
        title="Contact - Kishor Maity"
        description="Contact Kishor Maity for AI/ML engineering, LLM systems, backend, and full-stack software engineering internships or entry-level opportunities."
        path="/contact"
      />

      <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-16">
        <header className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[#A78BFA]">Contact</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#F5F5FA] sm:text-4xl">
            Get in Touch
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#A3A8B8]">
            I am open to AI/ML engineering, LLM systems, backend, and full-stack software
            engineering internships and entry-level roles, as well as technical collaborations.
          </p>
        </header>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct contact details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-white/[0.08] bg-[#111525] p-6">
              <h2 className="text-base font-semibold text-[#F5F5FA]">Direct Channels</h2>

              <div className="mt-5 space-y-4">
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-[#7C8296]">
                    Email
                  </span>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#F5F5FA] hover:text-[#A78BFA]"
                    >
                      <Mail className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
                      <span>{PROFILE.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1 rounded border border-white/10 bg-[#171B2D] px-2 py-1 text-xs text-[#A3A8B8] transition-colors hover:border-[#A78BFA]/40 hover:text-[#F5F5FA]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-[#34D399]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-[#7C8296]">
                    Profiles
                  </span>
                  <div className="mt-2 flex flex-col gap-2.5">
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-[#A3A8B8] transition-colors hover:text-[#F5F5FA]"
                    >
                      <Github className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
                      <span>github.com/kishormaity</span>
                    </a>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-[#A3A8B8] transition-colors hover:text-[#F5F5FA]"
                    >
                      <Linkedin className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
                      <span>linkedin.com/in/kishor-maity</span>
                    </a>
                  </div>
                </div>

                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-[#7C8296]">
                    Location &amp; Education
                  </span>
                  <p className="mt-1 text-sm text-[#A3A8B8]">
                    {PROFILE.university} · Class of {PROFILE.graduationYear}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form (Netlify Forms) */}
          <div className="lg:col-span-7">
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-white/[0.08] bg-[#111525] p-6 sm:p-8"
            >
              <input type="hidden" name="form-name" value="contact" />
              <div className="hidden" aria-hidden="true">
                <label>
                  Leave this field empty:
                  <input
                    name="bot-field"
                    value={botField}
                    onChange={(e) => setBotField(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#F5F5FA]">
                    Name <span className="text-[#A78BFA]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="mt-2 w-full rounded-lg border border-white/12 bg-[#0B0E1A] px-3.5 py-2.5 text-sm text-[#F5F5FA] placeholder-[#7C8296] focus:border-[#8B5CF6] focus:outline-none"
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#F5F5FA]"
                  >
                    Email <span className="text-[#A78BFA]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="mt-2 w-full rounded-lg border border-white/12 bg-[#0B0E1A] px-3.5 py-2.5 text-sm text-[#F5F5FA] placeholder-[#7C8296] focus:border-[#8B5CF6] focus:outline-none"
                    placeholder="you@company.com"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-[#F5F5FA]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-white/12 bg-[#0B0E1A] px-3.5 py-2.5 text-sm text-[#F5F5FA] placeholder-[#7C8296] focus:border-[#8B5CF6] focus:outline-none"
                  placeholder="Internship inquiry, collaboration, or engineering role"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#F5F5FA]"
                >
                  Message <span className="text-[#A78BFA]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="mt-2 w-full resize-y rounded-lg border border-white/12 bg-[#0B0E1A] px-3.5 py-2.5 text-sm text-[#F5F5FA] placeholder-[#7C8296] focus:border-[#8B5CF6] focus:outline-none"
                  placeholder="Tell me about the role, project, or question..."
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status.state === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#7C3AED] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6D28D9] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{status.state === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                </button>

                <a
                  href={mailtoFallbackHref}
                  className="text-xs font-medium text-[#A3A8B8] underline underline-offset-4 hover:text-[#F5F5FA]"
                >
                  Or open in email client
                </a>
              </div>

              {status.state === 'success' && (
                <div
                  role="status"
                  className="mt-5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200"
                >
                  {status.detail}
                </div>
              )}

              {status.state === 'error' && (
                <div
                  role="alert"
                  className="mt-5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
                >
                  <p>{status.detail}</p>
                  <a
                    href={mailtoFallbackHref}
                    className="mt-2 inline-block font-medium text-[#F5F5FA] underline underline-offset-4"
                  >
                    Send directly to {PROFILE.email}
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
