import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { MobileNav } from './components/MobileNav';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Notes } from './components/Notes';
import { Stack } from './components/Stack';
import { Contact } from './components/Contact';
import { ProjectModal } from './components/ProjectModal';
import { NoteModal } from './components/NoteModal';
import { CommandPalette } from './components/CommandPalette';
import { useLanguage } from './lib/LanguageContext';
import type { ProjectItem } from './lib/dictionaries';
import { engineeringNotes, type EngineeringNote } from './lib/notes';

const SECTION_IDS = ['about', 'experience', 'projects', 'notes', 'stack', 'contact'] as const;

function getQueryParam(key: string): string | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get(key);
}

function App() {
  const { t, locale } = useLanguage();
  const [activeSection, setActiveSection] = useState<string>('about');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(() =>
    getQueryParam('project')
  );
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(() =>
    getQueryParam('note')
  );
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  const selectedProject = useMemo(
    () => t.projects.list.find((p) => p.id === selectedProjectId) ?? null,
    [t.projects.list, selectedProjectId]
  );

  const selectedNote = useMemo(
    () => engineeringNotes[locale].find((n) => n.id === selectedNoteId) ?? null,
    [locale, selectedNoteId]
  );

  const selectProject = useCallback((project: ProjectItem | null) => {
    const id = project?.id ?? null;
    setSelectedProjectId(id);
    if (id) setSelectedNoteId(null);
    const url = new URL(window.location.href);
    if (id) {
      url.searchParams.set('project', id);
      url.searchParams.delete('note');
    } else {
      url.searchParams.delete('project');
    }
    window.history.replaceState({}, '', url.toString());
  }, []);

  const selectNote = useCallback((note: EngineeringNote | null) => {
    const id = note?.id ?? null;
    setSelectedNoteId(id);
    if (id) setSelectedProjectId(null);
    const url = new URL(window.location.href);
    if (id) {
      url.searchParams.set('note', id);
      url.searchParams.delete('project');
    } else {
      url.searchParams.delete('note');
    }
    window.history.replaceState({}, '', url.toString());
  }, []);

  const notify = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2200);
  }, []);

  // Active section tracking
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: '-25% 0px -65% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        selectProject(null);
        selectNote(null);
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectProject, selectNote]);

  // Zero-rerender spotlight position update via CSS variables
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = spotlightRef.current;
    if (!el) return;
    el.style.setProperty('--mouse-x', `${e.clientX}px`);
    el.style.setProperty('--mouse-y', `${e.clientY}px`);
    el.style.opacity = '1';
  };

  const handleMouseLeave = () => {
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen bg-zinc-50 text-zinc-900 dark:bg-[#0a0a0c] dark:text-zinc-100"
    >
      {/* Skip to content link for keyboard accessibility */}
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-zinc-900 focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:text-zinc-100 dark:focus:bg-zinc-100 dark:focus:text-zinc-900"
      >
        {locale === 'pt' ? 'Ir para o conteúdo' : 'Skip to content'}
      </a>

      {/* Zero-rerender ultra-subtle cursor ambient light (dark desktop only) */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 hidden dark:lg:block opacity-0 transition-opacity duration-300 print:hidden"
        style={{
          background:
            'radial-gradient(520px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255, 255, 255, 0.028), transparent 80%)',
        }}
      />

      <MobileNav
        activeSection={activeSection}
        onOpenCommandPalette={() => setPaletteOpen(true)}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 lg:px-14 print:max-w-none print:px-0">
        <div className="lg:flex lg:justify-between lg:gap-16 print:block">
          <Sidebar
            activeSection={activeSection}
            onOpenCommandPalette={() => setPaletteOpen(true)}
            onNotify={notify}
          />

          <main
            id="content"
            className="pt-8 pb-20 lg:w-[56%] lg:py-20 space-y-24 lg:space-y-28 print:w-full print:py-6 print:space-y-8"
          >
            <About />
            <Experience />
            <Projects onSelectProject={selectProject} />
            <Notes onSelectNote={selectNote} />
            <Stack />
            <Contact onNotify={notify} />
          </main>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => selectProject(null)}
        onSelectProject={selectProject}
      />

      <NoteModal
        note={selectedNote}
        onClose={() => selectNote(null)}
        onSelectNote={selectNote}
        onNotify={notify}
      />

      {paletteOpen && (
        <CommandPalette
          onClose={() => setPaletteOpen(false)}
          onSelectProject={selectProject}
          onSelectNote={selectNote}
          onNotify={notify}
        />
      )}

      {/* Subtle feedback toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#141418] px-3.5 py-2 font-mono text-xs text-zinc-800 dark:text-zinc-200 shadow-lg animate-modal-in print:hidden"
        >
          <Check size={13} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default App;
