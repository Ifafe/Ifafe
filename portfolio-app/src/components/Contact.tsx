import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import { trackEvent } from '../lib/analytics';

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
      trackEvent('email_copy', { source: 'contact' });
      onNotify(`${t.contact.copied}: ${t.contact.email}`);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${t.contact.email}`;
    }
  };

  return (
    <section
      id="contact"
      aria-label={t.sections.contact}
      className="scroll-mt-20 pt-6 border-t border-zinc-300/60 dark:border-zinc-800/80 print:hidden"
    >
      <div className="mb-6 flex items-baseline gap-2.5">
        <span className="font-mono text-xs text-zinc-400 dark:text-zinc-600">06</span>
        <h3 className="text-sm font-medium text-[#1C1C1E] dark:text-[#F4F4F2]">
          {t.sections.contact}
        </h3>
      </div>

      <h4 className="text-base font-medium tracking-tight text-[#1C1C1E] dark:text-[#F4F4F2]">
        {t.contact.heading}
      </h4>
      <p className="mt-2 max-w-lg text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {t.contact.description}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${t.contact.email}`}
          className="inline-flex items-center gap-2 rounded-md bg-[#1C1C1E] dark:bg-[#F4F4F2] px-4 py-2 text-xs font-medium text-[#F4F4F2] dark:text-[#0E0E10] hover:opacity-90 transition-opacity"
        >
          <Mail size={13} />
          <span>{t.contact.sendEmail}</span>
        </a>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 rounded-md border border-zinc-300/90 dark:border-zinc-800 px-3.5 py-2 font-mono text-xs text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-700 transition-colors"
        >
          {copied ? (
            <>
              <Check size={13} />
              <span>{t.contact.copied}</span>
            </>
          ) : (
            <>
              <Copy size={13} />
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
          className="inline-flex items-center gap-1 hover:text-[#1C1C1E] dark:hover:text-[#F4F4F2] transition-colors"
        >
          <span>GitHub</span>
          <ArrowUpRight size={12} />
        </a>
        <a
          href="https://www.linkedin.com/in/domingos-manuel-ifafe-88b9aa2b1"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 hover:text-[#1C1C1E] dark:hover:text-[#F4F4F2] transition-colors"
        >
          <span>LinkedIn</span>
          <ArrowUpRight size={12} />
        </a>
      </div>

      <footer className="mt-20 pt-6 border-t border-zinc-300/60 dark:border-zinc-800/80 text-xs text-zinc-500 dark:text-zinc-500 space-y-1">
        <p>{t.footer.note}</p>
        <p>
          © {new Date().getFullYear()} d&#x2019;ifafe · Domingos Manuel Ifafe. {t.footer.rights}
        </p>
      </footer>
    </section>
  );
}
