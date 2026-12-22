"use client";

import { useEffect, useState } from "react";
import { STATIONS, type StationId } from "@/lib/content";

const STATION_IDS = new Set<string>(STATIONS.map((station) => station.id));

/**
 * Watches the narrow band at the centre of the viewport. Whichever station
 * crosses it becomes the camera target and the active HUD marker.
 */
export function useActiveStation(enabled: boolean) {
  const [active, setActive] = useState<StationId>("home");

  useEffect(() => {
    if (!enabled) return;

    const sections = STATIONS.map((station) =>
      document.getElementById(station.id),
    ).filter((element): element is HTMLElement => Boolean(element));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!visible) return;
        const id = visible.target.getAttribute("data-station");
        if (id && STATION_IDS.has(id)) setActive(id as StationId);
      },
      {
        rootMargin: "-42% 0px -42% 0px",
        threshold: [0, 0.01, 0.2, 0.5, 1],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [enabled]);

  return [active, setActive] as const;
}
