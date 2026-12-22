"use client";

import React, { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const particleVertex = /* glsl */ `
  attribute float aScale;
  attribute float aPhase;
  uniform float uTime;
  uniform float uPixelRatio;
  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    vec3 p = position;
    p.y += sin(uTime * 0.18 + aPhase) * 0.5;
    p.x += cos(uTime * 0.11 + aPhase * 1.7) * 0.2;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = aScale * uPixelRatio * (170.0 / max(-mv.z, 0.1));
    vAlpha = 0.22 + 0.78 * (0.5 + 0.5 * sin(uTime * 0.7 + aPhase));
    vColor = mix(vec3(0.44, 0.35, 0.98), vec3(0.13, 0.83, 0.93), step(0.52, fract(aPhase * 0.371)));
    gl_Position = projectionMatrix * mv;
  }
`;

const particleFragment = /* glsl */ `
  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    vec2 centered = gl_PointCoord - 0.5;
    float distanceToCenter = length(centered);
    if (distanceToCenter > 0.5) discard;
    float alpha = smoothstep(0.5, 0.0, distanceToCenter) * vAlpha;
    gl_FragColor = vec4(vColor, alpha * 0.7);
  }
`;

type ParticlesProps = {
  count: number;
  reducedMotion: boolean;
};

export default function Particles({ count, reducedMotion }: ParticlesProps) {
  const { gl } = useThree();
  const material = useRef<THREE.ShaderMaterial>(null);

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 3 + Math.pow(Math.random(), 0.62) * 13;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = -1.8 + Math.random() * 11;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
      scales[i] = 0.35 + Math.random() * 1.4;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    return geo;
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
    }),
    [gl],
  );

  useFrame((state) => {
    if (!reducedMotion && material.current) {
      material.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={particleVertex}
        fragmentShader={particleFragment}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
