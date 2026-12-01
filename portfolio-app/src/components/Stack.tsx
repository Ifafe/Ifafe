import { useLanguage } from '../lib/LanguageContext';

export function Stack() {
  const { t } = useLanguage();

  return (
    <section id="stack" aria-label={t.sections.stack} className="scroll-mt-20">
      <div className="mb-6 flex items-center gap-3">
        <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">05</span>
        <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
          {t.sections.stack}
        </h3>
      </div>

      <p className="mb-6 text-sm text-zinc-600 dark:text-zinc-400">{t.stack.intro}</p>

      <div className="divide-y divide-zinc-200 dark:divide-zinc-800/80 border-y border-zinc-200 dark:border-zinc-800/80">
        {t.stack.groups.map((group) => (
          <div
            key={group.category}
            className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 py-3.5"
          >
            <div className="sm:col-span-4 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              {group.category}
            </div>
            <div className="sm:col-span-8 flex flex-wrap gap-x-3 gap-y-1 text-sm text-zinc-800 dark:text-zinc-200">
              {group.items.map((item, idx) => (
                <span key={item} className="inline-flex items-center">
                  {item}
                  {idx < group.items.length - 1 && (
                    <span className="ml-3 text-zinc-300 dark:text-zinc-700">/</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
