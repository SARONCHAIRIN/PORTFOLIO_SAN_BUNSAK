import { useEffect, useState } from 'react';
import { ExternalLink, FolderCode, Github, ImageIcon, X } from 'lucide-react';
import { RevealSection } from './RevealSection';
import { SectionHeader } from './SectionHeader';
import type { ProjectItem } from '../data/portfolio';

interface ProjectsProps {
  projects: ProjectItem[];
  showPlaceholder: boolean;
}

export function Projects({ projects, showPlaceholder }: ProjectsProps) {
  const [activeScreenshot, setActiveScreenshot] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveScreenshot(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (projects.length === 0 && !showPlaceholder) {
    return null;
  }

  return (
    <RevealSection
      id="projects"
      className="section-pad border-b"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--bg)',
      }}
    >
      <div className="container-page">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="Projects"
            title="Academic & Personal Projects"
            description="Projects listed in my CV (2025–2026). Add descriptions, screenshots, and repository links in src/data/portfolio.ts."
          />
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const hasScreenshot = Boolean(project.screenshot && project.screenshot.trim().length > 0);
            const imageFailed = !hasScreenshot || failedImages[project.id];
            const hasDescription = project.problemSolved.trim().length > 0;
            const hasRole = project.role.trim().length > 0;
            const hasTech = project.techUsed.length > 0;
            const hasGithub = project.githubUrl.trim().length > 0;
            const hasDemo = project.demoUrl.trim().length > 0;

            return (
              <article
                key={project.id}
                className="card-surface group flex flex-col overflow-hidden"
              >
                <div
                  className="relative aspect-[16/10] w-full overflow-hidden border-b"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--bg-elevated)',
                  }}
                >
                  {!imageFailed && project.screenshot ? (
                    <button
                      type="button"
                      onClick={() => setActiveScreenshot(project)}
                      aria-label={`Preview screenshot for ${project.name}`}
                      className="block h-full w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)]"
                    >
                      <img
                        src={project.screenshot}
                        alt={`${project.name} screenshot`}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </button>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center">
                      {showPlaceholder ? (
                        <ImageIcon
                          className="h-6 w-6"
                          style={{ color: 'var(--text-muted)' }}
                          aria-hidden="true"
                        />
                      ) : (
                        <FolderCode
                          className="h-6 w-6"
                          style={{ color: 'var(--text-muted)' }}
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className="font-mono-meta text-[11px]"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {showPlaceholder ? '[Screenshot placeholder]' : project.name}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between gap-2">
                    <p
                      className="font-mono-meta text-xs"
                      style={{ color: 'var(--accent-text)' }}
                    >
                      {hasRole ? project.role : showPlaceholder ? '[Role]' : 'Project'}
                    </p>
                    <span
                      className="font-mono-meta text-xs"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {project.period}
                    </span>
                  </div>

                  <h3
                    className="mt-2 font-display text-xl font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {project.name}
                  </h3>

                  {hasDescription ? (
                    <p
                      className="mt-3 flex-1 text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {project.problemSolved}
                    </p>
                  ) : showPlaceholder ? (
                    <p
                      className="mt-3 flex-1 text-sm leading-relaxed"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      [Add problem solved and project summary in{' '}
                      <code className="font-mono-meta text-xs">src/data/portfolio.ts</code>]
                    </p>
                  ) : (
                    <div className="flex-1" />
                  )}

                  {hasTech ? (
                    <p
                      className="mt-5 font-mono-meta text-xs leading-relaxed"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {project.techUsed.join(' · ')}
                    </p>
                  ) : showPlaceholder ? (
                    <p
                      className="mt-5 font-mono-meta text-xs"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      [Tech stack placeholder]
                    </p>
                  ) : null}

                  {(hasGithub || hasDemo || showPlaceholder) && (
                    <div
                      className="mt-6 flex items-center gap-5 border-t pt-4"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      {hasGithub ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 text-sm font-medium transition-colors hover:text-[var(--accent-text)]"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      ) : showPlaceholder ? (
                        <span
                          className="inline-flex items-center gap-1.5 text-xs"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>[GitHub link]</span>
                        </span>
                      ) : null}

                      {hasDemo ? (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 text-sm font-medium transition-colors hover:underline"
                          style={{ color: 'var(--accent-text)' }}
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      ) : showPlaceholder ? (
                        <span
                          className="inline-flex items-center gap-1.5 text-xs"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>[Demo link]</span>
                        </span>
                      ) : null}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Screenshot Lightbox Modal */}
      {activeScreenshot && activeScreenshot.screenshot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeScreenshot.name} screenshot preview`}
          onClick={() => setActiveScreenshot(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl border"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--bg-card)',
            }}
          >
            <div
              className="flex items-center justify-between border-b px-5 py-3.5"
              style={{ borderColor: 'var(--border)' }}
            >
              <div>
                <h3
                  className="font-display text-base font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {activeScreenshot.name}
                </h3>
                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {activeScreenshot.role || activeScreenshot.period}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveScreenshot(null)}
                aria-label="Close preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg transition-colors hover:bg-[var(--bg-elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                style={{ color: 'var(--text-secondary)' }}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="bg-black p-2 sm:p-4">
              <img
                src={activeScreenshot.screenshot}
                alt={`${activeScreenshot.name} enlarged screenshot`}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-full rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </RevealSection>
  );
}
