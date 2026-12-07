import { useEffect, useState } from 'react';
import { Command, Copy, Github, Linkedin, Mail, Moon, Sun } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import { useTheme } from '../lib/ThemeContext';
import { trackEvent } from '../lib/analytics';
import { HankoStamp } from './HankoStamp';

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
        {/* Location + Quiet Controls */}
        <div className="flex items-center justify-between gap-4 mb-10 print:mb-3">
          <div className="font-mono text-xs text-zinc-500 dark:text-zinc-500">
            <span>{t.meta.location}</span>
            {time && (
              <span className="hidden sm:inline tabular-nums text-zinc-400 dark:text-zinc-600 print:hidden">
                {' '}· {time}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 print:hidden">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label={t.controls.openCommandPalette}
              title="⌘K / Ctrl+K"
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md font-mono text-[11px] text-zinc-500 dark:text-zinc-400 hover:bg-black/[0.04] dark:hover:bg-white/[0.06] hover:text-[#1C1C1E] dark:hover:text-[#F4F4F2] transition-colors"
            >
              <Command size={11} />
              <span>K</span>
            </button>
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={t.controls.toggleLanguage}
              className="px-2 py-1 rounded-md font-mono text-[11px] text-zinc-500 dark:text-zinc-400 hover:bg-black/[0.04] dark:hover:bg-white/[0.06] hover:text-[#1C1C1E] dark:hover:text-[#F4F4F2] transition-colors"
            >
              {locale === 'pt' ? 'EN' : 'PT'}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={t.controls.toggleTheme}
              className="p-1.5 rounded-md text-zinc-500 dark:text-zinc-400 hover:bg-black/[0.04] dark:hover:bg-white/[0.06] hover:text-[#1C1C1E] dark:hover:text-[#F4F4F2] transition-colors"
            >
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </div>
        </div>

        {/* Official d'ifafe Brand Lockup — The Signature Focal Point */}
        <h1>
          <a
            href="#top"
            aria-label={t.meta.name}
            className="inline-flex items-center gap-3 group"
          >
            <span className="text-4xl sm:text-[42px] font-light tracking-[0.04em] leading-none text-[#1C1C1E] dark:text-[#F4F4F2]">
              d&#x2019;ifafe
            </span>
            <HankoStamp size={24} className="translate-y-0.5 shrink-0" />
          </a>
        </h1>

        <p className="mt-4 text-sm font-medium text-[#1C1C1E] dark:text-[#F4F4F2]">
          Domingos Manuel Ifafe
        </p>
        <h2 className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
          {t.meta.role}
        </h2>
        <p className="mt-4 max-w-sm print:max-w-none text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {t.meta.summary}
        </p>

        <p className="mt-4 text-xs text-zinc-500 dark:text-zinc-500 print:hidden">
          {t.meta.availability}
        </p>

        {/* Quiet Sentence-Case Section Navigation */}
        <nav aria-label="In-page navigation" className="hidden lg:block mt-12 print:hidden">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className="group flex items-center py-1.5 text-left"
                  >
                    <span
                      className={`mr-3.5 h-px transition-all duration-150 ${
                        isActive
                          ? 'w-8 bg-[#1C1C1E] dark:bg-[#F4F4F2]'
                          : 'w-4 bg-zinc-400/70 dark:bg-zinc-700 group-hover:w-6 group-hover:bg-zinc-600 dark:group-hover:bg-zinc-400'
                      }`}
                    />
                    <span
                      className={`text-sm transition-colors ${
                        isActive
                          ? 'text-[#1C1C1E] dark:text-[#F4F4F2] font-medium'
                          : 'text-zinc-500 dark:text-zinc-500 group-hover:text-[#1C1C1E] dark:group-hover:text-zinc-300'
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
      <div className="mt-8 lg:mt-0 print:mt-4 flex items-center gap-4">
        <a
          href="https://github.com/Ifafe"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="text-zinc-500 hover:text-[#1C1C1E] dark:text-zinc-400 dark:hover:text-[#F4F4F2] transition-colors print:hidden"
        >
          <Github size={17} />
        </a>
        <a
          href="https://www.linkedin.com/in/domingos-manuel-ifafe-88b9aa2b1"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="text-zinc-500 hover:text-[#1C1C1E] dark:text-zinc-400 dark:hover:text-[#F4F4F2] transition-colors print:hidden"
        >
          <Linkedin size={17} />
        </a>
        <a
          href={`mailto:${t.contact.email}`}
          aria-label="Email"
          className="text-zinc-500 hover:text-[#1C1C1E] dark:text-zinc-400 dark:hover:text-[#F4F4F2] transition-colors print:hidden"
        >
          <Mail size={17} />
        </a>
        <span className="h-3.5 w-px bg-zinc-300 dark:bg-zinc-800 print:hidden" />
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(t.contact.email).catch(() => {});
            trackEvent('email_copy', { source: 'sidebar' });
            onNotify(`${t.contact.copied}: ${t.contact.email}`);
          }}
          title={t.contact.copyEmail}
          className="group inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500 hover:text-[#1C1C1E] dark:text-zinc-400 dark:hover:text-[#F4F4F2] transition-colors truncate"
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
