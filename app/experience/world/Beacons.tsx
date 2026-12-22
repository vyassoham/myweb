"use client";

import React, { useRef, useState } from "react";
import { Html, useCursor } from "@react-three/drei";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import type { StationId } from "@/lib/content";
import { STATIONS } from "@/lib/content";
import { WORLD_COLORS } from "./config";

const RADIUS = 6.3;

const BEACON_ANGLES: Record<StationId, number> = {
  home: 0,
  about: -Math.PI / 3,
  projects: Math.PI / 3,
  skills: (-2 * Math.PI) / 3,
  timeline: (2 * Math.PI) / 3,
  contact: Math.PI,
};

const STATION_COLORS: Record<StationId, string> = {
  home: "#b39cff",
  about: WORLD_COLORS.cyan,
  projects: WORLD_COLORS.electric,
  skills: "#8b5cf6",
  timeline: "#34d399",
  contact: "#fb7185",
};

type BeaconProps = {
  id: StationId;
  label: string;
  index: string;
  angle: number;
  active: boolean;
  explore: boolean;
  onTravel: (id: StationId) => void;
  reducedMotion: boolean;
};

function Beacon({
  id,
  label,
  index,
  angle,
  active,
  explore,
  onTravel,
  reducedMotion,
}: BeaconProps) {
  const gem = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  useCursor(hovered && explore);

  const x = Math.sin(angle) * RADIUS;
  const z = Math.cos(angle) * RADIUS;
  const color = STATION_COLORS[id];

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (gem.current) {
      gem.current.rotation.y += delta * (active ? 0.65 : 0.25);
      gem.current.position.y = 3.35 + (reducedMotion ? 0 : Math.sin(t * 1.1 + angle) * 0.08);
    }
    if (ring.current && !reducedMotion) {
      const scale = 1 + Math.sin(t * 1.4 + angle) * (active ? 0.08 : 0.03);
      ring.current.scale.setScalar(scale);
    }
  });

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    if (explore) onTravel(id);
  };

  return (
    <group
      position={[x, -2.18, z]}
      onClick={handleClick}
      onPointerOver={(event) => {
        event.stopPropagation();
        if (explore) setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      <mesh ref={ring} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <ringGeometry args={[0.32, 0.4, 40]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={active ? 0.85 : hovered ? 0.65 : 0.28}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh position={[0, 1.6, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 3.2, 6]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={active ? 0.38 : 0.16}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <group ref={gem} position={[0, 3.35, 0]} scale={hovered ? 1.2 : 1}>
        <mesh>
          <octahedronGeometry args={[0.16, 0]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={active ? 1 : 0.55}
            toneMapped={false}
          />
        </mesh>
        <mesh scale={2.4}>
          <sphereGeometry args={[0.16, 12, 12]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={active ? 0.12 : 0.05}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>

      {explore && (
        <Html
          center
          position={[0, 3.95, 0]}
          distanceFactor={12}
          zIndexRange={[20, 0]}
          style={{ pointerEvents: "none" }}
        >
          <div
            className={`beacon-label ${active ? "is-active" : ""} ${
              hovered ? "is-hovered" : ""
            }`}
          >
            <span className="beacon-label__index">{index}</span>
            <span>{label}</span>
            <span className="beacon-label__action">TRAVEL</span>
          </div>
        </Html>
      )}
    </group>
  );
}

type BeaconsProps = {
  activeStation: StationId;
  explore: boolean;
  onTravel: (id: StationId) => void;
  reducedMotion: boolean;
};

export default function Beacons({
  activeStation,
  explore,
  onTravel,
  reducedMotion,
}: BeaconsProps) {
  return (
    <group>
      {STATIONS.map((station) => (
        <Beacon
          key={station.id}
          id={station.id}
          label={station.code}
          index={station.index}
          angle={BEACON_ANGLES[station.id]}
          active={activeStation === station.id}
          explore={explore}
          onTravel={onTravel}
          reducedMotion={reducedMotion}
        />
      ))}
    </group>
  );
}
