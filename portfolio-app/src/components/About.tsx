import { useLanguage } from '../lib/LanguageContext';

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" aria-label={t.sections.about} className="scroll-mt-20">
      <div className="mb-6 flex items-center gap-3">
        <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">01</span>
        <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
          {t.sections.about}
        </h3>
      </div>

      <div className="space-y-4 text-[15px] leading-[1.7] text-zinc-600 dark:text-zinc-400">
        {t.about.paragraphs.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      {/* Now block */}
      <div className="mt-8 rounded-xl border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-100/50 dark:bg-zinc-900/40 p-5 print:border-zinc-300 print:bg-transparent">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span>{t.about.nowLabel}</span>
        </div>
        <ul className="mt-3 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
          {t.about.nowItems.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
              <span className="mt-2 h-1 w-1 rounded-full bg-zinc-400 dark:bg-zinc-600 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
