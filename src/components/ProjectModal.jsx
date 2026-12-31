import { useEffect } from 'react';
import { X, ExternalLink, Code2, Award, CheckCircle2, Info } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-plum/35 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-enter relative w-full max-w-2xl max-h-[88vh] overflow-y-auto custom-scroll rounded-3xl bg-cream border border-white/90 shadow-[var(--shadow-float)] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-lavender text-plum hover:bg-butter transition"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="pr-12">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="rounded-full bg-plum px-3 py-1 font-mono text-[11px] font-medium text-cream">
              Project {project.index}
            </span>
            <span className="rounded-full bg-lavender px-3 py-1 text-xs font-medium text-plum">
              {project.type}
            </span>
          </div>
          <h3
            id="project-modal-title"
            className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-plum"
          >
            {project.title}
          </h3>
          <p className="mt-1 text-sm font-medium text-plum-muted">{project.category}</p>
        </div>

        {project.achievement && (
          <div className="mt-5 flex items-start gap-3 rounded-2xl bg-butter/65 border border-plum/10 p-4">
            <Award className="h-5 w-5 shrink-0 text-plum mt-0.5" />
            <p className="text-sm font-medium text-plum leading-relaxed">
              {project.achievement}
            </p>
          </div>
        )}

        <div className="mt-5 space-y-3">
          <p className="text-sm sm:text-base leading-relaxed text-plum-soft">
            {project.summary}
          </p>
          {project.highlights && (
            <ul className="space-y-2.5 pt-2">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-plum">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-plum-soft mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-6">
          <p className="text-xs font-mono uppercase tracking-wider text-plum-muted mb-2.5">
            Technologies & Focus
          </p>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-lavender border border-plum/10 px-3 py-1 text-xs font-semibold text-plum"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 pt-5 border-t border-plum/10">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-butter inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
            >
              <span>{project.liveLabel || 'Live Website'}</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full bg-plum/5 border border-dashed border-plum/20 px-4 py-2.5 text-xs font-medium text-plum-muted">
              <Info className="h-3.5 w-3.5" />
              {project.livePlaceholder || 'Live demo unavailable'}
            </span>
          )}

          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-plum-outline inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
            >
              <Code2 className="h-4 w-4" />
              <span>Source Code</span>
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full bg-white/70 border border-dashed border-plum/20 px-4 py-2.5 text-xs font-medium text-plum-muted">
              <Code2 className="h-3.5 w-3.5" />
              {project.repoPlaceholder || 'Source code URL unavailable'}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
