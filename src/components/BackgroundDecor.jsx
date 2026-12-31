export default function BackgroundDecor({ activeIndex = 0 }) {
  // Subtle parallax drift tied to current slide for storytelling depth
  const shift = activeIndex * -18;

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-portfolio-canvas"
      aria-hidden="true"
    >
      {/* Subtle architectural dot pattern */}
      <div className="absolute inset-0 bg-dot-grid opacity-45" />

      {/* Soft drifting gradient orbs */}
      <div
        className="absolute -top-28 -left-24 h-[28rem] w-[28rem] rounded-full transition-transform duration-700 ease-out"
        style={{
          background: 'radial-gradient(circle, rgba(230,214,245,0.78) 0%, rgba(230,214,245,0) 72%)',
          transform: `translate3d(${shift * 0.6}px, 0, 0)`,
        }}
      />
      <div
        className="absolute -bottom-32 -right-24 h-[30rem] w-[30rem] rounded-full transition-transform duration-700 ease-out"
        style={{
          background: 'radial-gradient(circle, rgba(255,240,179,0.68) 0%, rgba(255,240,179,0) 72%)',
          transform: `translate3d(${shift * 0.9}px, 0, 0)`,
        }}
      />
      <div
        className="absolute top-1/3 left-1/2 h-[22rem] w-[22rem] -translate-x-1/2 rounded-full animate-drift-gentle"
        style={{
          background: 'radial-gradient(circle, rgba(241,232,250,0.65) 0%, rgba(255,249,240,0) 74%)',
        }}
      />

      {/* Minimal geometric accents */}
      <div
        className="hidden md:block absolute top-24 right-[14%] h-4 w-4 rounded-full bg-butter border border-plum/10 shadow-sm animate-float-slow"
      />
      <div
        className="hidden md:block absolute bottom-24 left-[8%] h-6 w-6 rounded-xl rotate-12 bg-lilac/80 border border-plum/10 animate-float-reverse"
      />
      <div
        className="hidden lg:block absolute top-[58%] right-[6%] h-14 w-14 rounded-full border border-dashed border-plum/15 animate-float-slow"
      />
    </div>
  );
}
