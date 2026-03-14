export default function AnimatedGrid() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Animated dot grid */}
      <div className="absolute inset-0 grid-bg grid-mask opacity-60" />

      {/* Radial green glow center */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 40%, rgba(74, 222, 128, 0.08) 0%, transparent 70%)',
        }}
      />

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48"
        style={{
          background: 'linear-gradient(to bottom, transparent, #040406)',
        }}
      />

      {/* Horizontal scan line */}
      <div
        className="absolute left-0 right-0 h-px animate-glow-pulse"
        style={{
          top: '35%',
          background: 'linear-gradient(to right, transparent, rgba(74,222,128,0.3), transparent)',
        }}
      />
    </div>
  )
}
