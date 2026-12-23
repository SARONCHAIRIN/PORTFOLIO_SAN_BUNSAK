import { RevealSection } from './RevealSection';
import { SectionHeader } from './SectionHeader';
import type { SkillCategory } from '../data/portfolio';

interface SkillsProps {
  skills: SkillCategory[];
  showPlaceholder: boolean;
}

export function Skills({ skills, showPlaceholder }: SkillsProps) {
  const hasAnySkill = skills.some((group) => group.items.length > 0);

  if (!hasAnySkill && !showPlaceholder) {
    return null;
  }

  return (
    <RevealSection
      id="skills"
      className="section-pad border-b"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--bg-subtle)',
      }}
    >
      <div className="container-page">
        <SectionHeader
          eyebrow="Skills"
          title="Technical Stack"
          description="Organized across languages, frameworks, developer tools, and databases."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {skills.map((group) => {
            const hasItems = group.items.length > 0;
            if (!hasItems && !showPlaceholder) {
              return null;
            }

            return (
              <div key={group.id} className="card-surface p-6 sm:p-7">
                <div
                  className="flex items-center justify-between gap-4 border-b pb-3.5"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <h3
                    className="font-display text-lg font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {group.category}
                  </h3>
                  {hasItems && (
                    <span
                      className="font-mono-meta text-xs"
                      style={{ color: 'var(--accent-text)' }}
                    >
                      {group.items.length}
                    </span>
                  )}
                </div>

                {hasItems ? (
                  <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="text-sm font-medium"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p
                    className="mt-4 text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <span
                      className="font-mono-meta text-xs"
                      style={{ color: 'var(--accent-text)' }}
                    >
                      [Placeholder]
                    </span>{' '}
                    {group.placeholderHint}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}
