"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import type { StationId } from "@/lib/content";
import { WORLD_COLORS, type Quality } from "./config";
import Rig from "./Rig";
import Core from "./Core";
import Environment from "./Environment";
import Particles from "./Particles";
import DataShards from "./DataShards";
import NeuralCloud from "./NeuralCloud";
import Beacons from "./Beacons";
import CursorLight from "./CursorLight";

type WorldProps = {
  station: StationId;
  explore: boolean;
  entered: boolean;
  reducedMotion: boolean;
  quality: Quality;
  onReady?: () => void;
  onTravel: (id: StationId) => void;
};

export default function World({
  station,
  explore,
  entered,
  reducedMotion,
  quality,
  onReady,
  onTravel,
}: WorldProps) {
  const isHigh = quality === "high";

  return (
    <Canvas
      dpr={isHigh ? [1, 1.8] : [1, 1.35]}
      shadows={false}
      camera={{ position: [0, 5.4, 18], fov: 42, near: 0.1, far: 70 }}
      gl={{
        antialias: isHigh,
        alpha: false,
        powerPreference: "high-performance",
        stencil: false,
        depth: true,
      }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
        gl.setClearColor(WORLD_COLORS.void);
        onReady?.();
      }}
    >
      <color attach="background" args={[WORLD_COLORS.void]} />
      <fog attach="fog" args={[WORLD_COLORS.void, 12, 34]} />

      <ambientLight intensity={0.22} color="#7a86ff" />
      <hemisphereLight args={["#232b66", "#04050a", 0.32]} />

      <Suspense fallback={null}>
        <Rig
          station={station}
          explore={explore}
          entered={entered}
          reducedMotion={reducedMotion}
        />
        <Core quality={quality} reducedMotion={reducedMotion} />
        <Environment quality={quality} reducedMotion={reducedMotion} />
        <DataShards
          count={isHigh ? 22 : 12}
          reducedMotion={reducedMotion}
        />
        <NeuralCloud
          count={isHigh ? 52 : 26}
          reducedMotion={reducedMotion}
        />
        <Particles
          count={isHigh ? 1100 : 380}
          reducedMotion={reducedMotion}
        />
        <Beacons
          activeStation={station}
          explore={explore}
          onTravel={onTravel}
          reducedMotion={reducedMotion}
        />
        <CursorLight />
      </Suspense>
    </Canvas>
  );
}
