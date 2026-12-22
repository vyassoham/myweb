"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type ClusterProps = {
  count: number;
  offset: [number, number, number];
  scale: number;
  colorA: string;
  colorB: string;
  reducedMotion: boolean;
  speed: number;
};

function Cluster({
  count,
  offset,
  scale,
  colorA,
  colorB,
  reducedMotion,
  speed,
}: ClusterProps) {
  const group = useRef<THREE.Group>(null);
  const lineMaterial = useRef<THREE.LineBasicMaterial>(null);

  const { nodeGeometry, lineGeometry } = useMemo(() => {
    const nodes: THREE.Vector3[] = [];
    for (let i = 0; i < count; i += 1) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * Math.PI * 2;
      const phi = Math.acos(2 * v - 1);
      const radius = 0.5 + Math.pow(Math.random(), 0.55) * 2.8;
      nodes.push(
        new THREE.Vector3(
          radius * Math.sin(phi) * Math.cos(theta),
          radius * Math.sin(phi) * Math.sin(theta) * 0.62,
          radius * Math.cos(phi),
        ),
      );
    }

    const nodePositions = new Float32Array(count * 3);
    nodes.forEach((node, i) => {
      nodePositions[i * 3] = node.x;
      nodePositions[i * 3 + 1] = node.y;
      nodePositions[i * 3 + 2] = node.z;
    });

    const linePositions: number[] = [];
    const lineColors: number[] = [];
    const cA = new THREE.Color(colorA);
    const cB = new THREE.Color(colorB);
    const used = new Set<string>();

    nodes.forEach((node, i) => {
      const nearest = nodes
        .map((other, j) => ({ j, distance: node.distanceTo(other) }))
        .filter((entry) => entry.j !== i)
        .sort((a, b) => a.distance - b.distance)
        .slice(0, 2);

      nearest.forEach(({ j }) => {
        if (j < i) return;
        const key = `${i}-${j}`;
        if (used.has(key)) return;
        used.add(key);
        const other = nodes[j];
        linePositions.push(node.x, node.y, node.z, other.x, other.y, other.z);
        const mix = (i % 7) / 7;
        const color = cA.clone().lerp(cB, mix);
        lineColors.push(color.r, color.g, color.b, color.r, color.g, color.b);
      });
    });

    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute("position", new THREE.BufferAttribute(nodePositions, 3));

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(linePositions, 3),
    );
    lineGeo.setAttribute("color", new THREE.Float32BufferAttribute(lineColors, 3));

    return { nodeGeometry: nodeGeo, lineGeometry: lineGeo };
  }, [count, colorA, colorB]);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    if (group.current) {
      group.current.rotation.y += delta * speed;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.12;
    }
    if (lineMaterial.current) {
      lineMaterial.current.opacity =
        0.16 + 0.08 * Math.sin(state.clock.elapsedTime * 0.8 + offset[0]);
    }
  });

  return (
    <group ref={group} position={offset} scale={scale}>
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial
          ref={lineMaterial}
          vertexColors
          transparent
          opacity={0.2}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>
      <points geometry={nodeGeometry}>
        <pointsMaterial
          size={0.065}
          color={colorB}
          transparent
          opacity={0.8}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

type NeuralCloudProps = {
  count: number;
  reducedMotion: boolean;
};

export default function NeuralCloud({ count, reducedMotion }: NeuralCloudProps) {
  const primary = Math.max(12, Math.floor(count * 0.65));
  const secondary = Math.max(8, count - primary);

  return (
    <group>
      <Cluster
        count={primary}
        offset={[-4.1, 3.7, -3.6]}
        scale={1.35}
        colorA="#8b5cf6"
        colorB="#22d3ee"
        reducedMotion={reducedMotion}
        speed={0.055}
      />
      <Cluster
        count={secondary}
        offset={[4.3, 4.6, -4.4]}
        scale={0.95}
        colorA="#4f7cff"
        colorB="#b39cff"
        reducedMotion={reducedMotion}
        speed={-0.045}
      />
    </group>
  );
}
