import { Briefcase, GraduationCap } from 'lucide-react';
import { RevealSection } from './RevealSection';
import { SectionHeader } from './SectionHeader';
import type { EducationItem, ExperienceItem } from '../data/portfolio';

interface TimelineProps {
  education: EducationItem[];
  experience: ExperienceItem[];
  showPlaceholder: boolean;
}

export function Timeline({
  education,
  experience,
  showPlaceholder,
}: TimelineProps) {
  const showExperienceBlock = experience.length > 0 || showPlaceholder;

  return (
    <RevealSection
      id="timeline"
      className="section-pad border-b"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--bg-subtle)',
      }}
    >
      <div className="container-page">
        <SectionHeader
          eyebrow="Experience & Education"
          title="Academic & Development Track"
          description="University education and computer lab support experience from my CV."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Experience */}
          {showExperienceBlock && (
            <div>
              <div
                className="flex items-center gap-2.5 border-b pb-3.5"
                style={{ borderColor: 'var(--border)' }}
              >
                <Briefcase
                  className="h-4 w-4"
                  style={{ color: 'var(--accent-text)' }}
                  aria-hidden="true"
                />
                <h3
                  className="font-display text-lg font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Experience
                </h3>
              </div>

              {experience.length > 0 ? (
                <ol className="mt-6 space-y-4">
                  {experience.map((item) => (
                    <li
                      key={item.id}
                      className="card-surface grid gap-4 p-5 sm:grid-cols-[140px_1fr] sm:p-6"
                    >
                      <div
                        className="font-mono-meta text-xs pt-0.5"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {item.period}
                      </div>
                      <div>
                        <h4
                          className="font-display text-base font-semibold"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {item.title}
                        </h4>
                        <p
                          className="mt-0.5 text-sm font-medium"
                          style={{ color: 'var(--accent-text)' }}
                        >
                          {item.organization}
                        </p>
                        {item.highlights.length > 0 && (
                          <ul
                            className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            {item.highlights.map((bullet) => (
                              <li key={bullet}>{bullet}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              ) : (
                <div
                  className="mt-6 rounded-2xl border border-dashed p-6"
                  style={{
                    borderColor: 'var(--border-strong)',
                    backgroundColor: 'var(--bg-card)',
                  }}
                >
                  <p className="eyebrow">Placeholder · Experience</p>
                  <p
                    className="mt-2.5 text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    No experience entries added yet. Add roles in{' '}
                    <code
                      className="font-mono-meta"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      src/data/portfolio.ts
                    </code>
                    .
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Education */}
          <div>
            <div
              className="flex items-center gap-2.5 border-b pb-3.5"
              style={{ borderColor: 'var(--border)' }}
            >
              <GraduationCap
                className="h-4 w-4"
                style={{ color: 'var(--accent-text)' }}
                aria-hidden="true"
              />
              <h3
                className="font-display text-lg font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                Education
              </h3>
            </div>

            <ol className="mt-6 space-y-4">
              {education.map((edu) => (
                <li
                  key={edu.id}
                  className="card-surface grid gap-4 p-5 sm:grid-cols-[140px_1fr] sm:p-6"
                >
                  <div
                    className="font-mono-meta text-xs pt-0.5"
                    style={{ color: 'var(--accent-text)' }}
                  >
                    {edu.year}
                  </div>
                  <div>
                    <h4
                      className="font-display text-base font-semibold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {edu.institution}
                    </h4>
                    <p
                      className="mt-0.5 text-sm font-medium"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {edu.major}
                    </p>
                    <p
                      className="mt-1 text-xs"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {edu.location}
                    </p>
                    {edu.details && (
                      <p
                        className="mt-2.5 font-mono-meta text-xs font-medium"
                        style={{ color: 'var(--accent-text)' }}
                      >
                        {edu.details}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
