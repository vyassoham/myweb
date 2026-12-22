"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { WORLD_COLORS } from "./config";

export default function CursorLight() {
  const light = useRef<THREE.PointLight>(null);
  const rim = useRef<THREE.PointLight>(null);

  useFrame(({ pointer, clock }) => {
    const t = clock.elapsedTime;
    if (light.current) {
      light.current.position.x = THREE.MathUtils.damp(
        light.current.position.x,
        pointer.x * 6.5,
        4,
        0.016,
      );
      light.current.position.y = THREE.MathUtils.damp(
        light.current.position.y,
        2.3 + pointer.y * 3.2,
        4,
        0.016,
      );
      light.current.intensity = 2.4 + Math.sin(t * 1.3) * 0.35;
    }
    if (rim.current) {
      rim.current.position.x = -pointer.x * 5;
      rim.current.position.y = 1.2 - pointer.y * 2;
    }
  });

  return (
    <>
      <pointLight
        ref={light}
        color={WORLD_COLORS.cyan}
        intensity={2.4}
        distance={9}
        decay={2}
        position={[0, 2.3, 4.5]}
      />
      <pointLight
        ref={rim}
        color="#7c5cff"
        intensity={1.8}
        distance={10}
        decay={2}
        position={[0, 1.2, -4]}
      />
    </>
  );
}
