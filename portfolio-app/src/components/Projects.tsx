import { ArrowUpRight, Github, Layers } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import type { ProjectItem } from '../lib/dictionaries';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function Projects({ onSelectProject }: ProjectsProps) {
  const { t } = useLanguage();

  return (
    <section
      id="projects"
      aria-label={t.sections.projects}
      className="scroll-mt-20 pt-6 border-t border-zinc-300/60 dark:border-zinc-800/80"
    >
      <div className="mb-8 flex items-baseline justify-between gap-3">
        <div className="flex items-baseline gap-2.5">
          <span className="font-mono text-xs text-zinc-400 dark:text-zinc-600">03</span>
          <h3 className="text-sm font-medium text-[#1C1C1E] dark:text-[#F4F4F2]">
            {t.sections.projects}
          </h3>
        </div>
        <span className="font-mono text-[11px] tabular-nums text-zinc-400 dark:text-zinc-600 print:hidden">
          {String(t.projects.list.length).padStart(2, '0')}
        </span>
      </div>

      <ul className="space-y-9">
        {t.projects.list.map((project) => {
          const primaryHref = project.link ?? project.github;

          return (
            <li
              key={project.id}
              className="group grid grid-cols-1 sm:grid-cols-12 gap-4 items-start"
            >
              {/* Framed Project Visual */}
              <div className="sm:col-span-4 order-2 sm:order-1 print:hidden">
                {project.image && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`${project.title} — ${t.projects.caseStudy}`}
                    className="relative block w-full overflow-hidden rounded-md bg-zinc-950 transition-opacity hover:opacity-95"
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
                      } transition-transform duration-300 group-hover:scale-[1.02]`}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-md ring-1 ring-inset ring-black/10 dark:ring-white/10"
                    />
                  </button>
                )}
              </div>

              {/* Project Copy */}
              <div className="sm:col-span-8 order-1 sm:order-2 print:col-span-12">
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="text-[15px] font-medium text-[#1C1C1E] dark:text-[#F4F4F2]">
                    {primaryHref ? (
                      <a
                        href={primaryHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-baseline gap-1 hover:underline underline-offset-4 decoration-zinc-400 dark:decoration-zinc-600"
                      >
                        <span>{project.title}</span>
                        <span className="text-zinc-400 dark:text-zinc-600 font-normal">·</span>
                        <span className="text-xs font-normal text-zinc-500 dark:text-zinc-400">
                          {project.subtitle}
                        </span>
                        <ArrowUpRight
                          size={13}
                          className="inline-block shrink-0 translate-y-0.5 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1C1C1E] dark:group-hover:text-[#F4F4F2] print:hidden"
                        />
                      </a>
                    ) : (
                      <span>
                        {project.title} · {project.subtitle}
                      </span>
                    )}
                  </h4>
                  <span className="font-mono text-[11px] tabular-nums text-zinc-400 dark:text-zinc-600 shrink-0">
                    {project.year}
                  </span>
                </div>

                {project.status && (
                  <span className="mt-1 inline-block text-xs text-zinc-500 dark:text-zinc-400 italic">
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

                <p className="mt-2.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-500">
                  {project.tags.join(' · ')}
                </p>

                {/* Quiet Inline Actions */}
                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs print:hidden">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 text-zinc-600 hover:text-[#1C1C1E] dark:text-zinc-400 dark:hover:text-[#F4F4F2] transition-colors"
                  >
                    <Layers size={12} />
                    <span>{t.projects.caseStudy}</span>
                  </button>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-zinc-600 hover:text-[#1C1C1E] dark:text-zinc-400 dark:hover:text-[#F4F4F2] transition-colors"
                    >
                      <Github size={12} />
                      <span>{t.projects.viewCode}</span>
                    </a>
                  )}

                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#1C1C1E] dark:text-[#F4F4F2] hover:opacity-75 transition-opacity"
                    >
                      <span>{t.projects.viewLive}</span>
                      <ArrowUpRight size={12} />
                    </a>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
