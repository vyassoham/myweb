"use client";

import { useCallback, useEffect, useRef } from "react";
import Lenis from "lenis";

type ScrollTarget = string | number;

/**
 * Lenis is only created after the visitor has entered the experience and
 * while they are not exploring. Reduced-motion visitors keep native scroll.
 */
export function useSmoothScroll(enabled: boolean, reducedMotion: boolean) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (!enabled || reducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.095,
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [enabled, reducedMotion]);

  const scrollTo = useCallback(
    (target: ScrollTarget, options?: { immediate?: boolean }) => {
      if (typeof target === "number") {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target, {
            immediate: options?.immediate ?? false,
            duration: 1.35,
          });
        } else {
          window.scrollTo({
            top: target,
            behavior: options?.immediate || reducedMotion ? "auto" : "smooth",
          });
        }
        return;
      }

      const element = document.querySelector<HTMLElement>(target);
      if (!element) return;

      if (lenisRef.current) {
        lenisRef.current.scrollTo(element, {
          offset: 0,
          immediate: options?.immediate ?? false,
          duration: 1.35,
        });
      } else {
        element.scrollIntoView({
          behavior: options?.immediate || reducedMotion ? "auto" : "smooth",
          block: "start",
        });
      }
    },
    [reducedMotion],
  );

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  return { scrollTo, stop, start };
}
