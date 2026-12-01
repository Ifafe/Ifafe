import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';

interface ContactProps {
  onNotify: (message: string) => void;
}

export function Contact({ onNotify }: ContactProps) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(t.contact.email);
      setCopied(true);
      onNotify(`${t.contact.copied}: ${t.contact.email}`);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${t.contact.email}`;
    }
  };

  return (
    <section id="contact" aria-label={t.sections.contact} className="scroll-mt-20 print:hidden">
      <div className="mb-6 flex items-center gap-3">
        <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">06</span>
        <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
          {t.sections.contact}
        </h3>
      </div>

      <h4 className="text-lg font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
        {t.contact.heading}
      </h4>
      <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {t.contact.description}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${t.contact.email}`}
          className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 dark:bg-zinc-100 px-4 py-2.5 text-xs font-medium text-zinc-100 dark:text-zinc-900 hover:opacity-90 transition-opacity"
        >
          <Mail size={14} />
          <span>{t.contact.sendEmail}</span>
        </a>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 px-4 py-2.5 font-mono text-xs text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
        >
          {copied ? (
            <>
              <Check size={14} className="text-emerald-600 dark:text-emerald-400" />
              <span className="text-emerald-700 dark:text-emerald-400">{t.contact.copied}</span>
            </>
          ) : (
            <>
              <Copy size={14} />
              <span>{t.contact.email}</span>
            </>
          )}
        </button>
      </div>

      <div className="mt-6 flex items-center gap-5 text-xs text-zinc-500 dark:text-zinc-400">
        <a
          href="https://github.com/Ifafe"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
        >
          <span>GitHub</span>
          <ArrowUpRight size={12} />
        </a>
        <a
          href="https://www.linkedin.com/in/domingos-manuel-ifafe-88b9aa2b1"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
        >
          <span>LinkedIn</span>
          <ArrowUpRight size={12} />
        </a>
      </div>

      {/* Colophon Footer */}
      <footer className="mt-20 pt-8 border-t border-zinc-200/80 dark:border-zinc-800/80 text-xs text-zinc-500 dark:text-zinc-500 space-y-1">
        <p>{t.footer.note}</p>
        <p>
          © {new Date().getFullYear()} Domingos Manuel Ifafe. {t.footer.rights}
        </p>
      </footer>
    </section>
  );
}
