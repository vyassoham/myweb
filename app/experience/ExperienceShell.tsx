"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { STATIONS, type StationId } from "@/lib/content";
import WorldCanvas from "./world/WorldCanvas";
import { setExploreActive } from "./world/state";
import { supportsWebGL } from "./world/webgl";
import { useActiveStation } from "./hooks/useActiveStation";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import IntroOverlay from "./IntroOverlay";
import ExperienceHud from "./ExperienceHud";
import ExploreOverlay from "./ExploreOverlay";
import HeroStation from "./stations/HeroStation";
import AboutStation from "./stations/AboutStation";
import ProjectsStation from "./stations/ProjectsStation";
import SkillsStation from "./stations/SkillsStation";
import TimelineStation from "./stations/TimelineStation";
import ContactStation from "./stations/ContactStation";

const STATION_IDS = new Set<string>(STATIONS.map((station) => station.id));

const ENTERED_KEY = "soham.lol:entered";

function readEntered(): boolean {
  try {
    return window.localStorage.getItem(ENTERED_KEY) === "1";
  } catch {
    return false;
  }
}

function rememberEntered(): void {
  try {
    window.localStorage.setItem(ENTERED_KEY, "1");
  } catch {
    /* storage may be unavailable; ignore */
  }
}

function isStation(value: string): value is StationId {
  return STATION_IDS.has(value);
}

