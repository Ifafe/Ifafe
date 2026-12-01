import { useEffect, useState } from 'react';
import { Command, Copy, Github, Linkedin, Mail, MapPin, Moon, Sun } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import { useTheme } from '../lib/ThemeContext';

function getLisbonTime() {
  try {
    return new Intl.DateTimeFormat('pt-PT', {
      timeZone: 'Europe/Lisbon',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '';
  }
}

interface SidebarProps {
  activeSection: string;
  onOpenCommandPalette: () => void;
  onNotify: (message: string) => void;
}

export function Sidebar({ activeSection, onOpenCommandPalette, onNotify }: SidebarProps) {
  const { t, locale, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [time, setTime] = useState(getLisbonTime);

  useEffect(() => {
    const interval = setInterval(() => setTime(getLisbonTime()), 30_000);
    return () => clearInterval(interval);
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
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[44%] lg:flex-col lg:justify-between pt-14 pb-8 lg:py-20 print:static print:w-full print:py-0 print:pb-6 print:border-b print:border-zinc-300">
      <div>
        {/* Location + Controls */}
        <div className="flex items-center justify-between gap-4 mb-8 lg:mb-10 print:mb-3">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
            <MapPin size={13} className="text-emerald-600 dark:text-emerald-400 shrink-0 print:hidden" />
            <span>{t.meta.location}</span>
            {time && (
              <span className="hidden sm:inline tabular-nums text-zinc-400 dark:text-zinc-500 print:hidden">
                · {time}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 print:hidden">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label={t.controls.openCommandPalette}
              title="⌘K / Ctrl+K"
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md font-mono text-[11px] font-medium border border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
            >
              <Command size={11} />
              <span>K</span>
            </button>
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={t.controls.toggleLanguage}
              className="px-2.5 py-1 rounded-md font-mono text-[11px] font-medium border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
            >
              {locale === 'pt' ? 'EN' : 'PT'}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={t.controls.toggleTheme}
              className="p-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
            >
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </div>
        </div>

        {/* Identity */}
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-zinc-900 dark:text-zinc-100">
          <a href="#top" className="hover:opacity-90 transition-opacity">
            {t.meta.name}
          </a>
        </h1>
        <h2 className="mt-2.5 text-base sm:text-lg font-medium tracking-tight text-zinc-700 dark:text-zinc-300">
          {t.meta.role}
        </h2>
        <p className="mt-4 max-w-sm print:max-w-none text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {t.meta.summary}
        </p>

        {/* Subtle status line */}
        <div className="mt-5 inline-flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 print:hidden">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
          <span>{t.meta.availability}</span>
        </div>

        {/* Desktop Vertical Section Navigation */}
        <nav aria-label="In-page navigation" className="hidden lg:block mt-14 print:hidden">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className="group flex items-center py-2 text-left"
                  >
                    <span
                      className={`mr-4 h-px transition-all duration-200 ${
                        isActive
                          ? 'w-12 bg-zinc-900 dark:bg-zinc-100'
                          : 'w-6 bg-zinc-300 dark:bg-zinc-700 group-hover:w-10 group-hover:bg-zinc-600 dark:group-hover:bg-zinc-300'
                      }`}
                    />
                    <span
                      className={`font-mono text-xs uppercase tracking-[0.12em] transition-colors ${
                        isActive
                          ? 'text-zinc-900 dark:text-zinc-100 font-medium'
                          : 'text-zinc-500 dark:text-zinc-500 group-hover:text-zinc-800 dark:group-hover:text-zinc-200'
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Social Links */}
      <div className="mt-8 lg:mt-0 print:mt-4 flex items-center gap-5">
        <a
          href="https://github.com/Ifafe"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors print:hidden"
        >
          <Github size={19} />
        </a>
        <a
          href="https://www.linkedin.com/in/domingos-manuel-ifafe-88b9aa2b1"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors print:hidden"
        >
          <Linkedin size={19} />
        </a>
        <a
          href={`mailto:${t.contact.email}`}
          aria-label="Email"
          className="text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors print:hidden"
        >
          <Mail size={19} />
        </a>
        <span className="h-3.5 w-px bg-zinc-200 dark:bg-zinc-800 print:hidden" />
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(t.contact.email).catch(() => {});
            onNotify(`${t.contact.copied}: ${t.contact.email}`);
          }}
          title={t.contact.copyEmail}
          className="group inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors truncate"
        >
          <span className="truncate">{t.contact.email}</span>
          <Copy
            size={12}
            className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0 print:hidden"
          />
        </button>
        <span className="hidden print:inline font-mono text-xs text-zinc-500">
          · github.com/Ifafe
        </span>
      </div>
    </header>
  );
}
