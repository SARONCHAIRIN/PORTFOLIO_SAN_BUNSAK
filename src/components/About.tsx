import { RevealSection } from './RevealSection';
import { SectionHeader } from './SectionHeader';
import type { PortfolioData } from '../data/portfolio';

interface AboutProps {
  personal: PortfolioData['personal'];
  about: PortfolioData['about'];
  showPlaceholder: boolean;
}

export function About({ personal, about, showPlaceholder }: AboutProps) {
  const hasBio = about.bio.trim().length > 0;

  if (!hasBio && !showPlaceholder) {
    return null;
  }

  return (
    <RevealSection
      id="about"
      className="section-pad border-b"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--bg)',
      }}
    >
      <div className="container-page">
        <SectionHeader
          eyebrow="About Me"
          title="An IT student focused on growth and problem solving"
          description="Academic foundation, languages, and personal interests from my CV."
        />

        <div className="mt-12 grid gap-10 md:gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div className="space-y-8">
            {hasBio ? (
              <p
                className="text-base leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {about.bio}
              </p>
            ) : (
              <div
                className="rounded-2xl border border-dashed p-6"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--bg-card)',
                }}
              >
                <p className="eyebrow">Placeholder · About Me</p>
                <p
                  className="mt-2.5 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Add a 2–3 sentence personal introduction in{' '}
                  <code
                    className="font-mono-meta"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    src/data/portfolio.ts
                  </code>{' '}
                  (<code className="font-mono-meta">about.bio</code>).
                </p>
              </div>
            )}

            {/* Spoken Languages & Interests from CV */}
            <div className="grid gap-6 sm:grid-cols-2">
              {about.spokenLanguages.length > 0 && (
                <div
                  className="border-t pt-5"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <p className="eyebrow">Languages</p>
                  <ul className="mt-3 space-y-2">
                    {about.spokenLanguages.map((lang) => (
                      <li
                        key={lang.name}
                        className="flex items-baseline justify-between text-sm"
                      >
                        <span
                          className="font-medium"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {lang.name}
                        </span>
                        <span
                          className="font-mono-meta text-xs"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {lang.level}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {about.interests.length > 0 && (
                <div
                  className="border-t pt-5"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <p className="eyebrow">Interests &amp; Hobbies</p>
                  <p
                    className="mt-3 text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {about.interests.join(' · ')}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="card-surface p-6 sm:p-7">
            <p className="eyebrow">Quick Summary</p>
            <dl
              className="mt-5 divide-y"
              style={{ borderColor: 'var(--border)' }}
            >
              <div
                className="flex items-baseline justify-between gap-4 py-3"
                style={{ borderColor: 'var(--border)' }}
              >
                <dt className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                  University
                </dt>
                <dd className="text-sm font-semibold text-right" style={{ color: 'var(--text-primary)' }}>
                  {personal.university}
                </dd>
              </div>
              <div
                className="flex items-baseline justify-between gap-4 py-3"
                style={{ borderColor: 'var(--border)' }}
              >
                <dt className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                  Program
                </dt>
                <dd className="text-sm font-semibold text-right" style={{ color: 'var(--text-primary)' }}>
                  {personal.major} · {personal.year}
                </dd>
              </div>
              <div
                className="flex items-baseline justify-between gap-4 py-3"
                style={{ borderColor: 'var(--border)' }}
              >
                <dt className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                  GPA
                </dt>
                <dd className="font-mono-meta text-sm font-semibold text-right" style={{ color: 'var(--accent-text)' }}>
                  {personal.gpa}
                </dd>
              </div>
              <div
                className="flex items-baseline justify-between gap-4 py-3"
                style={{ borderColor: 'var(--border)' }}
              >
                <dt className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                  Location
                </dt>
                <dd className="text-sm font-semibold text-right" style={{ color: 'var(--text-primary)' }}>
                  {personal.location}
                </dd>
              </div>
              <div
                className="flex items-baseline justify-between gap-4 py-3"
                style={{ borderColor: 'var(--border)' }}
              >
                <dt className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                  Role
                </dt>
                <dd className="text-sm font-semibold text-right" style={{ color: 'var(--text-primary)' }}>
                  {personal.role}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
