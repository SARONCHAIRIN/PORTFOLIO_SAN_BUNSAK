import { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';

interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'timeline', label: 'Timeline', href: '#timeline' },
  { id: 'certificates', label: 'Certificates', href: '#certificates' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  name: string;
  role: string;
  photo: string;
  cvFile: string;
  cvFileName: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  showCertificatesLink: boolean;
}

export function Navbar({
  name,
  photo,
  cvFile,
  cvFileName,
  theme,
  onToggleTheme,
  showCertificatesLink,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [photoError, setPhotoError] = useState(false);
  const [cvNotice, setCvNotice] = useState(false);

  const visibleLinks = showCertificatesLink
    ? NAV_LINKS
    : NAV_LINKS.filter((item) => item.id !== 'certificates');

  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    const sectionIds = visibleLinks.map((link) => link.id);
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [visibleLinks]);

  const handleResumeDownload = async () => {
    try {
      const response = await fetch(cvFile, { method: 'GET' });
      const contentType = response.headers.get('content-type') || '';
      if (!response.ok || !contentType.includes('pdf')) {
        setCvNotice(true);
        setTimeout(() => setCvNotice(false), 4500);
        return;
      }

      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = cvFileName || 'cv.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    } catch {
      setCvNotice(true);
      setTimeout(() => setCvNotice(false), 4500);
    }
  };

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-200"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'color-mix(in srgb, var(--bg) 88%, transparent)',
      }}
    >
      <div className="container-page flex h-16 items-center justify-between gap-6 sm:h-[72px]">
        {/* Left: Avatar Badge + Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] rounded-lg"
        >
          {photo.trim().length > 0 && !photoError ? (
            <img
              src={photo}
              alt={`${name} avatar`}
              onError={() => setPhotoError(true)}
              className="h-9 w-9 rounded-xl border object-cover"
              style={{ borderColor: 'var(--border-strong)' }}
            />
          ) : (
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-xl border font-display text-xs font-bold"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--accent-text)',
              }}
            >
              {initials}
            </span>
          )}
          <span
            className="font-display text-sm font-bold tracking-tight uppercase sm:text-base"
            style={{ color: 'var(--text-primary)' }}
          >
            {name}
            <span style={{ color: 'var(--accent-text)' }}>.</span>
          </span>
        </a>

        {/* Center: Enclosed Navigation Container */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 rounded-2xl border p-1.5"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--bg-card)',
          }}
        >
          {visibleLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className="rounded-xl px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                style={{
                  backgroundColor: isActive ? 'var(--accent-bg)' : 'transparent',
                  color: isActive ? 'var(--accent-text)' : 'var(--text-secondary)',
                }}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Theme Toggle + Resume CTA + Mobile Menu */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors hover:border-[var(--accent-border)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
            }}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" style={{ color: 'var(--accent-text)' }} />
            ) : (
              <Moon className="h-4 w-4" style={{ color: 'var(--text-secondary)' }} />
            )}
          </button>

          <button
            type="button"
            onClick={handleResumeDownload}
            className="btn-nav-cta hidden sm:inline-flex whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
            }}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {cvNotice && (
        <div
          role="status"
          className="border-t px-4 py-2 text-center text-xs"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--bg-elevated)',
            color: 'var(--text-secondary)',
          }}
        >
          CV file placeholder (<span className="font-mono-meta">{cvFileName}</span>): place your PDF at{' '}
          <span className="font-mono-meta" style={{ color: 'var(--text-primary)' }}>
            public/{cvFileName}
          </span>{' '}
          to enable direct downloads.
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t px-5 py-4 lg:hidden"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--bg)',
          }}
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {visibleLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium transition-colors"
                  style={{
                    backgroundColor: isActive ? 'var(--accent-bg)' : 'transparent',
                    color: isActive ? 'var(--accent-text)' : 'var(--text-secondary)',
                  }}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div
            className="mt-4 border-t pt-4"
            style={{ borderColor: 'var(--border)' }}
          >
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                handleResumeDownload();
              }}
              className="btn-nav-cta w-full min-h-[44px]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume ({cvFileName})</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
