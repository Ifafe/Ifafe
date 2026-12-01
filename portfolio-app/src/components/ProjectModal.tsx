import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, X } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import type { ProjectItem } from '../lib/dictionaries';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectModal({ project, onClose, onSelectProject }: ProjectModalProps) {
  const { t } = useLanguage();
  const projects = t.projects.list;
  const currentIndex = project ? projects.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIndex >= 0 ? projects[(currentIndex - 1 + projects.length) % projects.length] : null;
  const nextProject =
    currentIndex >= 0 ? projects[(currentIndex + 1) % projects.length] : null;

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft' && prevProject) onSelectProject(prevProject);
      else if (e.key === 'ArrowRight' && nextProject) onSelectProject(nextProject);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, prevProject, nextProject, onSelectProject]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4 sm:p-6 print:hidden animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-xl border border-zinc-300/80 dark:border-zinc-800 bg-[#F4F3EF] dark:bg-[#121215] p-6 sm:p-8 shadow-2xl animate-modal-in"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              <span className="tabular-nums">{project.year}</span>
              <span>·</span>
              <span>{project.subtitle}</span>
              {project.status && (
                <>
                  <span>·</span>
                  <span>{project.status}</span>
                </>
              )}
            </div>
            <h3
              id="project-modal-title"
              className="mt-1.5 text-xl sm:text-2xl font-semibold tracking-tight text-[#1C1C1E] dark:text-[#F4F4F2]"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.projects.close}
            className="rounded-md p-1.5 text-zinc-500 hover:text-[#1C1C1E] dark:text-zinc-400 dark:hover:text-[#F4F4F2] transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {project.image && (
          <div className="relative mt-6 overflow-hidden rounded-md bg-zinc-950">
            <img
              src={project.image}
              alt={project.title}
              width={1200}
              height={750}
              className={`w-full h-52 sm:h-64 object-cover ${
                project.id === 'gruponexo' ? 'object-center' : 'object-top'
              }`}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-md ring-1 ring-inset ring-black/10 dark:ring-white/10"
            />
          </div>
        )}

        <div className="mt-6 space-y-5">
          <div>
            <h4 className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              {t.projects.problemLabel}
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              {project.problem}
            </p>
          </div>

          <div className="pt-4 border-t border-zinc-300/60 dark:border-zinc-800/80">
            <h4 className="text-xs font-medium text-[#1C1C1E] dark:text-[#F4F4F2]">
              {t.projects.decisionsLabel}
            </h4>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              {project.decisions.map((decision, idx) => (
                <li key={idx} className="flex items-baseline gap-2.5">
                  <span className="text-zinc-400 dark:text-zinc-600 select-none">—</span>
                  <span>{decision}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-zinc-300/60 dark:border-zinc-800/80">
            <h4 className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              {t.projects.outcomeLabel}
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              {project.outcome}
            </p>
          </div>

          <p className="pt-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-500">
            {project.tags.join(' · ')}
          </p>
        </div>

        <div className="mt-6 pt-5 border-t border-zinc-300/60 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#1C1C1E] dark:bg-[#F4F4F2] px-3.5 py-2 text-xs font-medium text-[#F4F4F2] dark:text-[#0E0E10] hover:opacity-90 transition-opacity"
              >
                <span>{t.projects.viewLive}</span>
                <ArrowUpRight size={13} />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-zinc-300 dark:border-zinc-700 px-3.5 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors"
              >
                <Github size={13} />
                <span>{t.projects.viewCode}</span>
              </a>
            )}
          </div>

          {prevProject && nextProject && (
            <div className="flex items-center gap-1.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                title={prevProject.title}
                aria-label={prevProject.title}
                className="p-1.5 rounded-md border border-zinc-300/80 dark:border-zinc-800 hover:text-[#1C1C1E] dark:hover:text-[#F4F4F2] transition-colors"
              >
                <ArrowLeft size={14} />
              </button>
              <span className="px-1.5 tabular-nums text-[11px]">
                {currentIndex + 1} / {projects.length}
              </span>
              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                title={nextProject.title}
                aria-label={nextProject.title}
                className="p-1.5 rounded-md border border-zinc-300/80 dark:border-zinc-800 hover:text-[#1C1C1E] dark:hover:text-[#F4F4F2] transition-colors"
              >
                <ArrowRight size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
