import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import { engineeringNotes, type EngineeringNote } from '../lib/notes';

interface NotesProps {
  onSelectNote: (note: EngineeringNote) => void;
}

export function Notes({ onSelectNote }: NotesProps) {
  const { t, locale } = useLanguage();
  const notes = engineeringNotes[locale];

  return (
    <section id="notes" aria-label={t.sections.notes} className="scroll-mt-20 print:hidden">
      <div className="mb-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">04</span>
          <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
            {t.sections.notes}
          </h3>
        </div>
        <span className="font-mono text-[11px] tabular-nums text-zinc-400 dark:text-zinc-600">
          {String(notes.length).padStart(2, '0')}
        </span>
      </div>

      <ul className="group/list divide-y divide-zinc-200/80 dark:divide-zinc-800/80 border-y border-zinc-200/80 dark:border-zinc-800/80">
        {notes.map((note) => (
          <li
            key={note.id}
            className="lg:group-hover/list:opacity-55 lg:hover:!opacity-100 transition-opacity duration-200"
          >
            <button
              type="button"
              onClick={() => onSelectNote(note)}
              className="group w-full py-4 text-left flex flex-col gap-1.5"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h4 className="text-[15px] font-medium text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                  {note.title}
                </h4>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tabular-nums text-zinc-400 dark:text-zinc-500 shrink-0">
                  <span>{note.readTime}</span>
                  <ArrowUpRight
                    size={13}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-600 dark:group-hover:text-emerald-400"
                  />
                </span>
              </div>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {note.summary}
              </p>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
