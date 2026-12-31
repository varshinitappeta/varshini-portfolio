import { BookOpenCheck, Cpu, Code2, Lightbulb, Sparkles, Quote } from 'lucide-react';
import { PROFILE, ABOUT_HIGHLIGHTS, ABOUT_FOCUS_AREAS } from '../data/portfolio';

const FOCUS_ICONS = [Code2, Cpu, BookOpenCheck, Lightbulb, Sparkles, Quote];

export default function AboutSection({ onNavigate }) {
  return (
    <div className="mx-auto flex w-full max-w-6xl items-center">
      <div className="grid w-full grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
        {/* Left: Title + Factual Highlights */}
        <div className="lg:col-span-5 space-y-5">
          <div className="reveal-1">
            <span className="inline-flex items-center gap-2 rounded-full bg-lavender px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-plum border border-plum/10">
              02 • About Me
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-plum leading-[1.1]">
              Driven by curiosity &amp; strong fundamentals.
            </h2>
            <p className="mt-2.5 text-sm text-plum-muted">
              {PROFILE.college}, Hyderabad ({PROFILE.duration})
            </p>
          </div>

          <div className="reveal-2 grid grid-cols-2 gap-3">
            {ABOUT_HIGHLIGHTS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`rounded-2xl p-4 transition-transform duration-300 hover:-translate-y-1 ${
                  idx === 0
                    ? 'bg-butter/80 border border-plum/10 shadow-[var(--shadow-butter)]'
                    : 'surface-cream'
                }`}
              >
                <div className="font-display text-2xl sm:text-3xl font-semibold text-plum">
                  {stat.value}
                </div>
                <div className="mt-0.5 text-xs font-semibold text-plum">{stat.label}</div>
                <div className="mt-0.5 text-[11px] text-plum-muted">{stat.detail}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Primary Editorial Summary Card */}
        <div className="reveal-3 lg:col-span-7">
          <div className="relative surface-glass rounded-[2rem] p-6 sm:p-8 lg:p-9">
            {/* Decorative top accent */}
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-plum/10">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-plum text-butter shadow-sm">
                  <Quote className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-plum">Professional Summary</h3>
                  <p className="text-xs text-plum-muted">Computer Science Undergraduate</p>
                </div>
              </div>
              <span className="hidden sm:inline-flex rounded-full bg-butter/70 px-3 py-1 font-mono text-[11px] font-medium text-plum">
                Class of 2028
              </span>
            </div>

            <p className="mt-6 font-display text-lg sm:text-xl leading-relaxed text-plum font-normal">
              “{PROFILE.aboutSummary}”
            </p>

            {/* Focus area pills */}
            <div className="mt-7">
              <p className="font-mono text-[11px] uppercase tracking-wider text-plum-muted mb-3">
                Core Areas of Interest
              </p>
              <div className="flex flex-wrap gap-2">
                {ABOUT_FOCUS_AREAS.map((area, idx) => {
                  const Icon = FOCUS_ICONS[idx % FOCUS_ICONS.length];
                  return (
                    <span
                      key={area}
                      className="inline-flex items-center gap-1.5 rounded-full bg-lavender/85 px-3 py-1.5 text-xs font-medium text-plum border border-plum/10 transition hover:bg-butter"
                    >
                      <Icon className="h-3.5 w-3.5 text-plum-soft" />
                      <span>{area}</span>
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-plum/10">
              <span className="text-xs text-plum-muted">
                Based in <strong className="text-plum font-semibold">{PROFILE.location}</strong>
              </span>
              <button
                type="button"
                onClick={() => onNavigate(2)}
                className="text-xs font-semibold text-plum underline decoration-butter-deep decoration-2 underline-offset-4 hover:text-plum-soft transition"
              >
                View Academic Timeline →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
