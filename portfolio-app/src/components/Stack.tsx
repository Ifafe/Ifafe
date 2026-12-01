import { useLanguage } from '../lib/LanguageContext';

export function Stack() {
  const { t } = useLanguage();

  return (
    <section
      id="stack"
      aria-label={t.sections.stack}
      className="scroll-mt-20 pt-6 border-t border-zinc-300/60 dark:border-zinc-800/80"
    >
      <div className="mb-6 flex items-baseline gap-2.5">
        <span className="font-mono text-xs text-zinc-400 dark:text-zinc-600">05</span>
        <h3 className="text-sm font-medium text-[#1C1C1E] dark:text-[#F4F4F2]">
          {t.sections.stack}
        </h3>
      </div>

      <p className="mb-6 text-sm text-zinc-600 dark:text-zinc-400">{t.stack.intro}</p>

      <div className="divide-y divide-zinc-300/50 dark:divide-zinc-800/70">
        {t.stack.groups.map((group) => (
          <div
            key={group.category}
            className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 py-3.5"
          >
            <div className="sm:col-span-4 text-xs text-zinc-500 dark:text-zinc-500">
              {group.category}
            </div>
            <div className="sm:col-span-8 text-sm text-[#1C1C1E] dark:text-zinc-200">
              {group.items.join(' · ')}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
