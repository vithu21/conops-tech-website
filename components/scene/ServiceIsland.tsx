"use client";

import { Float, Html, RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import type { Group } from "three";
import type { Service } from "@/lib/services";

const ACCENTS = ["#6366f1", "#10b981", "#3b82f6"] as const;

type ServiceIslandProps = {
  service: Service;
  position: [number, number, number];
  index: number;
  clickable?: boolean;
  showLabel?: boolean;
};

export default function ServiceIsland({
  service,
  position,
  index,
  clickable = true,
  showLabel = true,
}: ServiceIslandProps) {
  const router = useRouter();
  const group = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);
  const accent = ACCENTS[index % ACCENTS.length];
  const baseY = position[1];

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime + index * 0.7;
    const lift = hovered ? 0.35 : 0;
    group.current.position.y = baseY + Math.sin(t * 0.8) * 0.12 + lift;
    const s = hovered ? 1.12 : 1;
    group.current.scale.lerp({ x: s, y: s, z: s } as never, 0.1);
  });

  const go = () => {
    if (!clickable) return;
    router.push(`/services/${service.slug}`);
  };

  return (
    <Float
      speed={1 + (index % 3) * 0.2}
      floatIntensity={0.25}
      rotationIntensity={0.1}
    >
      <group
        ref={group}
        position={position}
        onClick={(e) => {
          e.stopPropagation();
          go();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          if (!clickable) return;
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "auto";
        }}
      >
        <RoundedBox args={[1.55, 0.22, 1.55]} radius={0.08} smoothness={4}>
          <meshStandardMaterial
            color="#070b16"
            metalness={0.5}
            roughness={0.32}
            emissive={accent}
            emissiveIntensity={hovered ? 0.45 : 0.14}
            transparent
            opacity={0.92}
          />
        </RoundedBox>
        <mesh position={[0, 0.55, 0]}>
          <icosahedronGeometry args={[0.32, 0]} />
          <meshStandardMaterial
            color={accent}
            emissive={accent}
            emissiveIntensity={hovered ? 1.1 : 0.55}
            metalness={0.35}
            roughness={0.25}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <ringGeometry args={[0.7, 0.95, 32]} />
          <meshBasicMaterial
            color={accent}
            transparent
            opacity={hovered ? 0.35 : 0.12}
          />
        </mesh>
        {showLabel ? (
          <Html
            position={[0, 1.15, 0]}
            center
            distanceFactor={8}
            style={{
              pointerEvents: clickable ? "auto" : "none",
              userSelect: "none",
              whiteSpace: "nowrap",
            }}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go();
              }}
              className="rounded-lg border border-white/15 bg-[#01030b]/85 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white/90 shadow-lg backdrop-blur-md transition hover:border-accent/50 hover:text-accent"
              style={{
                opacity: hovered ? 1 : 0.72,
                transform: hovered ? "scale(1.05)" : "scale(1)",
              }}
            >
              {service.title}
            </button>
          </Html>
        ) : null}
      </group>
    </Float>
  );
}
