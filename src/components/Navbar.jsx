import { PROFILE } from '../data/portfolio';

export default function Navbar({ sections, activeIndex, onNavigate }) {
  const progress = ((activeIndex + 1) / sections.length) * 100;
  const activeSection = sections[activeIndex];

  return (
    <header className="fixed top-0 left-0 right-0 z-40">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Monogram / Brand */}
        <button
          type="button"
          onClick={() => onNavigate(0)}
          className="group flex items-center gap-2.5 rounded-full bg-white/80 py-1.5 pl-1.5 pr-3.5 shadow-[var(--shadow-card)] backdrop-blur-md border border-white/90 transition hover:bg-white"
          aria-label="Go to Home section"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-plum font-display text-xs font-semibold tracking-tight text-lavender transition-transform duration-300 group-hover:scale-105">
            {PROFILE.initials}
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-butter ring-2 ring-white" />
          </span>
          <span className="hidden sm:inline text-sm font-semibold tracking-tight text-plum">
            {PROFILE.name}
          </span>
          <span className="sm:hidden text-xs font-semibold tracking-tight text-plum">
            {activeSection.title}
          </span>
        </button>

        {/* Desktop clickable section pills */}
        <nav
          aria-label="Portfolio sections"
          className="hidden lg:flex items-center gap-1 rounded-full bg-white/75 p-1.5 shadow-[var(--shadow-card)] backdrop-blur-md border border-white/90"
        >
          {sections.map((section, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => onNavigate(idx)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-250 ${
                  isActive
                    ? 'bg-plum text-cream shadow-sm'
                    : 'text-plum-soft hover:bg-lavender/90 hover:text-plum'
                }`}
              >
                {section.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-butter align-middle"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Current slide indicator */}
        <div className="flex items-center gap-2">
          <div className="hidden md:flex lg:hidden items-center gap-1.5 rounded-full bg-white/75 px-3 py-1.5 text-xs font-medium text-plum shadow-[var(--shadow-card)] backdrop-blur-md border border-white/90">
            <span className="h-2 w-2 rounded-full bg-butter ring-1 ring-plum/20" />
            <span>{activeSection.title}</span>
          </div>
          <div
            className="flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1.5 font-mono text-xs font-medium text-plum shadow-[var(--shadow-card)] backdrop-blur-md border border-white/90"
            aria-live="polite"
            aria-label={`Page ${activeIndex + 1} of ${sections.length}: ${activeSection.title}`}
          >
            <span className="text-plum font-semibold">
              {String(activeIndex + 1).padStart(2, '0')}
            </span>
            <span className="text-plum/35">/</span>
            <span className="text-plum-muted">
              {String(sections.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>

      {/* Slim top storytelling progress rail */}
      <div className="h-[2px] w-full bg-plum/8" aria-hidden="true">
        <div
          className="h-full transition-all duration-500 ease-out"
          style={{
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #42205F 0%, #7F56A6 60%, #F5DF86 100%)',
          }}
        />
      </div>
    </header>
  );
}
