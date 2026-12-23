import { Award, ExternalLink } from 'lucide-react';
import { RevealSection } from './RevealSection';
import { SectionHeader } from './SectionHeader';
import type { CertificateItem } from '../data/portfolio';

interface CertificatesProps {
  certificates: CertificateItem[];
  showPlaceholder: boolean;
}

export function Certificates({
  certificates,
  showPlaceholder,
}: CertificatesProps) {
  if (certificates.length === 0 && !showPlaceholder) {
    return null;
  }

  return (
    <RevealSection
      id="certificates"
      className="section-pad border-b"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--bg)',
      }}
    >
      <div className="container-page">
        <SectionHeader
          eyebrow="Certificates"
          title="Certifications & Training"
          description="Certificates listed in my CV."
        />

        {certificates.length > 0 ? (
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((cert) => (
              <div
                key={cert.id}
                className="card-surface flex flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <Award
                      className="h-5 w-5 shrink-0"
                      style={{ color: 'var(--accent-text)' }}
                      aria-hidden="true"
                    />
                    {cert.date && (
                      <span
                        className="font-mono-meta text-xs"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {cert.date}
                      </span>
                    )}
                  </div>
                  <h3
                    className="mt-4 font-display text-base font-semibold leading-snug"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {cert.name}
                  </h3>
                  {cert.issuer && (
                    <p
                      className="mt-1.5 text-sm"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {cert.issuer}
                    </p>
                  )}
                </div>

                {cert.credentialUrl && (
                  <div
                    className="mt-5 border-t pt-4"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium transition-colors hover:underline"
                      style={{ color: 'var(--accent-text)' }}
                    >
                      <span>View Credential</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div
            className="mt-12 rounded-2xl border border-dashed p-6"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--bg-card)',
            }}
          >
            <p className="eyebrow">Placeholder · Certificates</p>
            <p
              className="mt-2.5 max-w-2xl text-sm leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              No certificates added yet. Add completed coursework, workshops, or online certificates in{' '}
              <code
                className="font-mono-meta"
                style={{ color: 'var(--text-primary)' }}
              >
                src/data/portfolio.ts
              </code>{' '}
              (<code className="font-mono-meta">certificates</code>).
            </p>
          </div>
        )}
      </div>
    </RevealSection>
  );
}
