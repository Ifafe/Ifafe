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
import { trackEvent } from './lib/analytics';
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
    if (id) {
      setSelectedNoteId(null);
      trackEvent('project_open', { project: id });
    }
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
    if (id) {
      setSelectedProjectId(null);
      trackEvent('note_open', { note: id });
    }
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

  return (
    <div
      id="top"
      className="min-h-screen bg-[#EAE8E3] text-[#1C1C1E] dark:bg-[#0E0E10] dark:text-[#F4F4F2]"
    >
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[#1C1C1E] focus:px-3 focus:py-2 focus:text-xs focus:text-[#F4F4F2] dark:focus:bg-[#F4F4F2] dark:focus:text-[#0E0E10]"
      >
        {locale === 'pt' ? 'Ir para o conteúdo' : 'Skip to content'}
      </a>

      <MobileNav
        activeSection={activeSection}
        onOpenCommandPalette={() => setPaletteOpen(true)}
      />

      <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-14 print:max-w-none print:px-0">
        <div className="lg:flex lg:justify-between lg:gap-16 print:block">
          <Sidebar
            activeSection={activeSection}
            onOpenCommandPalette={() => setPaletteOpen(true)}
            onNotify={notify}
          />

          <main
            id="content"
            className="pt-8 pb-24 lg:w-[56%] lg:py-20 space-y-20 lg:space-y-24 print:w-full print:py-6 print:space-y-8"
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

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-lg border border-zinc-300/80 dark:border-zinc-800 bg-[#F4F3EF] dark:bg-[#161619] px-3.5 py-2 text-xs text-[#1C1C1E] dark:text-[#F4F4F2] shadow-md animate-modal-in print:hidden"
        >
          <Check size={13} className="shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default App;
