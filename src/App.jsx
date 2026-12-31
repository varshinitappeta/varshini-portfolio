import { useCallback, useEffect, useRef, useState } from 'react';
import { SECTIONS } from './data/portfolio';
import BackgroundDecor from './components/BackgroundDecor';
import Navbar from './components/Navbar';
import SlideNavControls from './components/SlideNavControls';
import ProjectModal from './components/ProjectModal';

import HomeSection from './sections/HomeSection';
import AboutSection from './sections/AboutSection';
import EducationSection from './sections/EducationSection';
import SkillsSection from './sections/SkillsSection';
import ProjectsSection from './sections/ProjectsSection';
import CertificationsSection from './sections/CertificationsSection';
import PublicationSection from './sections/PublicationSection';
import ContactSection from './sections/ContactSection';

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, label, [role="button"], [data-no-drag]';

function getInitialIndex() {
  if (typeof window === 'undefined') return 0;
  const hash = window.location.hash.replace('#', '').toLowerCase();
  const found = SECTIONS.findIndex((s) => s.id === hash);
  return found >= 0 ? found : 0;
}

export default function App() {
  const [activeIndex, setActiveIndex] = useState(getInitialIndex);
  const [selectedProject, setSelectedProject] = useState(null);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const trackRef = useRef(null);
  const wheelLockRef = useRef(0);
  const dragStateRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    lockedAxis: null, // 'x' | 'y' | null
    source: null, // 'mouse' | 'touch'
  });

  const maxIndex = SECTIONS.length - 1;

  const goToSlide = useCallback(
    (index) => {
      const clamped = Math.max(0, Math.min(maxIndex, index));
      setActiveIndex(clamped);
      const targetHash = `#${SECTIONS[clamped].id}`;
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, '', targetHash);
      }
    },
    [maxIndex]
  );

  const goPrev = useCallback(() => goToSlide(activeIndex - 1), [activeIndex, goToSlide]);
  const goNext = useCallback(() => goToSlide(activeIndex + 1), [activeIndex, goToSlide]);

  // Sync when user changes URL hash directly or navigates history
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      const idx = SECTIONS.findIndex((s) => s.id === hash);
      if (idx >= 0) setActiveIndex(idx);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Keyboard navigation (←, →, Home, End)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedProject) return;
      const tag = e.target?.tagName?.toLowerCase();
      if (
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        e.target?.isContentEditable
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(maxIndex);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject, goNext, goPrev, goToSlide, maxIndex]);

  // Horizontal trackpad swipe support (does not hijack vertical scroll)
  const handleWheel = (e) => {
    if (selectedProject) return;
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) * 1.2 || Math.abs(e.deltaX) < 28) return;
    const now = Date.now();
    if (now - wheelLockRef.current < 600) return;
    wheelLockRef.current = now;
    if (e.deltaX > 0) goNext();
    else goPrev();
  };

  // Mouse Drag Handlers
  const handlePointerDown = (e) => {
    if (selectedProject) return;
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    if (e.target.closest(INTERACTIVE_SELECTOR)) return;

    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastTime: performance.now(),
      lockedAxis: null,
      source: 'mouse',
    };
  };

  const handlePointerMove = (e) => {
    const state = dragStateRef.current;
    if (!state.active || state.source !== 'mouse') return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;

    if (!state.lockedAxis) {
      if (Math.hypot(dx, dy) < 8) return;
      if (Math.abs(dx) > Math.abs(dy) * 1.15) {
        state.lockedAxis = 'x';
        setIsDragging(true);
      } else {
        state.lockedAxis = 'y';
        state.active = false;
        return;
      }
    }

    if (state.lockedAxis === 'x') {
      // Soft edge resistance when pulling beyond first or last slide
      const atEdge = (activeIndex === 0 && dx > 0) || (activeIndex === maxIndex && dx < 0);
      setDragOffset(atEdge ? dx * 0.25 : dx);
      state.lastX = e.clientX;
      state.lastTime = performance.now();
    }
  };

  const finishDrag = (clientX) => {
    const state = dragStateRef.current;
    if (!state.active) return;

    const dx = clientX - state.startX;
    const dt = Math.max(16, performance.now() - state.lastTime);
    const velocity = (clientX - state.lastX) / dt;
    const width = trackRef.current?.offsetWidth || window.innerWidth;
    const threshold = Math.min(130, width * 0.16);

    if (state.lockedAxis === 'x') {
      if (dx < -threshold || velocity < -0.45) {
        goNext();
      } else if (dx > threshold || velocity > 0.45) {
        goPrev();
      }
    }

    dragStateRef.current = {
      active: false,
      pointerId: null,
      startX: 0,
      startY: 0,
      lastX: 0,
      lastTime: 0,
      lockedAxis: null,
      source: null,
    };
    setIsDragging(false);
    setDragOffset(0);
  };

  // Touch Swipe Handlers (with native vertical scroll preservation)
  const handleTouchStart = (e) => {
    if (selectedProject) return;
    if (e.touches.length !== 1) return;
    if (e.target.closest('input, textarea, select')) return;

    const touch = e.touches[0];
    dragStateRef.current = {
      active: true,
      pointerId: null,
      startX: touch.clientX,
      startY: touch.clientY,
      lastX: touch.clientX,
      lastTime: performance.now(),
      lockedAxis: null,
      source: 'touch',
    };
  };

  const handleTouchMove = (e) => {
    const state = dragStateRef.current;
    if (!state.active || state.source !== 'touch') return;
    if (e.touches.length !== 1) return;

    const touch = e.touches[0];
    const dx = touch.clientX - state.startX;
    const dy = touch.clientY - state.startY;

    if (!state.lockedAxis) {
      if (Math.hypot(dx, dy) < 10) return;
      if (Math.abs(dx) > Math.abs(dy) * 1.15) {
        state.lockedAxis = 'x';
        setIsDragging(true);
      } else {
        state.lockedAxis = 'y';
        return;
      }
    }

    if (state.lockedAxis === 'x') {
      const atEdge = (activeIndex === 0 && dx > 0) || (activeIndex === maxIndex && dx < 0);
      setDragOffset(atEdge ? dx * 0.25 : dx);
      state.lastX = touch.clientX;
      state.lastTime = performance.now();
    }
  };

  const handleTouchEnd = (e) => {
    const state = dragStateRef.current;
    if (!state.active || state.source !== 'touch') return;
    const endX = e.changedTouches[0]?.clientX ?? state.lastX;
    finishDrag(endX);
  };

  const renderSection = (id) => {
    switch (id) {
      case 'home':
        return <HomeSection onNavigate={goToSlide} />;
      case 'about':
        return <AboutSection onNavigate={goToSlide} />;
      case 'education':
        return <EducationSection />;
      case 'skills':
        return <SkillsSection />;
      case 'projects':
        return <ProjectsSection onSelectProject={setSelectedProject} />;
      case 'certifications':
        return <CertificationsSection />;
      case 'publication':
        return <PublicationSection />;
      case 'contact':
        return <ContactSection />;
      default:
        return null;
    }
  };

  return (
    <div className="relative h-dvh w-screen overflow-hidden text-plum">
      <BackgroundDecor activeIndex={activeIndex} />

      <Navbar
        sections={SECTIONS}
        activeIndex={activeIndex}
        onNavigate={goToSlide}
      />

      {/* Horizontal Storytelling Viewport */}
      <main
        ref={trackRef}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={(e) => finishDrag(e.clientX)}
        onPointerCancel={() => finishDrag(dragStateRef.current.lastX)}
        onPointerLeave={(e) => {
          if (dragStateRef.current.active && dragStateRef.current.source === 'mouse') {
            finishDrag(e.clientX);
          }
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => finishDrag(dragStateRef.current.lastX)}
        className={`relative h-full w-full overflow-hidden touch-pan-y ${
          isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'
        }`}
        aria-label="Portfolio sections horizontal showcase"
      >
        <div
          className={`flex h-full w-full will-change-transform ${
            isDragging
              ? 'transition-none'
              : 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
          }`}
          style={{
            transform: `translate3d(calc(-${activeIndex * 100}% + ${dragOffset}px), 0, 0)`,
          }}
        >
          {SECTIONS.map((section, idx) => {
            const isActive = idx === activeIndex;
            return (
              <section
                key={section.id}
                id={section.id}
                aria-label={section.title}
                aria-hidden={!isActive}
                inert={!isActive}
                className={`h-full w-full shrink-0 overflow-hidden ${
                  isActive ? 'slide-active' : ''
                }`}
              >
                {/* Safe vertical scroll fallback for compact screens/phones */}
                <div className="custom-scroll h-full w-full overflow-y-auto overflow-x-hidden overscroll-y-contain">
                  <div className="flex min-h-full w-full items-center justify-center px-4 sm:px-8 md:px-20 lg:px-24 pt-20 pb-20 sm:pt-22 sm:pb-22">
                    {renderSection(section.id)}
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </main>

      <SlideNavControls
        sections={SECTIONS}
        activeIndex={activeIndex}
        onPrev={goPrev}
        onNext={goNext}
        onNavigate={goToSlide}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
