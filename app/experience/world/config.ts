import type { StationId } from "@/lib/content";

export type CameraStation = {
  position: [number, number, number];
  target: [number, number, number];
  fov?: number;
};

/**
 * Each station is a composed camera shot around the AI core.
 * Panels are placed on the opposite side so the core stays visible.
 */
export const CAMERA_STATIONS: Record<StationId, CameraStation> = {
  home: {
    position: [0.4, 2.35, 10.6],
    target: [-1.9, 1.55, 0],
    fov: 42,
  },
  about: {
    position: [-8.4, 2.9, 7.1],
    target: [-1.7, 1.55, 0],
    fov: 44,
  },
  projects: {
    position: [8.6, 2.55, 7.2],
    target: [1.9, 1.45, 0],
    fov: 46,
  },
  skills: {
    position: [-7.6, 4.35, -6.6],
    target: [-1.4, 1.95, -0.8],
    fov: 46,
  },
  timeline: {
    position: [7.7, 4.15, -6.7],
    target: [1.4, 1.95, -0.8],
    fov: 46,
  },
  contact: {
    position: [0, 4.7, -10.8],
    target: [0, 1.8, 0],
    fov: 45,
  },
};

export const EXPLORE_LIMITS = {
  minY: 0.75,
  maxY: 6.8,
  minRadius: 3.4,
  maxRadius: 13.5,
};

export const WORLD_COLORS = {
  void: "#04050a",
  violet: "#8b5cf6",
  electric: "#4f7cff",
  cyan: "#22d3ee",
  emerald: "#34d399",
  rose: "#fb7185",
};

export type Quality = "high" | "low";
