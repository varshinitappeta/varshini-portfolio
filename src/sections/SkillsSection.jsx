import { Code2, Globe, Layers, Sparkles, Wrench, Users } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolio';

const ICON_MAP = {
  Code2,
  Globe,
  Layers,
  Sparkles,
  Wrench,
  Users,
};

const TONE_CLASSES = {
  cream: 'surface-cream',
  lavender: 'surface-lilac',
  white: 'surface-glass',
  butter:
    'bg-gradient-to-br from-[#FFF9F0] via-[#FFF4C9] to-[#FFF0B3]/80 border border-plum/10 shadow-[var(--shadow-card)]',
};

export default function SkillsSection() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col justify-center">
      {/* Header */}
      <div className="reveal-1 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6 sm:mb-7">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-lavender px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-plum border border-plum/10">
            04 • Technical Skills
          </span>
          <h2 className="mt-2.5 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-plum">
            Tools, Foundations &amp; Strengths
          </h2>
        </div>
        <p className="max-w-xs text-xs sm:text-sm text-plum-muted sm:text-right">
          Grouped by discipline — focusing on core capabilities rather than arbitrary percentages.
        </p>
      </div>

      {/* 3×2 Bento Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((category, idx) => {
          const Icon = ICON_MAP[category.icon] || Code2;
          return (
            <article
              key={category.id}
              className={`reveal-${Math.min((idx % 3) + 2, 4)} group flex flex-col rounded-3xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)] ${
                TONE_CLASSES[category.tone] || 'surface-cream'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${
                      category.tone === 'butter'
                        ? 'bg-plum text-butter'
                        : 'bg-white text-plum border border-plum/10 shadow-sm'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-semibold leading-tight text-plum">
                    {category.title}
                  </h3>
                </div>
                <span
                  aria-hidden="true"
                  className="font-mono text-[11px] font-medium text-plum/40"
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>

              <p className="mt-2.5 text-xs text-plum-muted">{category.caption}</p>

              <div className="mt-4 flex flex-wrap gap-2 pt-1">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-plum border border-plum/10 shadow-[0_2px_6px_rgba(66,32,95,0.05)] transition hover:bg-butter hover:border-plum/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
