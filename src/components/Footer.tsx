import { Moon, Sun } from 'lucide-react';

interface FooterProps {
  name: string;
  role: string;
  location: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function Footer({
  name,
  role,
  location,
  theme,
  onToggleTheme,
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="border-t py-12"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--bg)',
      }}
    >
      <div className="container-page flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <p
            className="font-display text-base font-semibold"
            style={{ color: 'var(--text-primary)' }}
          >
            {name}
          </p>
          <p className="mt-0.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
            {role} · {location} · &copy; {currentYear}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium">
          <a
            href="#about"
            className="transition-colors hover:text-[var(--text-primary)]"
            style={{ color: 'var(--text-secondary)' }}
          >
            About
          </a>
          <a
            href="#skills"
            className="transition-colors hover:text-[var(--text-primary)]"
            style={{ color: 'var(--text-secondary)' }}
          >
            Skills
          </a>
          <a
            href="#projects"
            className="transition-colors hover:text-[var(--text-primary)]"
            style={{ color: 'var(--text-secondary)' }}
          >
            Projects
          </a>
          <a
            href="#timeline"
            className="transition-colors hover:text-[var(--text-primary)]"
            style={{ color: 'var(--text-secondary)' }}
          >
            Timeline
          </a>
          <a
            href="#contact"
            className="transition-colors hover:text-[var(--text-primary)]"
            style={{ color: 'var(--text-secondary)' }}
          >
            Contact
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors hover:border-[var(--accent-border)]"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-primary)',
            }}
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Dark</span>
              </>
            )}
          </button>
        </div>
      </div>
    </footer>
  );
}
