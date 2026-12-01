import { useEffect, useState } from 'react';
import { Command, Moon, Sun } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import { useTheme } from '../lib/ThemeContext';

interface MobileNavProps {
  activeSection: string;
  onOpenCommandPalette: () => void;
}

export function MobileNav({ activeSection, onOpenCommandPalette }: MobileNavProps) {
  const { t, locale, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 180);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { id: 'about', label: t.nav.about },
    { id: 'experience', label: t.nav.experience },
    { id: 'projects', label: t.nav.projects },
    { id: 'notes', label: t.nav.notes },
    { id: 'stack', label: t.nav.stack },
    { id: 'contact', label: t.nav.contact },
  ];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className={`lg:hidden fixed top-0 inset-x-0 z-40 transition-all duration-200 print:hidden ${
        visible
          ? 'translate-y-0 opacity-100'
          : '-translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <div className="border-b border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/90 dark:bg-[#0a0a0c]/90 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 sm:px-8 h-12 flex items-center justify-between gap-3">
          <nav
            aria-label="Mobile section navigation"
            className="flex items-center gap-3 overflow-x-auto no-scrollbar"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`whitespace-nowrap font-mono text-[11px] transition-colors ${
                    isActive
                      ? 'text-emerald-700 dark:text-emerald-400 font-medium'
                      : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label={t.controls.openCommandPalette}
              className="p-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
            >
              <Command size={13} />
            </button>
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={t.controls.toggleLanguage}
              className="px-2 py-1 rounded-md font-mono text-[10px] border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
            >
              {locale === 'pt' ? 'EN' : 'PT'}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={t.controls.toggleTheme}
              className="p-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
            >
              {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
