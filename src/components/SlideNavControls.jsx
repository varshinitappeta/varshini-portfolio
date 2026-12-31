import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function SlideNavControls({
  sections,
  activeIndex,
  onPrev,
  onNext,
  onNavigate,
}) {
  const isFirst = activeIndex === 0;
  const isLast = activeIndex === sections.length - 1;
  const prevTitle = !isFirst ? sections[activeIndex - 1].title : '';
  const nextTitle = !isLast ? sections[activeIndex + 1].title : '';

  return (
    <>
      {/* Desktop Left / Right floating arrows */}
      <button
        type="button"
        onClick={onPrev}
        disabled={isFirst}
        aria-label={isFirst ? 'At first section' : `Previous section: ${prevTitle}`}
        title={isFirst ? undefined : `Previous: ${prevTitle} (←)`}
        className={`hidden md:flex fixed left-4 lg:left-6 top-1/2 -translate-y-1/2 z-30 h-12 w-12 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-250 ${
          isFirst
            ? 'opacity-30 cursor-not-allowed bg-white/50 border-plum/10 text-plum/40'
            : 'bg-white/85 border-plum/15 text-plum shadow-[var(--shadow-card)] hover:bg-butter hover:border-plum/25 hover:scale-105'
        }`}
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={onNext}
        disabled={isLast}
        aria-label={isLast ? 'At last section' : `Next section: ${nextTitle}`}
        title={isLast ? undefined : `Next: ${nextTitle} (→)`}
        className={`hidden md:flex fixed right-4 lg:right-6 top-1/2 -translate-y-1/2 z-30 h-12 w-12 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-250 ${
          isLast
            ? 'opacity-30 cursor-not-allowed bg-white/50 border-plum/10 text-plum/40'
            : 'bg-white/85 border-plum/15 text-plum shadow-[var(--shadow-card)] hover:bg-butter hover:border-plum/25 hover:scale-105'
        }`}
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Bottom storytelling indicator dock (responsive across all devices) */}
      <div className="fixed bottom-3 sm:bottom-4 left-0 right-0 z-30 flex justify-center px-3 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-2 sm:gap-3 rounded-full bg-white/82 px-2.5 sm:px-4 py-2 shadow-[var(--shadow-soft)] backdrop-blur-md border border-white/90">
          {/* Mobile Prev Button */}
          <button
            type="button"
            onClick={onPrev}
            disabled={isFirst}
            aria-label={isFirst ? 'At first section' : `Previous: ${prevTitle}`}
            className={`md:hidden flex h-9 w-9 items-center justify-center rounded-full border transition ${
              isFirst
                ? 'opacity-35 cursor-not-allowed border-plum/10 text-plum/40'
                : 'border-plum/15 bg-lavender/70 text-plum active:bg-butter'
            }`}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          {/* Dot / pill indicators */}
          <div className="flex items-center gap-1.5 sm:gap-2" role="tablist" aria-label="Slide navigation indicators">
            {sections.map((section, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={section.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to ${section.title} (${idx + 1} of ${sections.length})`}
                  title={section.title}
                  onClick={() => onNavigate(idx)}
                  className={`group relative flex h-6 items-center justify-center rounded-full transition-all duration-300 ${
                    isActive ? 'px-0.5' : 'px-0.5'
                  }`}
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      isActive
                        ? 'h-2.5 w-7 bg-plum shadow-sm'
                        : 'h-2 w-2 bg-plum/25 group-hover:bg-plum/55 group-hover:scale-125'
                    }`}
                  />
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute right-1.5 h-1.5 w-1.5 rounded-full bg-butter"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Mobile Next Button */}
          <button
            type="button"
            onClick={onNext}
            disabled={isLast}
            aria-label={isLast ? 'At last section' : `Next: ${nextTitle}`}
            className={`md:hidden flex h-9 w-9 items-center justify-center rounded-full border transition ${
              isLast
                ? 'opacity-35 cursor-not-allowed border-plum/10 text-plum/40'
                : 'border-plum/15 bg-butter text-plum active:brightness-95'
            }`}
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          {/* Subtle hint on desktop */}
          <div className="hidden lg:flex items-center gap-1.5 border-l border-plum/12 pl-3 font-mono text-[11px] text-plum-muted">
            <kbd className="rounded bg-lavender px-1.5 py-0.5 text-[10px] font-medium text-plum border border-plum/10">
              ←
            </kbd>
            <kbd className="rounded bg-lavender px-1.5 py-0.5 text-[10px] font-medium text-plum border border-plum/10">
              →
            </kbd>
            <span>or drag</span>
          </div>
        </div>
      </div>
    </>
  );
}
