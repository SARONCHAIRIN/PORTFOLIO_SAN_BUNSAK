import { useEffect, useState } from 'react';
import { About } from './components/About';
import { Certificates } from './components/Certificates';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Timeline } from './components/Timeline';
import { portfolioData } from './data/portfolio';

type ThemeMode = 'dark' | 'light';

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'dark';
    try {
      const saved = localStorage.getItem('portfolio-theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const showCertificatesSection =
    portfolioData.certificates.length > 0 || portfolioData.showMissingPlaceholders;

  return (
    <div
      className="min-h-screen transition-colors duration-200"
      style={{
        backgroundColor: 'var(--bg)',
        color: 'var(--text-primary)',
      }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        style={{ backgroundColor: 'var(--accent)' }}
      >
        Skip to main content
      </a>

      <Navbar
        name={portfolioData.personal.name}
        role={portfolioData.personal.role}
        photo={portfolioData.personal.photo}
        cvFile={portfolioData.personal.cvFile}
        cvFileName={portfolioData.personal.cvFileName}
        theme={theme}
        onToggleTheme={toggleTheme}
        showCertificatesLink={showCertificatesSection}
      />

      <main id="main-content">
        <Hero
          personal={portfolioData.personal}
          contact={portfolioData.contact}
        />

        <About
          personal={portfolioData.personal}
          about={portfolioData.about}
          showPlaceholder={portfolioData.showMissingPlaceholders}
        />

        <Skills
          skills={portfolioData.skills}
          showPlaceholder={portfolioData.showMissingPlaceholders}
        />

        <Projects
          projects={portfolioData.projects}
          showPlaceholder={portfolioData.showMissingPlaceholders}
        />

        <Timeline
          education={portfolioData.education}
          experience={portfolioData.experience}
          showPlaceholder={portfolioData.showMissingPlaceholders}
        />

        <Certificates
          certificates={portfolioData.certificates}
          showPlaceholder={portfolioData.showMissingPlaceholders}
        />

        <Contact
          contact={portfolioData.contact}
          reference={portfolioData.reference}
          location={portfolioData.personal.location}
          role={portfolioData.personal.role}
          showPlaceholder={portfolioData.showMissingPlaceholders}
        />
      </main>

      <Footer
        name={portfolioData.personal.name}
        role={portfolioData.personal.role}
        location={portfolioData.personal.location}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    </div>
  );
}

export default App;
