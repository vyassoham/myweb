"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { WORLD_COLORS, type Quality } from "./config";

const coreVertex = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vNoise;

  void main() {
    vec3 p = position;
    float n = sin(p.x * 3.1 + uTime * 0.8)
            * sin(p.y * 2.6 - uTime * 0.55)
            * sin(p.z * 3.4 + uTime * 0.65);
    p += normal * n * 0.075;

    vNoise = n;
    vNormal = normalize(normalMatrix * normal);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vViewPosition = -mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`;

const coreFragment = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vNoise;

  void main() {
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - clamp(dot(viewDir, normalize(vNormal)), 0.0, 1.0), 2.1);
    vec3 color = mix(uColorA, uColorB, clamp(fresnel + vNoise * 0.12, 0.0, 1.0));
    float pulse = 0.86 + 0.14 * sin(uTime * 1.9);
    gl_FragColor = vec4(color * (0.52 + fresnel * 1.65) * pulse, 0.94);
  }
`;

function useGlowTexture() {
  return useMemo(() => {
    if (typeof document === "undefined") return null;
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    const gradient = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2,
    );
    gradient.addColorStop(0, "rgba(255,255,255,0.95)");
    gradient.addColorStop(0.18, "rgba(190,175,255,0.55)");
    gradient.addColorStop(0.48, "rgba(110,90,255,0.16)");
    gradient.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, []);
}

type CoreProps = {
  quality: Quality;
  reducedMotion: boolean;
};

export default function Core({ quality, reducedMotion }: CoreProps) {
  const group = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const ringC = useRef<THREE.Mesh>(null);
  const orbiters = useRef<THREE.Group>(null);
  const glow = useGlowTexture();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color("#2a1a78") },
      uColorB: { value: new THREE.Color(WORLD_COLORS.cyan) },
    }),
    [],
  );

  const orbiterPositions = useMemo(() => {
    const count = quality === "high" ? 14 : 8;
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2;
      const radius = 2.2 + (i % 3) * 0.55;
      return {
        position: [
          Math.cos(angle) * radius,
          Math.sin(angle * 1.7) * 0.65,
          Math.sin(angle) * radius,
        ] as [number, number, number],
        color: i % 2 === 0 ? WORLD_COLORS.cyan : "#b39cff",
      };
    });
  }, [quality]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    uniforms.uTime.value = t;
    if (reducedMotion) return;
    if (group.current) group.current.rotation.y += delta * 0.06;
    if (shell.current) {
      shell.current.rotation.y -= delta * 0.11;
      shell.current.rotation.x += delta * 0.035;
    }
    if (ringA.current) ringA.current.rotation.z += delta * 0.18;
    if (ringB.current) ringB.current.rotation.y += delta * 0.12;
    if (ringC.current) ringC.current.rotation.x -= delta * 0.09;
    if (orbiters.current) orbiters.current.rotation.y += delta * 0.16;
  });

  return (
    <group position={[0, 1.35, 0]}>
      <pointLight
        color={WORLD_COLORS.violet}
        intensity={16}
        distance={15}
        decay={2}
      />
      <pointLight
        color={WORLD_COLORS.cyan}
        intensity={7}
        distance={11}
        decay={2}
        position={[2.6, 1.4, 2.2]}
      />

      <group ref={group}>
        {/* Nucleus */}
        <mesh scale={1.18}>
          <icosahedronGeometry args={[1, quality === "high" ? 5 : 3]} />
          <shaderMaterial
            uniforms={uniforms}
            vertexShader={coreVertex}
            fragmentShader={coreFragment}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Inner bright heart */}
        <mesh scale={0.62}>
          <icosahedronGeometry args={[1, 2]} />
          <meshBasicMaterial
            color="#d8ccff"
            transparent
            opacity={0.75}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        {/* Outer cage */}
        <mesh ref={shell} scale={2.05}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial
            color="#7d8cff"
            wireframe
            transparent
            opacity={0.16}
            depthWrite={false}
          />
        </mesh>

        {/* Equatorial data rings */}
        <mesh ref={ringA} rotation={[Math.PI / 2.15, 0, 0]}>
          <torusGeometry args={[2.65, 0.012, 8, 180]} />
          <meshBasicMaterial
            color={WORLD_COLORS.cyan}
            transparent
            opacity={0.62}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
        <mesh ref={ringB} rotation={[Math.PI / 2.8, 0.4, 0.2]}>
          <torusGeometry args={[3.15, 0.008, 8, 180]} />
          <meshBasicMaterial
            color="#8b5cf6"
            transparent
            opacity={0.5}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
        <mesh ref={ringC} rotation={[Math.PI / 1.7, -0.3, 0]}>
          <torusGeometry args={[3.7, 0.006, 8, 180]} />
          <meshBasicMaterial
            color="#4f7cff"
            transparent
            opacity={0.32}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        {/* Orbiting memory nodes */}
        <group ref={orbiters}>
          {orbiterPositions.map((node, i) => (
            <mesh key={i} position={node.position}>
              <sphereGeometry args={[0.045, 8, 8]} />
              <meshBasicMaterial color={node.color} toneMapped={false} />
            </mesh>
          ))}
        </group>
      </group>

      {/* Additive halo */}
      {glow && (
        <>
          <sprite scale={[9, 9, 1]}>
            <spriteMaterial
              map={glow}
              color={WORLD_COLORS.violet}
              transparent
              opacity={0.55}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </sprite>
          <sprite scale={[5.2, 5.2, 1]}>
            <spriteMaterial
              map={glow}
              color={WORLD_COLORS.cyan}
              transparent
              opacity={0.32}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </sprite>
        </>
      )}

      {/* Volumetric shafts */}
      <mesh position={[0, 4.4, 0]}>
        <cylinderGeometry args={[0.02, 2.1, 13, 32, 1, true]} />
        <meshBasicMaterial
          color={WORLD_COLORS.violet}
          transparent
          opacity={0.028}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, 4.1, 0]}>
        <cylinderGeometry args={[0.01, 0.95, 11, 24, 1, true]} />
        <meshBasicMaterial
          color={WORLD_COLORS.cyan}
          transparent
          opacity={0.022}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
