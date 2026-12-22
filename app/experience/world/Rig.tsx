"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { StationId } from "@/lib/content";
import { CAMERA_STATIONS, EXPLORE_LIMITS } from "./config";
import { exploreInput } from "./state";

const MOVEMENT_KEYS = new Set([
  "w",
  "a",
  "s",
  "d",
  "arrowup",
  "arrowdown",
  "arrowleft",
  "arrowright",
]);

type RigProps = {
  station: StationId;
  explore: boolean;
  entered: boolean;
  reducedMotion: boolean;
};

export default function Rig({ station, explore, entered, reducedMotion }: RigProps) {
  const { camera } = useThree();
  const perspective = camera as THREE.PerspectiveCamera;

  const keys = useRef<Record<string, boolean>>({});
  const wasExplore = useRef(false);
  const yaw = useRef(0);
  const pitch = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });

  const desiredPosition = useMemo(() => new THREE.Vector3(), []);
  const desiredTarget = useMemo(() => new THREE.Vector3(), []);
  const target = useMemo(() => new THREE.Vector3(0, 1.5, 0), []);
  const forward = useMemo(() => new THREE.Vector3(), []);
  const right = useMemo(() => new THREE.Vector3(), []);
  const direction = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (!exploreInput.active) return;
      const key = event.key.toLowerCase();
      if (MOVEMENT_KEYS.has(key)) {
        event.preventDefault();
        keys.current[key] = true;
      }
    };

    const onKeyUp = (event: KeyboardEvent) => {
      keys.current[event.key.toLowerCase()] = false;
    };

    const onBlur = () => {
      keys.current = {};
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("keydown", onKeyDown, { passive: false });
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
    };
  }, []);

  useEffect(() => {
    const config = CAMERA_STATIONS[station];
    perspective.fov = config.fov ?? 44;
    perspective.updateProjectionMatrix();
  }, [station, perspective]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    if (exploreInput.active) {
      if (!wasExplore.current) {
        perspective.getWorldDirection(direction);
        yaw.current = Math.atan2(-direction.x, -direction.z);
        pitch.current = Math.asin(THREE.MathUtils.clamp(direction.y, -1, 1));
        wasExplore.current = true;
      }

      yaw.current -= exploreInput.lookX * 0.0032;
      pitch.current -= exploreInput.lookY * 0.0032;
      pitch.current = THREE.MathUtils.clamp(pitch.current, -1.15, 1.15);
      exploreInput.lookX = 0;
      exploreInput.lookY = 0;

      const moveForward =
        (keys.current.w || keys.current.arrowup ? 1 : 0) -
        (keys.current.s || keys.current.arrowdown ? 1 : 0) +
        exploreInput.joystickY;
      const moveRight =
        (keys.current.d || keys.current.arrowright ? 1 : 0) -
        (keys.current.a || keys.current.arrowleft ? 1 : 0) +
        exploreInput.joystickX;

      forward.set(-Math.sin(yaw.current), 0, -Math.cos(yaw.current));
      right.set(Math.cos(yaw.current), 0, -Math.sin(yaw.current));

      const speed = 4.3;
      perspective.position.addScaledVector(forward, moveForward * speed * dt);
      perspective.position.addScaledVector(right, moveRight * speed * dt);

      const radius = Math.hypot(perspective.position.x, perspective.position.z);
      if (radius > EXPLORE_LIMITS.maxRadius) {
        const scale = EXPLORE_LIMITS.maxRadius / radius;
        perspective.position.x *= scale;
        perspective.position.z *= scale;
      } else if (radius < EXPLORE_LIMITS.minRadius && radius > 0.001) {
        const scale = EXPLORE_LIMITS.minRadius / radius;
        perspective.position.x *= scale;
        perspective.position.z *= scale;
      }
      perspective.position.y = THREE.MathUtils.clamp(
        perspective.position.y,
        EXPLORE_LIMITS.minY,
        EXPLORE_LIMITS.maxY,
      );

      perspective.rotation.set(pitch.current, yaw.current, 0, "YXZ");
      return;
    }

    wasExplore.current = false;

    if (!entered) {
      desiredPosition.set(0, 5.4, 18);
      desiredTarget.set(0, 1.8, 0);
    } else {
      const config = CAMERA_STATIONS[station];
      desiredPosition.set(...config.position);
      desiredTarget.set(...config.target);

      if (!reducedMotion) {
        desiredPosition.x += pointer.current.x * 0.5;
        desiredPosition.y += pointer.current.y * 0.28;
        desiredTarget.x += pointer.current.x * 0.22;
        desiredTarget.y += pointer.current.y * 0.12;
      }
    }

    const lambda = reducedMotion ? 18 : entered ? 2.4 : 1.4;
    perspective.position.x = THREE.MathUtils.damp(
      perspective.position.x,
      desiredPosition.x,
      lambda,
      dt,
    );
    perspective.position.y = THREE.MathUtils.damp(
      perspective.position.y,
      desiredPosition.y,
      lambda,
      dt,
    );
    perspective.position.z = THREE.MathUtils.damp(
      perspective.position.z,
      desiredPosition.z,
      lambda,
      dt,
    );

    target.x = THREE.MathUtils.damp(target.x, desiredTarget.x, lambda, dt);
    target.y = THREE.MathUtils.damp(target.y, desiredTarget.y, lambda, dt);
    target.z = THREE.MathUtils.damp(target.z, desiredTarget.z, lambda, dt);
    perspective.lookAt(target);
  });

  return null;
}
