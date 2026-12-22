"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { WORLD_COLORS, type Quality } from "./config";

const floorVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const floorFragment = /* glsl */ `
  uniform float uTime;
  uniform vec3 uGridColor;
  uniform vec3 uRingColor;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    float edgeFade = smoothstep(1.0, 0.28, r);

    vec2 gridUv = vUv * 64.0;
    vec2 grid = abs(fract(gridUv - 0.5) - 0.5) / max(fwidth(gridUv), vec2(0.0001));
    float line = 1.0 - min(min(grid.x, grid.y), 1.0);

    float rings = smoothstep(0.02, 0.0, abs(fract(r * 7.0 - uTime * 0.018) - 0.5) - 0.455);
    float coreGlow = smoothstep(0.58, 0.0, r) * 0.4;

    vec3 color = uGridColor * line * 0.42 + uRingColor * rings * 0.4 + uRingColor * coreGlow;
    float alpha = edgeFade * (line * 0.15 + rings * 0.18 + coreGlow * 0.48);

    gl_FragColor = vec4(color, alpha);
  }
`;

function GridLines({ quality }: { quality: Quality }) {
  const geometry = useMemo(() => {
    const positions: number[] = [];
    const y = -2.16;
    const ringRadii = quality === "high" ? [2.4, 3.4, 4.8, 6.4, 8.2, 10.4] : [2.8, 4.6, 7.2, 10.2];
    const segments = quality === "high" ? 128 : 72;

    for (const radius of ringRadii) {
      for (let i = 0; i < segments; i += 1) {
        const a = (i / segments) * Math.PI * 2;
        const b = ((i + 1) / segments) * Math.PI * 2;
        positions.push(
          Math.cos(a) * radius,
          y,
          Math.sin(a) * radius,
          Math.cos(b) * radius,
          y,
          Math.sin(b) * radius,
        );
      }
    }

    const spokes = quality === "high" ? 24 : 12;
    for (let i = 0; i < spokes; i += 1) {
      const angle = (i / spokes) * Math.PI * 2;
      positions.push(
        Math.cos(angle) * 2.4,
        y,
        Math.sin(angle) * 2.4,
        Math.cos(angle) * 10.6,
        y,
        Math.sin(angle) * 10.6,
      );
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return geo;
  }, [quality]);

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial
        color="#6f7cff"
        transparent
        opacity={0.22}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </lineSegments>
  );
}

function DataColumns({ quality }: { quality: Quality }) {
  const group = useRef<THREE.Group>(null);
  const columns = useMemo(() => {
    const count = quality === "high" ? 9 : 5;
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + 0.35;
      const radius = 5.4 + (i % 3) * 1.25;
      return {
        position: [
          Math.cos(angle) * radius,
          -2.16,
          Math.sin(angle) * radius,
        ] as [number, number, number],
        height: 0.6 + ((i * 1.7) % 2.4),
        color: i % 2 === 0 ? WORLD_COLORS.cyan : "#8b5cf6",
      };
    });
  }, [quality]);

  useFrame((state) => {
    if (!group.current) return;
    group.current.children.forEach((child, index) => {
      const mesh = child as THREE.Mesh;
      const material = mesh.material as THREE.MeshBasicMaterial;
      material.opacity = 0.12 + 0.08 * Math.sin(state.clock.elapsedTime * 1.2 + index);
    });
  });

  return (
    <group ref={group}>
      {columns.map((column, index) => (
        <mesh key={index} position={column.position}>
          <boxGeometry args={[0.035, column.height, 0.035]} />
          <meshBasicMaterial
            color={column.color}
            transparent
            opacity={0.16}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

type EnvironmentProps = {
  quality: Quality;
  reducedMotion: boolean;
};

export default function Environment({ quality, reducedMotion }: EnvironmentProps) {
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uGridColor: { value: new THREE.Color("#5c6bff") },
      uRingColor: { value: new THREE.Color(WORLD_COLORS.cyan) },
    }),
    [],
  );

  useFrame((state) => {
    if (!reducedMotion) uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <group>
      {/* Solid dark deck */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.23, 0]} receiveShadow={false}>
        <circleGeometry args={[19, 96]} />
        <meshStandardMaterial
          color="#06070d"
          metalness={0.55}
          roughness={0.48}
          envMapIntensity={0.4}
        />
      </mesh>

      {/* Projected grid and concentric rings */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.2, 0]}>
        <planeGeometry args={[34, 34]} />
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={floorVertex}
          fragmentShader={floorFragment}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <GridLines quality={quality} />
      <DataColumns quality={quality} />

      {/* Outer containment ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -2.1, 0]}>
        <torusGeometry args={[11.2, 0.02, 6, 220]} />
        <meshBasicMaterial
          color={WORLD_COLORS.violet}
          transparent
          opacity={0.18}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Low horizon glow */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -1.9, 0]}>
        <ringGeometry args={[12.4, 15.8, 128]} />
        <meshBasicMaterial
          color="#31206b"
          transparent
          opacity={0.08}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
