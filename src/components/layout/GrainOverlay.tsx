/**
 * Fixed, full-viewport film grain + vignette. Sits above everything (but
 * ignores pointer events) to unify the palette and give the experience a
 * tactile, cinematic surface. Decorative — hidden from assistive tech.
 */
export function GrainOverlay() {
  return (
    <>
      <div
        aria-hidden="true"
        className="grain pointer-events-none fixed inset-0 z-[60] opacity-[0.05] mix-blend-multiply"
        style={{ backgroundSize: "180px 180px" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[59]"
        style={{
          background:
            "radial-gradient(125% 125% at 50% 0%, transparent 60%, rgba(21,21,27,0.14) 100%)",
        }}
      />
    </>
  );
}
