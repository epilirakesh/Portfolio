export default function ScanBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Professional static gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-bg)] via-[var(--color-bg)] to-[var(--color-card)]" />
      
      {/* Subtle grid overlay - professional and static */}
      <div className="absolute inset-0 grid-overlay opacity-30" />

      {/* Static radial glow for depth */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[70vw] h-[70vw] rounded-full bg-[var(--color-primary)]/5 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[40vw] h-[40vw] rounded-full bg-[var(--color-secondary)]/5 blur-3xl" />
    </div>
  );
}
