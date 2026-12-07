import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Copy,
  FileText,
  Github,
  Globe,
  Layers,
  Linkedin,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import { useTheme } from '../lib/ThemeContext';
import { trackEvent } from '../lib/analytics';
import type { ProjectItem } from '../lib/dictionaries';
import { engineeringNotes, type EngineeringNote } from '../lib/notes';

interface CommandPaletteProps {
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onSelectNote: (note: EngineeringNote) => void;
  onNotify: (message: string) => void;
}

interface CommandItem {
  id: string;
  group: 'navigation' | 'projects' | 'notes' | 'actions';
  label: string;
  meta?: string;
  icon: typeof ArrowRight;
  action: () => void;
}

export function CommandPalette({
  onClose,
  onSelectProject,
  onSelectNote,
  onNotify,
}: CommandPaletteProps) {
  const { t, locale, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(() => {
    const scrollTo = (id: string) => {
      onClose();
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      });
    };

    const navItems: CommandItem[] = [
      { id: 'nav-about', group: 'navigation', label: t.nav.about, icon: ArrowRight, action: () => scrollTo('about') },
      { id: 'nav-experience', group: 'navigation', label: t.nav.experience, icon: ArrowRight, action: () => scrollTo('experience') },
      { id: 'nav-projects', group: 'navigation', label: t.nav.projects, icon: ArrowRight, action: () => scrollTo('projects') },
      { id: 'nav-notes', group: 'navigation', label: t.nav.notes, icon: ArrowRight, action: () => scrollTo('notes') },
      { id: 'nav-stack', group: 'navigation', label: t.nav.stack, icon: ArrowRight, action: () => scrollTo('stack') },
      { id: 'nav-contact', group: 'navigation', label: t.nav.contact, icon: ArrowRight, action: () => scrollTo('contact') },
    ];

    const projectItems: CommandItem[] = t.projects.list.map((project) => ({
      id: `proj-${project.id}`,
      group: 'projects',
      label: project.title,
      meta: project.subtitle,
      icon: Layers,
      action: () => {
        onClose();
        onSelectProject(project);
      },
    }));

    const noteItems: CommandItem[] = engineeringNotes[locale].map((note) => ({
      id: `note-${note.id}`,
      group: 'notes',
      label: note.title,
      meta: note.readTime,
      icon: BookOpen,
      action: () => {
        onClose();
        onSelectNote(note);
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: 'act-email',
        group: 'actions',
        label: t.commandPalette.copyEmail,
        meta: t.contact.email,
        icon: Copy,
        action: () => {
          navigator.clipboard?.writeText(t.contact.email).catch(() => {});
          trackEvent('email_copy', { source: 'command_palette' });
          onNotify(`${t.contact.copied}: ${t.contact.email}`);
          onClose();
        },
      },
      {
        id: 'act-theme',
        group: 'actions',
        label: t.commandPalette.toggleTheme,
        icon: theme === 'dark' ? Sun : Moon,
        action: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: 'act-lang',
        group: 'actions',
        label: t.commandPalette.toggleLanguage,
        icon: Globe,
        action: () => {
          toggleLanguage();
          onClose();
        },
      },
      {
        id: 'act-cv',
        group: 'actions',
        label: t.commandPalette.printResume,
        icon: FileText,
        action: () => {
          trackEvent('resume_print', { source: 'command_palette' });
          onClose();
          setTimeout(() => window.print(), 150);
        },
      },
      {
        id: 'act-github',
        group: 'actions',
        label: t.commandPalette.openGithub,
        meta: 'github.com/Ifafe',
        icon: Github,
        action: () => {
          window.open('https://github.com/Ifafe', '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-linkedin',
        group: 'actions',
        label: t.commandPalette.openLinkedin,
        icon: Linkedin,
        action: () => {
          window.open(
            'https://www.linkedin.com/in/domingos-manuel-ifafe-88b9aa2b1',
            '_blank',
            'noopener,noreferrer'
          );
          onClose();
        },
      },
    ];

    return [...navItems, ...projectItems, ...noteItems, ...actionItems];
  }, [t, locale, theme, toggleTheme, toggleLanguage, onClose, onSelectProject, onSelectNote, onNotify]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.meta && item.meta.toLowerCase().includes(q))
    );
  }, [items, query]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [filtered, activeIndex, onClose]);

  const groups: Array<{ key: CommandItem['group']; label: string }> = [
    { key: 'navigation', label: t.commandPalette.navigationGroup },
    { key: 'projects', label: t.commandPalette.projectsGroup },
    { key: 'notes', label: t.commandPalette.notesGroup },
    { key: 'actions', label: t.commandPalette.actionsGroup },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.controls.openCommandPalette}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 backdrop-blur-sm px-4 pt-[14vh] print:hidden animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-xl border border-zinc-300/80 dark:border-zinc-800 bg-[#F4F3EF] dark:bg-[#111114] shadow-2xl animate-modal-in"
      >
        <div className="flex items-center gap-3 border-b border-zinc-200 dark:border-zinc-800 px-4 py-3">
          <Search size={15} className="text-zinc-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder={t.commandPalette.placeholder}
            className="w-full bg-transparent text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none"
          />
          <kbd className="hidden sm:inline-block rounded border border-zinc-200 dark:border-zinc-700 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">
            ESC
          </kbd>
        </div>

        <div className="max-h-[52vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-xs text-zinc-500">{t.commandPalette.empty}</p>
          ) : (
            groups.map(({ key, label }) => {
              const groupItems = filtered.filter((item) => item.group === key);
              if (groupItems.length === 0) return null;

              return (
                <div key={key} className="mb-2 last:mb-0">
                  <div className="px-2.5 py-1.5 text-[11px] font-medium text-zinc-400 dark:text-zinc-500">
                    {label}
                  </div>
                  {groupItems.map((item) => {
                    const globalIdx = filtered.indexOf(item);
                    const isActive = globalIdx === activeIndex;
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveIndex(globalIdx)}
                        onClick={item.action}
                        className={`flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
                          isActive
                            ? 'bg-zinc-200/80 dark:bg-zinc-800/80 text-zinc-900 dark:text-zinc-100'
                            : 'text-zinc-600 dark:text-zinc-400'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <Icon
                            size={14}
                            className={
                              isActive
                                ? 'text-[#1C1C1E] dark:text-[#F4F4F2] shrink-0'
                                : 'text-zinc-400 dark:text-zinc-500 shrink-0'
                            }
                          />
                          <span className="truncate font-medium">{item.label}</span>
                        </span>
                        {item.meta && (
                          <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500 truncate max-w-[42%]">
                            {item.meta}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        <div className="border-t border-zinc-200 dark:border-zinc-800 px-4 py-2 font-mono text-[10px] text-zinc-400 dark:text-zinc-500">
          {t.commandPalette.hint}
        </div>
      </div>
    </div>
  );
}
