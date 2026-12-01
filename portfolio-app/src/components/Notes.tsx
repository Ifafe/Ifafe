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
    <section
      id="notes"
      aria-label={t.sections.notes}
      className="scroll-mt-20 pt-6 border-t border-zinc-300/60 dark:border-zinc-800/80 print:hidden"
    >
      <div className="mb-6 flex items-baseline justify-between gap-3">
        <div className="flex items-baseline gap-2.5">
          <span className="font-mono text-xs text-zinc-400 dark:text-zinc-600">04</span>
          <h3 className="text-sm font-medium text-[#1C1C1E] dark:text-[#F4F4F2]">
            {t.sections.notes}
          </h3>
        </div>
        <span className="font-mono text-[11px] tabular-nums text-zinc-400 dark:text-zinc-600">
          {String(notes.length).padStart(2, '0')}
        </span>
      </div>

      <ul className="divide-y divide-zinc-300/50 dark:divide-zinc-800/70">
        {notes.map((note) => (
          <li key={note.id}>
            <button
              type="button"
              onClick={() => onSelectNote(note)}
              className="group w-full py-4 text-left flex flex-col gap-1.5"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h4 className="text-[15px] font-medium text-[#1C1C1E] dark:text-[#F4F4F2] group-hover:underline underline-offset-4 decoration-zinc-400 dark:decoration-zinc-600">
                  {note.title}
                </h4>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tabular-nums text-zinc-400 dark:text-zinc-500 shrink-0">
                  <span>{note.readTime}</span>
                  <ArrowUpRight
                    size={13}
                    className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1C1C1E] dark:group-hover:text-[#F4F4F2]"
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
