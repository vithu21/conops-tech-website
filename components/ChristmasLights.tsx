"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";

const BULB_COUNT = 28;
const BULB_COLORS = ["red", "green", "gold", "blue"] as const;

type Bulb = {
  id: number;
  color: (typeof BULB_COLORS)[number];
  delay: number;
};

function isDecember(): boolean {
  return new Date().getMonth() === 11;
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function createBulbs(): Bulb[] {
  return Array.from({ length: BULB_COUNT }, (_, id) => ({
    id,
    color: BULB_COLORS[id % BULB_COLORS.length],
    delay: (id % 7) * 0.35,
  }));
}

/**
 * December-only Christmas string lights across the top of the site.
 */
export default function ChristmasLights() {
  const [active, setActive] = useState(false);
  const bulbs = useMemo(() => (active ? createBulbs() : []), [active]);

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
      className="xmas-lights pointer-events-none fixed inset-x-0 top-0 z-[46]"
      aria-hidden
    >
      <div className="xmas-lights-cable" />
      <div className="xmas-lights-row">
        {bulbs.map((bulb) => (
          <span
            key={bulb.id}
            className={`xmas-bulb xmas-bulb--${bulb.color}`}
            style={
              {
                animationDelay: `${bulb.delay}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}
