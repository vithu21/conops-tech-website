type PageAtmosphereProps = {
  /** Kept for API compatibility; both modes stay quiet and non-neon */
  intensity?: "full" | "quiet";
};

/**
 * Calm static backdrop: soft slate vignette and a faint grid. No glow blobs.
 */
export default function PageAtmosphere({
  intensity = "quiet",
}: PageAtmosphereProps) {
  void intensity;

  return (
    <div
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      aria-hidden
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(15,21,36,0.9),_transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(45,212,191,0.04),_transparent_45%)]" />
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `linear-gradient(rgba(232, 237, 245, 1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(232, 237, 245, 1) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />
    </div>
  );
}
