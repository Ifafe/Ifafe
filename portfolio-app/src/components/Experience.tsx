import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';

export function Experience() {
  const { t } = useLanguage();

  return (
    <section id="experience" aria-label={t.sections.experience} className="scroll-mt-20">
      <div className="mb-8 flex items-center gap-3">
        <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">02</span>
        <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
          {t.sections.experience}
        </h3>
      </div>

      <ol className="group/list space-y-2">
        {t.experience.items.map((item, idx) => (
          <li
            key={`${item.company}-${idx}`}
            className="group relative -mx-4 rounded-xl px-4 py-4 transition-all duration-200 hover:bg-zinc-100/80 dark:hover:bg-zinc-900/60 lg:group-hover/list:opacity-55 lg:hover:!opacity-100 border border-transparent hover:border-zinc-200/80 dark:hover:border-zinc-800/80 print:mx-0 print:px-0 print:py-2"
          >
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
              <div className="sm:col-span-4 pt-0.5">
                <span className="font-mono text-xs tabular-nums uppercase tracking-wide text-zinc-500 dark:text-zinc-500">
                  {item.period}
                </span>
              </div>

              <div className="sm:col-span-8">
                <h4 className="text-[15px] font-medium text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                  {item.role}
                </h4>
                <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                  {item.company} · {item.location}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.description}
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies and focus">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md bg-zinc-200/60 dark:bg-zinc-800/70 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:text-zinc-300"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-6 print:hidden">
        <button
          type="button"
          onClick={() => window.print()}
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
        >
          <span>{t.experience.saveResume}</span>
          <ArrowUpRight
            size={15}
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </button>
      </div>
    </section>
  );
}
