import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Globe,
  Linkedin,
  Mail,
  Phone,
  Send,
  UserCheck,
} from 'lucide-react';
import { RevealSection } from './RevealSection';
import { SectionHeader } from './SectionHeader';
import type { ContactLinks, ReferenceItem } from '../data/portfolio';

interface ContactProps {
  contact: ContactLinks;
  reference: ReferenceItem | null;
  location: string;
  role: string;
  showPlaceholder: boolean;
}

export function Contact({
  contact,
  reference,
  location,
  role,
  showPlaceholder,
}: ContactProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const hasEmail = contact.email.trim().length > 0;
  const hasPhone = contact.phone.trim().length > 0;
  const hasWebsite = contact.website.trim().length > 0;
  const hasGithub = contact.github.trim().length > 0;
  const hasLinkedin = contact.linkedin.trim().length > 0;
  const hasTelegram = contact.telegram.trim().length > 0;

  const hasAnyContact =
    hasEmail || hasPhone || hasWebsite || hasGithub || hasLinkedin || hasTelegram;

  if (!hasAnyContact && !showPlaceholder && !reference) {
    return null;
  }

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Ignore clipboard failure in restricted contexts
    }
  };

  const socialItems = [
    {
      id: 'github',
      label: 'GitHub',
      value: contact.github,
      placeholder: '[Add GitHub URL in src/data/portfolio.ts]',
      icon: Github,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: contact.linkedin,
      placeholder: '[Add LinkedIn URL in src/data/portfolio.ts]',
      icon: Linkedin,
    },
    {
      id: 'telegram',
      label: 'Telegram',
      value: contact.telegram,
      placeholder: '[Add Telegram link in src/data/portfolio.ts]',
      icon: Send,
    },
  ];

  const websiteDisplay = contact.website.replace(/^https?:\/\//, '');

  return (
    <RevealSection
      id="contact"
      className="section-pad"
      style={{
        backgroundColor: 'var(--bg-subtle)',
      }}
    >
      <div className="container-page">
        <SectionHeader
          eyebrow="Contact"
          title="Get in Touch"
          description={`Based in ${location}. Open to ${role} and IT field learning opportunities.`}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {/* Email */}
          {(hasEmail || showPlaceholder) && (
            <div className="card-surface flex flex-col justify-between p-6">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="inline-flex items-center gap-2.5 text-sm font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <Mail
                    className="h-4 w-4"
                    style={{ color: 'var(--accent-text)' }}
                    aria-hidden="true"
                  />
                  <span>Email</span>
                </span>

                {hasEmail && (
                  <button
                    type="button"
                    onClick={() => handleCopy(contact.email, 'email')}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors hover:bg-[var(--bg-elevated)]"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5"
                          style={{ color: 'var(--accent-text)' }}
                        />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              {hasEmail ? (
                <a
                  href={`mailto:${contact.email}`}
                  className="mt-4 inline-flex items-center justify-between gap-2 text-sm font-medium hover:underline break-all"
                  style={{ color: 'var(--accent-text)' }}
                >
                  <span>{contact.email}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <p
                  className="mt-4 font-mono-meta text-xs"
                  style={{ color: 'var(--text-muted)' }}
                >
                  [Add email in src/data/portfolio.ts]
                </p>
              )}
            </div>
          )}

          {/* Phone */}
          {hasPhone && (
            <div className="card-surface flex flex-col justify-between p-6">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="inline-flex items-center gap-2.5 text-sm font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <Phone
                    className="h-4 w-4"
                    style={{ color: 'var(--accent-text)' }}
                    aria-hidden="true"
                  />
                  <span>Phone</span>
                </span>

                <button
                  type="button"
                  onClick={() => handleCopy(contact.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors hover:bg-[var(--bg-elevated)]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5"
                        style={{ color: 'var(--accent-text)' }}
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                className="mt-4 font-mono-meta inline-flex items-center justify-between gap-2 text-sm font-medium hover:underline"
                style={{ color: 'var(--accent-text)' }}
              >
                <span>{contact.phone}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          )}

          {/* Website */}
          {hasWebsite && (
            <div className="card-surface flex flex-col justify-between p-6">
              <span
                className="inline-flex items-center gap-2.5 text-sm font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                <Globe
                  className="h-4 w-4"
                  style={{ color: 'var(--accent-text)' }}
                  aria-hidden="true"
                />
                <span>Website</span>
              </span>

              <a
                href={contact.website}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-between gap-2 text-sm font-medium hover:underline truncate"
                style={{ color: 'var(--accent-text)' }}
              >
                <span className="truncate">{websiteDisplay}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          )}

          {/* Social Links */}
          {socialItems.map((item) => {
            const hasValue = item.value.trim().length > 0;
            if (!hasValue && !showPlaceholder) {
              return null;
            }
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className="card-surface flex flex-col justify-between p-6"
              >
                <span
                  className="inline-flex items-center gap-2.5 text-sm font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <Icon
                    className="h-4 w-4"
                    style={{ color: 'var(--accent-text)' }}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </span>

                {hasValue ? (
                  <a
                    href={item.value}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center justify-between gap-2 text-sm font-medium hover:underline truncate"
                    style={{ color: 'var(--accent-text)' }}
                  >
                    <span className="truncate">{item.value}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                ) : (
                  <p
                    className="mt-4 font-mono-meta text-xs"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {item.placeholder}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Reference from CV */}
        {reference && (
          <div className="mt-10">
            <div className="card-surface p-6 sm:p-7">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3.5">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: 'var(--bg-elevated)',
                      color: 'var(--accent-text)',
                    }}
                  >
                    <UserCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="eyebrow">Reference</p>
                    <h3
                      className="mt-1 font-display text-base font-semibold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {reference.name}
                    </h3>
                    <p
                      className="mt-0.5 text-sm"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {reference.role}
                    </p>
                  </div>
                </div>

                <div
                  className="flex flex-col gap-1.5 text-sm sm:items-end"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <a
                    href={`tel:${reference.phone.replace(/\s+/g, '')}`}
                    className="font-mono-meta hover:underline"
                    style={{ color: 'var(--accent-text)' }}
                  >
                    {reference.phone}
                  </a>
                  <a
                    href={`mailto:${reference.email}`}
                    className="hover:underline"
                    style={{ color: 'var(--accent-text)' }}
                  >
                    {reference.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </RevealSection>
  );
}
