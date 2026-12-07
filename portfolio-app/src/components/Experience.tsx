import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import { trackEvent } from '../lib/analytics';

export function Experience() {
  const { t } = useLanguage();

  return (
    <section
      id="experience"
      aria-label={t.sections.experience}
      className="scroll-mt-20 pt-6 border-t border-zinc-300/60 dark:border-zinc-800/80"
    >
      <div className="mb-8 flex items-baseline gap-2.5">
        <span className="font-mono text-xs text-zinc-400 dark:text-zinc-600">02</span>
        <h3 className="text-sm font-medium text-[#1C1C1E] dark:text-[#F4F4F2]">
          {t.sections.experience}
        </h3>
      </div>

      <ol className="space-y-8">
        {t.experience.items.map((item, idx) => (
          <li
            key={`${item.company}-${idx}`}
            className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4"
          >
            <div className="sm:col-span-4 pt-0.5">
              <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-500">
                {item.period}
              </span>
            </div>

            <div className="sm:col-span-8">
              <h4 className="text-[15px] font-medium text-[#1C1C1E] dark:text-[#F4F4F2]">
                {item.role}
              </h4>
              <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                {item.company} · {item.location}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {item.description}
              </p>
              <p className="mt-2.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-500">
                {item.tags.join(' · ')}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-8 print:hidden">
        <button
          type="button"
          onClick={() => {
            trackEvent('resume_print', { source: 'experience' });
            window.print();
          }}
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#1C1C1E] dark:text-[#F4F4F2] underline decoration-zinc-400/60 dark:decoration-zinc-700 underline-offset-4 hover:decoration-[#1C1C1E] dark:hover:decoration-[#F4F4F2] transition-colors"
        >
          <span>{t.experience.saveResume}</span>
          <ArrowUpRight
            size={14}
            className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </button>
      </div>
    </section>
  );
}
