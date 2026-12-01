import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Link2, X } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import { engineeringNotes, type EngineeringNote } from '../lib/notes';

interface NoteModalProps {
  note: EngineeringNote | null;
  onClose: () => void;
  onSelectNote: (note: EngineeringNote) => void;
  onNotify: (message: string) => void;
}

export function NoteModal({ note, onClose, onSelectNote, onNotify }: NoteModalProps) {
  const { t, locale } = useLanguage();
  const notes = engineeringNotes[locale];
  const currentIndex = note ? notes.findIndex((n) => n.id === note.id) : -1;
  const prevNote =
    currentIndex >= 0 ? notes[(currentIndex - 1 + notes.length) % notes.length] : null;
  const nextNote =
    currentIndex >= 0 ? notes[(currentIndex + 1) % notes.length] : null;

  useEffect(() => {
    if (!note) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft' && prevNote) onSelectNote(prevNote);
      else if (e.key === 'ArrowRight' && nextNote) onSelectNote(nextNote);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [note, onClose, prevNote, nextNote, onSelectNote]);

  if (!note) return null;

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    onNotify(locale === 'pt' ? 'Link da nota copiado' : 'Note link copied');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="note-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 sm:p-6 print:hidden animate-fade-in"
    >
      <article
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111114] p-6 sm:p-8 shadow-2xl animate-modal-in"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              <span className="tabular-nums">{note.date}</span>
              <span>·</span>
              <span>{note.readTime}</span>
            </div>
            <h3
              id="note-modal-title"
              className="mt-2 text-xl sm:text-2xl font-semibold tracking-tight leading-snug text-zinc-900 dark:text-zinc-100"
            >
              {note.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.projects.close}
            className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-200/70 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 border-b border-zinc-200 dark:border-zinc-800 pb-5">
          {note.summary}
        </p>

        <div className="mt-6 space-y-6">
          {note.sections.map((section, idx) => (
            <div key={idx}>
              <h4 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                {section.heading}
              </h4>
              <p className="mt-2 text-sm leading-[1.75] text-zinc-700 dark:text-zinc-300">
                {section.body}
              </p>
              {section.code && (
                <pre className="mt-3 overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-[#0a0a0c] p-4 font-mono text-xs leading-relaxed text-zinc-800 dark:text-zinc-300">
                  <code>{section.code}</code>
                </pre>
              )}
            </div>
          ))}
        </div>

        <ul className="mt-6 flex flex-wrap gap-1.5">
          {note.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md bg-zinc-200/70 dark:bg-zinc-800/80 px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:text-zinc-300"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-6 pt-5 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 font-mono text-xs text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            <Link2 size={13} />
            <span>{locale === 'pt' ? 'Copiar link' : 'Copy link'}</span>
          </button>

          {prevNote && nextNote && (
            <div className="flex items-center gap-1.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              <button
                type="button"
                onClick={() => onSelectNote(prevNote)}
                title={prevNote.title}
                aria-label={prevNote.title}
                className="p-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
              >
                <ArrowLeft size={14} />
              </button>
              <span className="px-1.5 tabular-nums text-[11px]">
                {currentIndex + 1} / {notes.length}
              </span>
              <button
                type="button"
                onClick={() => onSelectNote(nextNote)}
                title={nextNote.title}
                aria-label={nextNote.title}
                className="p-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
              >
                <ArrowRight size={14} />
              </button>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