export default function ExperienceShell() {
  const reducedMotion = usePrefersReducedMotion();
  const [hydrated, setHydrated] = useState(false);
  const [entered, setEntered] = useState(false);
  const [introOpen, setIntroOpen] = useState(true);
  const [explore, setExplore] = useState(false);
  const [lite, setLite] = useState(false);
  const [canExplore, setCanExplore] = useState(false);
  const [active, setActive] = useActiveStation(entered);
  const { scrollTo, stop, start } = useSmoothScroll(entered && !explore, reducedMotion);

  const mainRef = useRef<HTMLElement>(null);
  const pendingStation = useRef<StationId | null>(null);

  const handleEnter = useCallback(
    (destination: StationId = "home") => {
      setEntered(true);
      setIntroOpen(false);
      rememberEntered();
      setActive(destination);

      if (destination === "home") {
        window.scrollTo({ top: 0, behavior: "auto" });
        window.history.replaceState(null, "", "#home");
      } else {
        pendingStation.current = destination;
        window.history.replaceState(null, "", `#${destination}`);
      }

      window.setTimeout(() => {
        mainRef.current?.focus({ preventScroll: true });
      }, 80);
    },
    [setActive],
  );

  const handleNavigate = useCallback(
    (id: StationId) => {
      if (!entered) {
        handleEnter(id);
        return;
      }

      if (explore) {
        setExplore(false);
        setExploreActive(false);
      }

      setActive(id);
      window.history.replaceState(null, "", `#${id}`);

      if (explore) {
        window.setTimeout(() => scrollTo(`#${id}`), 80);
      } else {
        scrollTo(`#${id}`);
      }
    },
    [entered, explore, handleEnter, scrollTo, setActive],
  );

  const handleTravel = useCallback(
    (id: StationId) => {
      setExplore(false);
      setExploreActive(false);
      setActive(id);
      window.history.replaceState(null, "", `#${id}`);
      window.setTimeout(() => scrollTo(`#${id}`), 90);
    },
    [scrollTo, setActive],
  );

  const handleExplore = useCallback(() => {
    if (!canExplore || lite) return;
    setExplore(true);
  }, [canExplore, lite]);

  const handleExitExplore = useCallback(() => {
    setExplore(false);
  }, []);

  const toggleLite = useCallback(() => {
    setLite((current) => {
      const next = !current;
      const url = new URL(window.location.href);
      if (next) url.searchParams.set("lite", "1");
      else url.searchParams.delete("lite");
      window.history.replaceState(
        null,
        "",
        `${url.pathname}${url.search}${url.hash}`,
      );
      if (next) {
        setExplore(false);
        setExploreActive(false);
      }
      return next;
    });
  }, []);

  // Read device capabilities and deep links after hydration.
  useEffect(() => {
    setHydrated(true);
    setCanExplore(supportsWebGL());

    const params = new URLSearchParams(window.location.search);
    if (params.get("lite") === "1") setLite(true);

    // Returning visitors skip the intro sequence.
    if (readEntered()) {
      setEntered(true);
      setIntroOpen(false);
    }

    const hash = window.location.hash.replace("#", "");
    if (isStation(hash)) {
      setEntered(true);
      setIntroOpen(false);
      rememberEntered();
      setActive(hash);
      if (hash !== "home") pendingStation.current = hash;
    }
  }, [setActive]);

  // Committed dark-only design system while the experience is mounted.
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    html.classList.add("experience-page");
    html.classList.remove("light");
    html.classList.add("dark");
    html.dataset.theme = "dark";
    body.classList.add("experience-body");

    return () => {
      html.classList.remove("experience-page");
      body.classList.remove("experience-body");
      html.classList.add("dark");
      html.classList.remove("light");
      html.dataset.theme = "dark";
    };
  }, []);

  // Lock document scroll during the intro and while exploring.
  useEffect(() => {
    document.body.classList.toggle("exp-lock-intro", introOpen);
    return () => document.body.classList.remove("exp-lock-intro");
  }, [introOpen]);

  useEffect(() => {
    document.body.classList.toggle("exp-lock-explore", explore);
    setExploreActive(explore);
    if (explore) stop();
    else start();

    return () => {
      document.body.classList.remove("exp-lock-explore");
      setExploreActive(false);
    };
  }, [explore, start, stop]);

  // Handle the deferred scroll after the intro hands over to the document.
  useEffect(() => {
    if (!entered) return;
    const destination = pendingStation.current;
    if (!destination) return;
    pendingStation.current = null;

    const timer = window.setTimeout(() => {
      scrollTo(`#${destination}`, { immediate: true });
    }, 180);
    return () => window.clearTimeout(timer);
  }, [entered, scrollTo]);

  // Keep the URL hash in sync with the active station, without adding history.
  useEffect(() => {
    if (!entered || explore) return;
    const current = window.location.hash.replace("#", "");
    if (current !== active) {
      window.history.replaceState(null, "", `#${active}`);
    }
  }, [active, entered, explore]);

  // Support manual hash changes (shared links, back/forward within the page).
  useEffect(() => {
    if (!entered) return;
    const onHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (!isStation(hash) || hash === active) return;
      setActive(hash);
      scrollTo(`#${hash}`);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [active, entered, scrollTo, setActive]);

  return (
    <div
      className={`exp-root${entered ? " is-entered" : ""}${explore ? " is-exploring" : ""}${
        lite ? " is-lite" : ""
      }`}
    >
      <a className="exp-skip-link" href="#main-content">
        Skip to content
      </a>

      <WorldCanvas
        station={active}
        explore={explore}
        entered={entered}
        reducedMotion={reducedMotion}
        lite={lite}
        onTravel={handleTravel}
      />

      <div className="exp-vignette" aria-hidden="true" />
      <div className="exp-noise" aria-hidden="true" />

      <ExperienceHud
        active={active}
        entered={entered}
        exploreEnabled={canExplore && !lite}
        lite={lite}
        onNavigate={handleNavigate}
        onExplore={handleExplore}
        onToggleLite={toggleLite}
      />

      {explore && (
        <ExploreOverlay
          active={active}
          onExit={handleExitExplore}
          onTravel={handleTravel}
        />
      )}

      {introOpen && (
        <IntroOverlay reducedMotion={reducedMotion} lite={lite} onEnter={handleEnter} />
      )}

      <main
        id="main-content"
        ref={mainRef}
        className="exp-main"
        tabIndex={-1}
        inert={hydrated && !entered}
      >
        <HeroStation onNavigate={handleNavigate} />
        <AboutStation />
        <ProjectsStation />
        <SkillsStation />
        <TimelineStation />
        <ContactStation onNavigate={handleNavigate} />
      </main>
    </div>
  );
}
