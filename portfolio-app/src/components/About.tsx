import { useLanguage } from '../lib/LanguageContext';

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" aria-label={t.sections.about} className="scroll-mt-20">
      <div className="mb-6 flex items-baseline gap-2.5">
        <span className="font-mono text-xs text-zinc-400 dark:text-zinc-600">01</span>
        <h3 className="text-sm font-medium text-[#1C1C1E] dark:text-[#F4F4F2]">
          {t.sections.about}
        </h3>
      </div>

      <div className="space-y-4 text-[15px] leading-[1.75] text-zinc-700 dark:text-zinc-400">
        {t.about.paragraphs.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      {/* Quiet editorial Now block — no card box */}
      <div className="mt-8 pt-6 border-t border-zinc-300/60 dark:border-zinc-800/80">
        <h4 className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
          {t.about.nowLabel}
        </h4>
        <ul className="mt-3 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
          {t.about.nowItems.map((item, idx) => (
            <li key={idx} className="flex items-baseline gap-2.5 leading-relaxed">
              <span className="text-zinc-400 dark:text-zinc-600 select-none">—</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
