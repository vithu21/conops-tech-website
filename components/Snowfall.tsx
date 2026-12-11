"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";

type ParticleKind = "star" | "snow" | "ornament";
type OrnamentColor = "red" | "green" | "gold";

type Particle = {
  id: number;
  kind: ParticleKind;
  ornamentColor?: OrnamentColor;
  left: string;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  drift: number;
};

const PARTICLE_COUNT = 70;
const ORNAMENT_COLORS: OrnamentColor[] = ["red", "green", "gold"];

function kindForIndex(id: number): ParticleKind {
  const slot = id % 20;
  if (slot < 8) return "star";
  if (slot < 15) return "snow";
  return "ornament";
}

function createParticles(): Particle[] {
  return Array.from({ length: PARTICLE_COUNT }, (_, id) => {
    const kind = kindForIndex(id);
    const size =
      kind === "ornament"
        ? 16 + Math.random() * 12
        : kind === "snow"
          ? 10 + Math.random() * 10
          : 12 + Math.random() * 12;
    const duration =
      kind === "ornament"
        ? 16 + Math.random() * 8
        : kind === "snow"
          ? 10 + Math.random() * 8
          : 14 + Math.random() * 8;

    return {
      id,
      kind,
      ornamentColor:
        kind === "ornament"
          ? ORNAMENT_COLORS[id % ORNAMENT_COLORS.length]
          : undefined,
      left: `${Math.random() * 100}%`,
      size,
      duration,
      delay: Math.random() * -20,
      opacity: 0.8 + Math.random() * 0.2,
      drift: -30 + Math.random() * 60,
    };
  });
}

function isDecember(): boolean {
  return new Date().getMonth() === 11;
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Site-wide mixed festive falling items for December (stars, snow, ornaments).
 * Mounted from the root layout; inactive outside December and when reduced motion is preferred.
 */
export default function Snowfall() {
  const [active, setActive] = useState(false);
  const particles = useMemo(
    () => (active ? createParticles() : []),
    [active],
  );

  useEffect(() => {
    if (!isDecember() || prefersReducedMotion()) {
      setActive(false);
      return;
    }

    setActive(true);

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = () => {
      setActive(isDecember() && !media.matches);
    };

    media.addEventListener("change", onMotionChange);
    return () => media.removeEventListener("change", onMotionChange);
  }, []);

  if (!active) return null;

  return (
    <div
      className="snowfall pointer-events-none fixed inset-0 z-[40] overflow-hidden"
      aria-hidden
    >
      {particles.map((particle) => {
        const colorClass = particle.ornamentColor
          ? ` snowfall-flake--${particle.ornamentColor}`
          : "";
        return (
          <span
            key={particle.id}
            className={`snowfall-flake snowfall-flake--${particle.kind}${colorClass}`}
            style={
              {
                left: particle.left,
                width: particle.size,
                height: particle.size,
                opacity: particle.opacity,
                animationDuration: `${particle.duration}s`,
                animationDelay: `${particle.delay}s`,
                "--snow-drift": `${particle.drift}px`,
              } as CSSProperties
            }
          />
        );
      })}
    </div>
  );
}
