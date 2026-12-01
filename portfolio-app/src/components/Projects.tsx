import { ArrowUpRight, Github, Layers } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import type { ProjectItem } from '../lib/dictionaries';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function Projects({ onSelectProject }: ProjectsProps) {
  const { t } = useLanguage();

  return (
    <section id="projects" aria-label={t.sections.projects} className="scroll-mt-20">
      <div className="mb-8 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">03</span>
          <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
            {t.sections.projects}
          </h3>
        </div>
        <span className="font-mono text-[11px] tabular-nums text-zinc-400 dark:text-zinc-600 print:hidden">
          {String(t.projects.list.length).padStart(2, '0')}
        </span>
      </div>

      <ul className="group/list space-y-3">
        {t.projects.list.map((project) => {
          const primaryHref = project.link ?? project.github;

          return (
            <li
              key={project.id}
              className="group relative -mx-4 rounded-xl px-4 py-4 transition-all duration-200 hover:bg-zinc-100/80 dark:hover:bg-zinc-900/60 lg:group-hover/list:opacity-55 lg:hover:!opacity-100 border border-transparent hover:border-zinc-200/80 dark:hover:border-zinc-800/80 print:mx-0 print:px-0 print:py-2"
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                {/* Framed Thumbnail */}
                <div className="sm:col-span-4 order-2 sm:order-1 print:hidden">
                  {project.image && (
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`${project.title} — ${t.projects.caseStudy}`}
                      className="relative block w-full overflow-hidden rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-950 transition-colors group-hover:border-zinc-300 dark:group-hover:border-zinc-700"
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        width={640}
                        height={400}
                        loading="lazy"
                        decoding="async"
                        className={`aspect-[16/10] w-full object-cover ${
                          project.id === 'gruponexo' ? 'object-center' : 'object-top'
                        } transition-transform duration-300 group-hover:scale-[1.03]`}
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-md ring-1 ring-inset ring-black/5 dark:ring-white/10"
                      />
                    </button>
                  )}
                </div>

                {/* Project Info */}
                <div className="sm:col-span-8 order-1 sm:order-2 print:col-span-12">
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="text-[15px] font-medium text-zinc-900 dark:text-zinc-100">
                      {primaryHref ? (
                        <a
                          href={primaryHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-baseline gap-1 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
                        >
                          <span>{project.title}</span>
                          <span className="text-zinc-400 dark:text-zinc-600 font-normal">·</span>
                          <span className="text-xs font-normal text-zinc-500 dark:text-zinc-400">
                            {project.subtitle}
                          </span>
                          <ArrowUpRight
                            size={14}
                            className="inline-block shrink-0 translate-y-0.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-zinc-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 print:hidden"
                          />
                        </a>
                      ) : (
                        <span>
                          {project.title} · {project.subtitle}
                        </span>
                      )}
                    </h4>
                    <span className="font-mono text-[11px] tabular-nums text-zinc-400 dark:text-zinc-500 shrink-0">
                      {project.year}
                    </span>
                  </div>

                  {project.status && (
                    <span className="mt-1 inline-block font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                      {project.status}
                    </span>
                  )}

                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {project.description}
                  </p>

                  {primaryHref && (
                    <p className="hidden print:block mt-1 font-mono text-[11px] text-zinc-500">
                      {primaryHref.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                    </p>
                  )}

                  <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies used">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md bg-zinc-200/60 dark:bg-zinc-800/70 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:text-zinc-300"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  {/* Clean inline actions */}
                  <div className="mt-3.5 flex flex-wrap items-center gap-4 text-xs font-medium print:hidden">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
                    >
                      <Layers size={13} />
                      <span>{t.projects.caseStudy}</span>
                    </button>

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
                      >
                        <Github size={13} />
                        <span>{t.projects.viewCode}</span>
                      </a>
                    )}

                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300 transition-colors"
                      >
                        <span>{t.projects.viewLive}</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
