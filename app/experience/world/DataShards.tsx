"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type DataShardsProps = {
  count: number;
  reducedMotion: boolean;
};

export default function DataShards({ count, reducedMotion }: DataShardsProps) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const frames = useRef<THREE.Group>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const color = useMemo(() => new THREE.Color(), []);

  const shards = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.6;
        const radius = 3.2 + Math.random() * 5.4;
        return {
          position: new THREE.Vector3(
            Math.cos(angle) * radius,
            0.2 + Math.random() * 4.6,
            Math.sin(angle) * radius,
          ),
          rotation: new THREE.Euler(
            Math.random() * Math.PI,
            Math.random() * Math.PI,
            Math.random() * Math.PI,
          ),
          scale: 0.55 + Math.random() * 1.5,
          speed: 0.18 + Math.random() * 0.35,
          phase: Math.random() * Math.PI * 2,
          tint: i % 3 === 0 ? "#b39cff" : i % 3 === 1 ? "#4f7cff" : "#22d3ee",
        };
      }),
    [count],
  );

  const geometry = useMemo(() => new THREE.TetrahedronGeometry(0.16, 0), []);
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#ffffff",
        metalness: 0.82,
        roughness: 0.22,
        emissive: "#3a2a8a",
        emissiveIntensity: 0.55,
        transparent: true,
        opacity: 0.9,
      }),
    [],
  );

  useEffect(() => {
    if (!mesh.current) return;
    shards.forEach((shard, index) => {
      color.set(shard.tint);
      mesh.current?.setColorAt(index, color);
    });
    if (mesh.current.instanceColor) {
      mesh.current.instanceColor.needsUpdate = true;
    }
  }, [shards, color]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (mesh.current) {
      shards.forEach((shard, index) => {
        const drift = reducedMotion ? 0 : Math.sin(t * 0.55 + shard.phase) * 0.18;
        dummy.position.copy(shard.position);
        dummy.position.y += drift;
        dummy.rotation.set(
          shard.rotation.x + (reducedMotion ? 0 : t * shard.speed * 0.45),
          shard.rotation.y + (reducedMotion ? 0 : t * shard.speed * 0.6),
          shard.rotation.z,
        );
        dummy.scale.setScalar(shard.scale);
        dummy.updateMatrix();
        mesh.current?.setMatrixAt(index, dummy.matrix);
      });
      mesh.current.instanceMatrix.needsUpdate = true;
    }

    if (frames.current && !reducedMotion) {
      frames.current.rotation.y += delta * 0.035;
      frames.current.children.forEach((child, index) => {
        child.rotation.x += delta * (0.04 + index * 0.01);
        child.rotation.z -= delta * 0.03;
      });
    }
  });

  return (
    <group>
      <instancedMesh ref={mesh} args={[geometry, material, count]} frustumCulled={false} />

      <group ref={frames}>
        <mesh position={[-4.6, 3.4, -2.8]} rotation={[0.4, 0.6, 0.1]}>
          <boxGeometry args={[2.2, 1.3, 0.04]} />
          <meshBasicMaterial
            color="#6f7cff"
            wireframe
            transparent
            opacity={0.12}
            depthWrite={false}
          />
        </mesh>
        <mesh position={[4.9, 2.1, -3.6]} rotation={[0.2, -0.5, 0.3]}>
          <boxGeometry args={[1.5, 2.4, 0.04]} />
          <meshBasicMaterial
            color="#22d3ee"
            wireframe
            transparent
            opacity={0.1}
            depthWrite={false}
          />
        </mesh>
        <mesh position={[2.8, 5.2, 2.4]} rotation={[0.8, 0.2, 0.4]}>
          <boxGeometry args={[1.1, 0.8, 0.03]} />
          <meshBasicMaterial
            color="#b39cff"
            wireframe
            transparent
            opacity={0.1}
            depthWrite={false}
          />
        </mesh>
      </group>
    </group>
  );
}
