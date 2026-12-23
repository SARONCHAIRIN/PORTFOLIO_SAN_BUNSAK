import { useState } from 'react';
import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  MapPin,
  Send,
  User,
} from 'lucide-react';
import type { ContactLinks, PortfolioData } from '../data/portfolio';

interface HeroProps {
  personal: PortfolioData['personal'];
  contact: ContactLinks;
}

export function Hero({ personal, contact }: HeroProps) {
  const [cvStatus, setCvStatus] = useState<'idle' | 'checking' | 'missing'>('idle');
  const [photoError, setPhotoError] = useState(false);

  const handleDownloadCv = async () => {
    setCvStatus('checking');
    try {
      const response = await fetch(personal.cvFile, { method: 'GET' });
      const contentType = response.headers.get('content-type') || '';

      if (!response.ok || !contentType.includes('pdf')) {
        setCvStatus('missing');
        return;
      }

      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = personal.cvFileName || 'cv.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
      setCvStatus('idle');
    } catch {
      setCvStatus('missing');
    }
  };

  const socialLinks = [
    { id: 'github', label: 'GitHub', href: contact.github, icon: Github },
    { id: 'linkedin', label: 'LinkedIn', href: contact.linkedin, icon: Linkedin },
    { id: 'telegram', label: 'Telegram', href: contact.telegram, icon: Send },
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--bg)',
      }}
    >
      {/* Subtle Architectural Grid & Soft Ambient Backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute right-[10%] top-[12%] h-[420px] w-[420px] rounded-full blur-[120px]"
          style={{ backgroundColor: 'var(--accent-bg)' }}
        />
        <div
          className="absolute inset-0"
          style={{
            opacity: 0.04,
            backgroundImage:
              'linear-gradient(to right, var(--text-primary) 1px, transparent 1px), linear-gradient(to bottom, var(--text-primary) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse 85% 65% at 50% 25%, black, transparent)',
            WebkitMaskImage:
              'radial-gradient(ellipse 85% 65% at 50% 25%, black, transparent)',
          }}
        />
      </div>

      <div className="container-page">
        <div className="flex flex-col items-center justify-between gap-14 lg:flex-row lg:items-center lg:gap-16">
          {/* Left Column */}
          <div className="flex w-full max-w-2xl flex-col items-center text-center lg:items-start lg:text-left">
            {/* Goal Kicker (Clean bordered label, no pulsing dot) */}
            <div
              className="inline-flex items-center rounded-full border px-3.5 py-1.5 text-xs font-medium animate-fade-up"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-secondary)',
              }}
            >
              {personal.careerGoal} · {personal.universityShort} {personal.major} ({personal.year})
            </div>

            <p
              className="mt-7 font-mono-meta text-sm font-medium animate-fade-up"
              style={{
                color: 'var(--accent-text)',
                animationDelay: '60ms',
              }}
            >
              Hi, I&apos;m {personal.name}
            </p>

            <h1
              className="mt-3 font-display text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl hero-gradient-title text-balance animate-fade-up"
              style={{ animationDelay: '120ms' }}
            >
              {personal.role}
            </h1>

            <p
              className="mt-5 text-base font-semibold sm:text-lg animate-fade-up"
              style={{
                color: 'var(--text-primary)',
                animationDelay: '170ms',
              }}
            >
              {personal.year} {personal.major} student at {personal.universityShort}.
            </p>

            <p
              className="mt-3 max-w-xl text-sm leading-relaxed sm:text-base animate-fade-up"
              style={{
                color: 'var(--text-secondary)',
                animationDelay: '210ms',
              }}
            >
              {personal.valueStatement}
            </p>

            {/* Primary & Secondary CTAs */}
            <div
              className="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start animate-fade-up"
              style={{ animationDelay: '250ms' }}
            >
              <a
                href="#projects"
                className="btn-primary min-h-[44px] whitespace-nowrap shrink-0"
              >
                <span>View My Projects</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleDownloadCv}
                disabled={cvStatus === 'checking'}
                className="btn-ghost min-h-[44px] whitespace-nowrap shrink-0 disabled:opacity-60"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{cvStatus === 'checking' ? 'Checking CV...' : 'Download CV'}</span>
              </button>
            </div>

            {cvStatus === 'missing' && (
              <p
                role="status"
                className="mt-4 max-w-xl rounded-xl border px-4 py-3 text-xs leading-relaxed"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--bg-card)',
                  color: 'var(--text-secondary)',
                }}
              >
                CV file placeholder (<span className="font-mono-meta">{personal.cvFileName}</span>): place your PDF file at{' '}
                <span className="font-mono-meta" style={{ color: 'var(--text-primary)' }}>
                  public/{personal.cvFileName}
                </span>{' '}
                to enable direct downloads.
              </p>
            )}

            {/* Social Icons + Location Row */}
            <div
              className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start animate-fade-up"
              style={{ animationDelay: '290ms' }}
            >
              <div className="flex items-center gap-2.5">
                {socialLinks.map((item) => {
                  const Icon = item.icon;
                  const hasUrl = item.href.trim().length > 0;

                  if (hasUrl) {
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.label}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-border)]"
                        style={{
                          borderColor: 'var(--border-strong)',
                          backgroundColor: 'var(--bg-card)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </a>
                    );
                  }

                  return (
                    <a
                      key={item.id}
                      href="#contact"
                      title={`${item.label} placeholder — configure in src/data/portfolio.ts`}
                      aria-label={`${item.label} (not configured yet)`}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-dashed transition-colors hover:border-[var(--accent-border)]"
                      style={{
                        borderColor: 'var(--border-strong)',
                        backgroundColor: 'var(--bg-card)',
                        color: 'var(--text-muted)',
                      }}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>

              <span
                aria-hidden="true"
                className="mx-1 hidden h-5 w-px sm:inline-block"
                style={{ backgroundColor: 'var(--border-strong)' }}
              />

              <span
                className="inline-flex items-center gap-1.5 text-sm font-medium"
                style={{ color: 'var(--text-secondary)' }}
              >
                <MapPin
                  className="h-4 w-4 shrink-0"
                  style={{ color: 'var(--accent-text)' }}
                  aria-hidden="true"
                />
                <span>{personal.location}</span>
              </span>
            </div>
          </div>

          {/* Right Column: Circular Framed Portrait Matching Reference */}
          <div
            className="relative flex shrink-0 items-center justify-center animate-fade-up"
            style={{ animationDelay: '160ms' }}
          >
            {/* Subtle decorative code markers matching screenshot */}
            <span
              aria-hidden="true"
              className="font-mono-meta pointer-events-none absolute -top-2 left-4 text-sm font-semibold select-none"
              style={{ color: 'var(--accent-text)', opacity: 0.45 }}
            >
              &lt;/&gt;
            </span>
            <span
              aria-hidden="true"
              className="font-mono-meta pointer-events-none absolute right-4 bottom-2 text-sm font-semibold select-none"
              style={{ color: 'var(--accent-text)', opacity: 0.45 }}
            >
              &#123; &#125;
            </span>

            {/* Soft radial halo behind circle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-80 w-80 rounded-full blur-3xl sm:h-96 sm:w-96"
              style={{ backgroundColor: 'var(--accent-bg)' }}
            />

            {/* Main Circular Portrait Container */}
            <div
              className="relative flex h-64 w-64 items-center justify-center overflow-hidden rounded-full border-4 shadow-2xl sm:h-80 sm:w-80 lg:h-[360px] lg:w-[360px]"
              style={{
                borderColor: 'var(--border-strong)',
                background:
                  'radial-gradient(circle at 35% 30%, var(--accent-bg), var(--bg-card) 72%)',
              }}
            >
              {personal.photo.trim().length > 0 && !photoError ? (
                <img
                  src={personal.photo}
                  alt={`${personal.name} portrait`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setPhotoError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center justify-center px-6 text-center">
                  <div
                    className="flex h-20 w-20 items-center justify-center rounded-full border border-dashed"
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: 'var(--bg-elevated)',
                      color: 'var(--accent-text)',
                    }}
                  >
                    <User className="h-9 w-9" aria-hidden="true" />
                  </div>
                  <p
                    className="mt-4 font-display text-sm font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Profile Photo Placeholder
                  </p>
                  <p
                    className="mt-1 font-mono-meta text-[11px]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Add public/photo.jpg in src/data/portfolio.ts
                  </p>
                </div>
              )}
            </div>

            {/* Two minimal floating context tags on circle perimeter */}
            <div
              className="absolute top-6 right-0 rounded-xl border px-3 py-1.5 text-xs font-semibold shadow-md backdrop-blur-md sm:right-2"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-primary)',
              }}
            >
              {personal.universityShort} · {personal.year}
            </div>

            <div
              className="absolute bottom-6 left-0 rounded-xl border px-3 py-1.5 text-xs font-semibold shadow-md backdrop-blur-md sm:left-2"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg-card)',
                color: 'var(--accent-text)',
              }}
            >
              GPA {personal.gpa}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
