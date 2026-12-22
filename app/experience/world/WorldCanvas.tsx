"use client";

import React, { Component, useEffect, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import type { StationId } from "@/lib/content";
import type { Quality } from "./config";
import WorldFallback from "./WorldFallback";
import { supportsWebGL } from "./webgl";

const World = dynamic(() => import("./World"), {
  ssr: false,
  loading: () => null,
});

type SceneBoundaryProps = {
  children: ReactNode;
  fallback: ReactNode;
};

class SceneBoundary extends Component<SceneBoundaryProps, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    console.error("[soham.lol] WebGL scene failed, using lite fallback.", error);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

type WorldCanvasProps = {
  station: StationId;
  explore: boolean;
  entered: boolean;
  reducedMotion: boolean;
  lite: boolean;
  onReady?: () => void;
  onTravel: (id: StationId) => void;
};

export default function WorldCanvas({
  station,
  explore,
  entered,
  reducedMotion,
  lite,
  onReady,
  onTravel,
}: WorldCanvasProps) {
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [quality, setQuality] = useState<Quality>("low");

  useEffect(() => {
    setWebgl(supportsWebGL());
    const mobile = window.matchMedia("(max-width: 768px)").matches;
    const cores = navigator.hardwareConcurrency ?? 8;
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    setQuality(mobile || cores <= 4 || (memory !== undefined && memory <= 4) ? "low" : "high");
  }, []);

  return (
    <div className={`world-layer${explore ? " is-explore" : ""}`} aria-hidden="true">
      {webgl === null ? null : lite || !webgl ? (
        <WorldFallback />
      ) : (
        <SceneBoundary fallback={<WorldFallback />}>
          <World
            station={station}
            explore={explore}
            entered={entered}
            reducedMotion={reducedMotion}
            quality={quality}
            onReady={onReady}
            onTravel={onTravel}
          />
        </SceneBoundary>
      )}
    </div>
  );
}
