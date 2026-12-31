import { GraduationCap, Calendar, Award, CheckCircle2 } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';

export default function EducationSection() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col justify-center">
      {/* Header */}
      <div className="reveal-1 text-center mb-7 sm:mb-9">
        <span className="inline-flex items-center gap-2 rounded-full bg-lavender px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-plum border border-plum/10">
          03 • Education
        </span>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-plum">
          Academic Journey
        </h2>
        <p className="mt-2 max-w-xl mx-auto text-sm text-plum-muted">
          Consistent academic excellence from foundational schooling to Computer Science &amp; Engineering.
        </p>
      </div>

      {/* Responsive Timeline */}
      <div className="relative">
        {/* Horizontal connecting track on desktop */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-[3px] rounded-full bg-gradient-to-r from-plum via-plum/45 to-butter-deep"
        />

        {/* Vertical connecting track on mobile/tablet */}
        <div
          aria-hidden="true"
          className="lg:hidden absolute top-6 bottom-6 left-5 sm:left-6 w-[2.5px] rounded-full bg-gradient-to-b from-plum via-plum/40 to-butter-deep"
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6">
          {EDUCATION.map((item, idx) => (
            <article
              key={item.id}
              className={`reveal-${Math.min(idx + 2, 4)} relative pl-12 sm:pl-14 lg:pl-0 flex flex-col`}
            >
              {/* Milestone Node */}
              <div className="absolute left-0 top-4 lg:static lg:mx-auto lg:mb-5 flex flex-col items-center">
                <div
                  className={`relative z-10 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl border transition-transform duration-300 hover:scale-105 ${
                    item.featured
                      ? 'bg-plum text-butter border-plum shadow-[var(--shadow-soft)]'
                      : 'bg-white text-plum border-plum/15 shadow-[var(--shadow-card)]'
                  }`}
                >
                  <GraduationCap className="h-5 w-5" />
                </div>
              </div>

              {/* Card */}
              <div
                className={`group flex flex-1 flex-col rounded-3xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1.5 ${
                  item.featured
                    ? 'surface-glass ring-2 ring-butter'
                    : 'surface-cream'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-lavender px-3 py-1 font-mono text-[11px] font-medium text-plum">
                    <Calendar className="h-3 w-3" />
                    {item.period}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      item.featured
                        ? 'bg-butter text-plum'
                        : 'bg-plum/6 text-plum-soft'
                    }`}
                  >
                    {item.featured ? (
                      <Award className="h-3 w-3" />
                    ) : (
                      <CheckCircle2 className="h-3 w-3" />
                    )}
                    {item.status}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-plum">
                  {item.degree}
                </h3>

                <p className="mt-1.5 text-sm font-medium text-plum-soft">
                  {item.institution}
                </p>

                <p className="mt-3 flex-1 text-xs sm:text-sm leading-relaxed text-plum-muted">
                  {item.note}
                </p>

                <div
                  className={`mt-5 flex items-center justify-between rounded-2xl px-4 py-3 ${
                    item.featured
                      ? 'bg-butter/85 border border-plum/10'
                      : 'bg-lavender/65 border border-plum/8'
                  }`}
                >
                  <span className="text-xs font-medium uppercase tracking-wider text-plum-soft">
                    {item.scoreLabel}
                  </span>
                  <span className="font-mono text-lg font-bold text-plum">
                    {item.scoreValue}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
