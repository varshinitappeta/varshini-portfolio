import { ArrowRight, Mail, MapPin, Sparkles, Terminal } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import { PROFILE } from '../data/portfolio';

export default function HomeSection({ onNavigate }) {
  return (
    <div className="mx-auto flex w-full max-w-6xl items-center">
      <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Editorial Hero Copy */}
        <div className="lg:col-span-7 text-center lg:text-left">
          <div className="reveal-1 inline-flex items-center gap-2 rounded-full bg-white/85 px-3.5 py-1.5 text-xs font-medium text-plum shadow-[var(--shadow-card)] border border-white/90">
            <span className="h-2 w-2 rounded-full bg-butter ring-1 ring-plum/20 pulse-dot" />
            <span>{PROFILE.degree} • {PROFILE.duration}</span>
          </div>

          <h1 className="reveal-2 mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.06] text-plum">
            {PROFILE.name}
          </h1>

          <div className="reveal-2 mt-3.5 flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1 text-sm sm:text-base font-medium text-plum-soft">
            <span>{PROFILE.rolePrimary}</span>
            <span className="hidden sm:inline h-1.5 w-1.5 rounded-full bg-butter-deep" aria-hidden="true" />
            <span className="rounded-full bg-butter/70 px-2.5 py-0.5 text-plum font-semibold text-xs sm:text-sm">
              {PROFILE.roleSecondary}
            </span>
          </div>

          <p className="reveal-3 mx-auto lg:mx-0 mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-plum-muted">
            {PROFILE.heroIntro}
          </p>

          {/* Primary CTAs */}
          <div className="reveal-3 mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <button
              type="button"
              onClick={() => onNavigate(4)}
              className="btn-butter inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate(7)}
              className="btn-plum-outline inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            >
              <Mail className="h-4 w-4" />
              <span>Contact Me</span>
            </button>
          </div>

          {/* Location & Social Row */}
          <div className="reveal-4 mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs sm:text-sm text-plum-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-plum" />
              <span>{PROFILE.location}</span>
            </span>
            <span className="hidden sm:inline h-3.5 w-px bg-plum/20" aria-hidden="true" />
            <div className="flex items-center gap-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-plum border border-plum/10 shadow-sm transition hover:bg-butter hover:-translate-y-0.5"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-plum border border-plum/10 shadow-sm transition hover:bg-butter hover:-translate-y-0.5"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send email"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-plum border border-plum/10 shadow-sm transition hover:bg-butter hover:-translate-y-0.5"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right: Refined Developer Visual Showcase */}
        <div className="reveal-3 lg:col-span-5 relative flex items-center justify-center pt-2 lg:pt-0">
          <div className="relative w-full max-w-[360px] sm:max-w-[400px]">
            {/* Soft layered backdrop plates */}
            <div
              className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-lilac/90 via-white/40 to-butter/75 -rotate-3 border border-white/70"
              aria-hidden="true"
            />
            <div
              className="absolute -inset-1.5 rounded-[2rem] bg-white/40 rotate-2 border border-plum/5"
              aria-hidden="true"
            />

            {/* Main Developer Card */}
            <div className="relative surface-glass rounded-[1.75rem] p-5 sm:p-6">
              {/* Window chrome */}
              <div className="flex items-center justify-between pb-4 border-b border-plum/10">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-lilac border border-plum/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-butter border border-plum/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-plum/25" />
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-plum-muted">
                  <Terminal className="h-3 w-3 text-plum" />
                  profile.js
                </span>
              </div>

              {/* Clean code snippet illustration */}
              <pre className="mt-4 overflow-x-auto font-mono text-[11.5px] sm:text-xs leading-6 text-plum">
                <code>
                  <span className="text-plum-muted">const</span>{' '}
                  <span className="font-semibold text-plum">developer</span> = {'{\n'}
                  {'  '}name:{' '}
                  <span className="rounded bg-butter/60 px-1 py-0.5 text-plum">
                    "Tappeta Varshini"
                  </span>
                  ,{`\n`}
                  {'  '}degree: <span className="text-plum-soft">"B.Tech CSE"</span>,{`\n`}
                  {'  '}cgpa: <span className="font-semibold text-plum">9.3</span>,{`\n`}
                  {'  '}interests: [{`\n`}
                  {'    '}<span className="text-plum-soft">"Software Engineering"</span>,{`\n`}
                  {'    '}<span className="text-plum-soft">"DSA &amp; Web"</span>,{`\n`}
                  {'    '}<span className="text-plum-soft">"AI Technologies"</span>{`\n`}
                  {'  '}],{`\n`}
                  {'  '}city: <span className="text-plum-soft">"Hyderabad"</span>{`\n`}
                  {'};'}
                </code>
              </pre>

              {/* Tasteful mini footer bar inside card */}
              <div className="mt-4 flex items-center justify-between rounded-2xl bg-lavender/75 px-3.5 py-2.5 border border-plum/8">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-plum" />
                  <span className="text-xs font-semibold text-plum">
                    8-Page Showcase
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(1)}
                  className="text-xs font-semibold text-plum underline decoration-butter-deep decoration-2 underline-offset-4 hover:text-plum-soft transition"
                >
                  Begin →
                </button>
              </div>
            </div>

            {/* Subtle floating badges */}
            <div className="hidden sm:flex items-center gap-2 absolute -top-4 -right-4 rounded-2xl bg-butter px-3.5 py-2 shadow-[var(--shadow-butter)] border border-plum/10 animate-float-slow">
              <span className="font-mono text-xs font-semibold text-plum">CGPA 9.3</span>
            </div>

            <div className="hidden sm:flex items-center gap-2 absolute -bottom-4 -left-4 rounded-2xl bg-white/95 px-3.5 py-2 shadow-[var(--shadow-card)] border border-plum/10 animate-float-reverse">
              <span className="h-2 w-2 rounded-full bg-plum" />
              <span className="text-[11px] font-semibold text-plum">
                AI Impact Summit ’26
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
