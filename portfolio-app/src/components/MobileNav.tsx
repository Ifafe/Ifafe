import { useEffect, useState } from 'react';
import { Command, Moon, Sun } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import { useTheme } from '../lib/ThemeContext';
import { HankoStamp } from './HankoStamp';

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
      className={`lg:hidden fixed top-0 inset-x-0 z-40 transition-all duration-150 print:hidden ${
        visible
          ? 'translate-y-0 opacity-100'
          : '-translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <div className="border-b border-zinc-300/60 dark:border-zinc-800/80 bg-[#EAE8E3]/95 dark:bg-[#0E0E10]/95 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 sm:px-8 h-12 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <a href="#top" aria-label="d'ifafe" className="shrink-0">
              <HankoStamp size={18} />
            </a>
            <nav
              aria-label="Mobile section navigation"
              className="flex items-center gap-3.5 overflow-x-auto no-scrollbar"
            >
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className={`whitespace-nowrap text-xs transition-colors ${
                      isActive
                        ? 'text-[#1C1C1E] dark:text-[#F4F4F2] font-medium'
                        : 'text-zinc-500 dark:text-zinc-500 hover:text-[#1C1C1E] dark:hover:text-zinc-200'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label={t.controls.openCommandPalette}
              className="p-1.5 rounded-md text-zinc-500 dark:text-zinc-400"
            >
              <Command size={13} />
            </button>
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={t.controls.toggleLanguage}
              className="px-2 py-1 rounded-md font-mono text-[10px] text-zinc-500 dark:text-zinc-400"
            >
              {locale === 'pt' ? 'EN' : 'PT'}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={t.controls.toggleTheme}
              className="p-1.5 rounded-md text-zinc-500 dark:text-zinc-400"
            >
              {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
