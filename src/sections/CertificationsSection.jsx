import { BadgeCheck, Trophy, Award, Sparkles } from 'lucide-react';
import { CERTIFICATIONS, ACHIEVEMENTS } from '../data/portfolio';

export default function CertificationsSection() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col justify-center">
      {/* Header */}
      <div className="reveal-1 text-center mb-6 sm:mb-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-lavender px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-plum border border-plum/10">
          06 • Certifications &amp; Achievements
        </span>
        <h2 className="mt-2.5 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-plum">
          Credentials &amp; Milestones
        </h2>
      </div>

      {/* Distinct Two-Column Split */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7 items-start">
        {/* Left: Certifications */}
        <div className="reveal-2 lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2.5 px-1">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-plum text-butter">
              <BadgeCheck className="h-4 w-4" />
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-plum">
              Certifications
            </h3>
            <span className="ml-auto rounded-full bg-white/80 px-2.5 py-0.5 font-mono text-[11px] font-medium text-plum-muted border border-plum/10">
              {CERTIFICATIONS.length} Earned
            </span>
          </div>

          <div className="space-y-3.5">
            {CERTIFICATIONS.map((cert, idx) => (
              <article
                key={cert.id}
                className="group relative flex flex-col sm:flex-row sm:items-center gap-4 surface-cream rounded-3xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)] overflow-hidden"
              >
                {/* Certificate left spine */}
                <div
                  aria-hidden="true"
                  className={`hidden sm:block absolute left-0 top-0 bottom-0 w-1.5 ${
                    idx === 0 ? 'bg-butter-deep' : 'bg-lilac'
                  }`}
                />

                {/* Seal badge */}
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${
                    idx === 0
                      ? 'bg-butter text-plum border-plum/10'
                      : 'bg-lavender text-plum border-plum/10'
                  }`}
                >
                  <Award className="h-6 w-6" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wide text-plum-soft">
                      {cert.issuer}
                    </span>
                    <span className="rounded-full bg-lavender px-2.5 py-0.5 font-mono text-[10px] font-semibold text-plum">
                      {cert.year}
                    </span>
                  </div>
                  <h4 className="mt-1 font-display text-lg font-semibold text-plum leading-snug">
                    {cert.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-plum-muted">
                    {cert.detail}
                  </p>
                </div>

                <div className="sm:self-start shrink-0">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold ${
                      idx === 0
                        ? 'bg-butter/90 text-plum border border-plum/10'
                        : 'bg-white text-plum border border-plum/10'
                    }`}
                  >
                    {cert.badge}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Right: Achievements */}
        <div className="reveal-3 lg:col-span-5 space-y-4">
          <div className="flex items-center gap-2.5 px-1">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-butter text-plum border border-plum/10">
              <Trophy className="h-4 w-4" />
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-plum">
              Achievements
            </h3>
          </div>

          <div className="space-y-4">
            {ACHIEVEMENTS.map((item, idx) => (
              <article
                key={item.id}
                className={`group rounded-3xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)] ${
                  idx === 1
                    ? 'bg-gradient-to-br from-[#FFF9F0] via-[#FFF4C9] to-[#F1E8FA] border border-plum/12 shadow-[var(--shadow-card)]'
                    : 'surface-glass'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-plum border border-plum/10">
                    <Sparkles className="h-3 w-3 text-plum" />
                    {item.tag}
                  </span>
                  <span className="rounded-full bg-plum px-2.5 py-0.5 font-mono text-[10px] font-medium text-butter">
                    {item.highlight}
                  </span>
                </div>

                <h4 className="mt-4 font-display text-xl font-semibold text-plum leading-snug">
                  {item.title}
                </h4>

                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-plum-soft">
                  {item.description}
                </p>

                <p className="mt-4 pt-3 border-t border-plum/10 text-[11px] font-medium text-plum-muted">
                  {item.meta}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
