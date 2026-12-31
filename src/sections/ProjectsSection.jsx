import {
  ExternalLink,
  Code2,
  Award,
  ShieldCheck,
  Leaf,
  Landmark,
  Keyboard,
  ArrowUpRight,
  Info,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolio';

const VISUAL_CONFIG = {
  insurance: {
    icon: ShieldCheck,
    bg: 'from-[#F1E8FA] via-[#E6D6F5] to-[#FFF9F0]',
    badge: 'HTML • CSS',
    accent: 'bg-white/85 text-plum',
  },
  ecorush: {
    icon: Leaf,
    bg: 'from-[#FFF0B3]/90 via-[#F8ECC4] to-[#E6D6F5]',
    badge: 'AI Impact Summit ’26',
    accent: 'bg-plum text-butter',
  },
  banking: {
    icon: Landmark,
    bg: 'from-[#E6D6F5] via-[#F1E8FA] to-[#FFF0B3]/55',
    badge: 'C Language',
    accent: 'bg-white/85 text-plum',
  },
  typing: {
    icon: Keyboard,
    bg: 'from-[#FFF9F0] via-[#F1E8FA] to-[#FFF0B3]/65',
    badge: 'Java Applets',
    accent: 'bg-white/85 text-plum',
  },
};

export default function ProjectsSection({ onSelectProject }) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col justify-center">
      {/* Header */}
      <div className="reveal-1 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-5 sm:mb-6">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-lavender px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-plum border border-plum/10">
            05 • Projects
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-tight text-plum leading-tight">
            Selected Work
          </h2>
        </div>
        <p className="max-w-sm text-xs sm:text-sm text-plum-muted sm:text-right">
          Interactive showcase of academic, workshop, and web projects. Select any card for full details.
        </p>
      </div>

      {/* 2×2 Interactive Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {PROJECTS.map((project, idx) => {
          const visual = VISUAL_CONFIG[project.visual] || VISUAL_CONFIG.insurance;
          const Icon = visual.icon;

          return (
            <article
              key={project.id}
              className={`reveal-${Math.min((idx % 2) + 2, 4)} group flex flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-float)] ${
                project.featured
                  ? 'surface-glass ring-2 ring-butter'
                  : 'surface-cream'
              }`}
            >
              {/* Curated visual banner */}
              <div
                className={`relative flex items-center justify-between px-5 py-3.5 bg-gradient-to-r ${visual.bg} border-b border-plum/8`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 text-plum shadow-sm transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="flex flex-col">
                    <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-plum-muted">
                      {project.index} • {project.category}
                    </span>
                    <span className="text-[11px] font-semibold text-plum">
                      {project.type}
                    </span>
                  </div>
                </div>

                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold shadow-sm ${visual.accent}`}
                >
                  {project.featured && <Award className="h-3 w-3" />}
                  {visual.badge}
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg sm:text-xl font-semibold leading-snug text-plum group-hover:text-plum-soft transition-colors">
                  {project.title}
                </h3>

                <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-plum-muted line-clamp-3">
                  {project.summary}
                </p>

                {project.achievement && (
                  <div className="mt-3 flex items-start gap-2 rounded-xl bg-butter/55 px-3 py-2 border border-plum/8">
                    <Award className="h-3.5 w-3.5 shrink-0 text-plum mt-0.5" />
                    <p className="text-[11px] font-medium leading-snug text-plum">
                      Top college project • India AI Impact Summit 2026 Pre-Event Series
                    </p>
                  </div>
                )}

                {/* Tech pills */}
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-lavender/90 px-2.5 py-0.5 text-[11px] font-semibold text-plum border border-plum/8"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-auto pt-4 flex flex-wrap items-center gap-2 border-t border-plum/8">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-butter inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold"
                    >
                      <span>{project.liveLabel || 'Live Site'}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span
                      className="inline-flex items-center gap-1 rounded-full bg-plum/5 border border-dashed border-plum/20 px-3 py-1.5 text-[11px] font-medium text-plum-muted"
                      title="No live URL has been provided for this project yet"
                    >
                      <Info className="h-3 w-3" />
                      <span>{project.livePlaceholder}</span>
                    </span>
                  )}

                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-plum-outline inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      <span>Code</span>
                    </a>
                  ) : (
                    <span
                      className="inline-flex items-center gap-1 rounded-full bg-white/70 border border-dashed border-plum/18 px-3 py-1.5 text-[11px] font-medium text-plum-muted"
                      title="Repository link placeholder — update in src/data/portfolio.js when available"
                    >
                      <Code2 className="h-3 w-3" />
                      <span className="hidden sm:inline">{project.repoPlaceholder}</span>
                      <span className="sm:hidden">Repo soon</span>
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="ml-auto inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-semibold text-plum hover:bg-lavender transition"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
