type PageAtmosphereProps = {
  /** Kept for API compatibility; both modes stay quiet on light theme */
  intensity?: "full" | "quiet";
};

/**
 * Soft light backdrop: pale vignette and a faint grid.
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
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.95),_transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(18,53,91,0.04),_transparent_45%)]" />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(15, 23, 42, 1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(15, 23, 42, 1) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />
    </div>
  );
}
