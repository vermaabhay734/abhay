import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Products } from './components/Products';
import { FeaturedWork } from './components/FeaturedWork';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Certification } from './components/Certification';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

type Theme = 'dark' | 'light';

const STORAGE_KEY = 'abhay-theme';

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === 'light' || stored === 'dark') return stored;
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export function App() {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    const initial = getInitialTheme();
    setTheme(initial);

    const media = window.matchMedia?.('(prefers-color-scheme: light)');
    const onSystemChange = (event: MediaQueryListEvent) => {
      if (window.localStorage.getItem(STORAGE_KEY)) return;
      setTheme(event.matches ? 'light' : 'dark');
    };
    media?.addEventListener('change', onSystemChange);
    return () => media?.removeEventListener('change', onSystemChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#080808' : '#FAF9F5');
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => {
      const next: Theme = prev === 'dark' ? 'light' : 'dark';
      window.localStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header theme={theme} onToggleTheme={handleToggleTheme} />

      <main id="main-content">
        <Hero />
        <Products />
        <FeaturedWork />
        <Experience />
        <Skills />
        <Certification />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
