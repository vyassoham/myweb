"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, SkipForward } from "lucide-react";
import type { StationId } from "@/lib/content";
import { PROFILE } from "@/lib/content";
import { SohamMark } from "./ui/Icons";
import Magnetic from "./ui/Magnetic";

const BOOT_LINES = [
  { label: "INITIALIZING SOHAM.LOL", detail: "identity handshake" },
  { label: "LOADING DIGITAL ENVIRONMENT...", detail: "geometry / shaders / telemetry" },
  { label: "SYSTEM ONLINE.", detail: "six stations responding" },
] as const;

type IntroOverlayProps = {
  reducedMotion: boolean;
  lite: boolean;
  onEnter: (destination?: StationId) => void;
};

export default function IntroOverlay({ reducedMotion, lite, onEnter }: IntroOverlayProps) {
  const [phase, setPhase] = useState<"boot" | "gate">("boot");
  const [step, setStep] = useState(0);
  const primaryRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (phase !== "boot") return;
    const interval = reducedMotion ? 120 : 360;
    const timers: number[] = [];

    for (let index = 1; index <= 2; index += 1) {
      timers.push(
        window.setTimeout(() => setStep(index), interval * index),
      );
    }
    timers.push(
      window.setTimeout(() => setPhase("gate"), interval * 3 + (reducedMotion ? 80 : 240)),
    );

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [phase, reducedMotion]);

  useEffect(() => {
    if (phase !== "gate") return;
    const timer = window.setTimeout(() => primaryRef.current?.focus(), reducedMotion ? 0 : 260);
    return () => window.clearTimeout(timer);
  }, [phase, reducedMotion]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onEnter("home");
        return;
      }
      if (
        event.key === "Enter" &&
        phase === "gate" &&
        !(event.target instanceof HTMLButtonElement)
      ) {
        event.preventDefault();
        onEnter("home");
        return;
      }

      // Focus trap: keep Tab cycling inside the modal dialog.
      if (event.key !== "Tab") return;
      const panel = dialogRef.current;
      if (!panel) return;
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onEnter, phase]);

  const progress = phase === "gate" ? 100 : Math.round(((step + 1) / 3) * 100);

  return (
    <div
      ref={dialogRef}
      className={`exp-intro${phase === "gate" ? " is-gate" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Enter the portfolio of Soham Vyas"
    >
      <div className="exp-intro__grid" aria-hidden="true" />
      <div className="exp-intro__glow" aria-hidden="true" />

      <header className="exp-intro__bar">
        <div className="exp-intro__brand">
          <SohamMark className="exp-intro__mark" />
          <span>soham.lol</span>
          <span className="exp-intro__slash">/</span>
          <span className="exp-intro__muted">entry sequence</span>
        </div>
        <button className="exp-skip" type="button" onClick={() => onEnter("home")}>
          <SkipForward size={13} aria-hidden="true" />
          Skip intro
        </button>
      </header>

      {phase === "boot" ? (
        <div className="exp-boot">
          <div className="exp-boot__main">
            <div className="exp-boot__ring" aria-hidden="true">
              <span className="exp-boot__ring-outer" />
              <span className="exp-boot__ring-inner" />
              <span className="exp-boot__percent">{progress}%</span>
            </div>
            <div>
              <p className="exp-kicker">FACILITY 01 / JODHPUR, IN</p>
              <p className="exp-boot__title">SOHAM.LOL</p>
              <p className="exp-boot__sub">A digital research facility for applied intelligence.</p>
            </div>
          </div>

          <div className="exp-boot__console">
            <div className="exp-console__head">
              <span>BOOT LOG</span>
              <span className="exp-console__live">
                <i aria-hidden="true" />
                live
              </span>
            </div>
            <ul className="exp-boot__lines" aria-live="polite">
              {BOOT_LINES.map((line, index) => (
                <li
                  key={line.label}
                  className={`${index < step ? "is-done" : ""}${index === step ? " is-active" : ""}`}
                >
                  <span className="exp-boot__tick" aria-hidden="true">
                    {index < step ? "✓" : index === step ? "▸" : "·"}
                  </span>
                  <span className="exp-boot__label">{line.label}</span>
                  <span className="exp-boot__detail">{line.detail}</span>
                </li>
              ))}
            </ul>
            <div className="exp-boot__progress" aria-hidden="true">
              <span style={{ width: `${progress}%` }} />
            </div>
            <dl className="exp-boot__diag">
              <div>
                <dt>RENDERER</dt>
                <dd>{lite ? "LITE / CSS" : "WEBGL / ADAPTIVE"}</dd>
              </div>
              <div>
                <dt>INPUT</dt>
                <dd>KEYBOARD + TOUCH</dd>
              </div>
              <div>
                <dt>MOTION</dt>
                <dd>{reducedMotion ? "REDUCED" : "CINEMATIC"}</dd>
              </div>
            </dl>
          </div>
        </div>
      ) : (
        <div className="exp-gate">
          <div className="exp-gate__main">
            <p className="exp-kicker">
              <span className="exp-kicker__dot" aria-hidden="true" />
              SYSTEM ONLINE / WELCOME
            </p>
            <p className="exp-gate__name" id="intro-name">
              <span>SOHAM</span>
              <span className="exp-gate__last">VYAS</span>
            </p>
            <p className="exp-gate__role">{PROFILE.role}</p>
            <p className="exp-gate__headline">{PROFILE.headline}</p>
            <p className="exp-gate__bio">{PROFILE.shortBio}</p>

            <div className="exp-gate__actions">
              <Magnetic>
                <button
                  ref={primaryRef}
                  type="button"
                  className="exp-btn exp-btn--primary"
                  onClick={() => onEnter("home")}
                >
                  <span>Enter the world</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </Magnetic>
              <Magnetic>
                <button
                  type="button"
                  className="exp-btn exp-btn--ghost"
                  onClick={() => onEnter("projects")}
                >
                  <span>View my projects</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              </Magnetic>
            </div>

            <p className="exp-gate__hint">
              Six stations. Scroll, use the rail, or explore the facility in first person.
            </p>
          </div>

          <aside className="exp-gate__aside" aria-label="System readout">
            <div className="exp-gate__readout">
              <div className="exp-gate__readout-head">
                <span>FACILITY READOUT</span>
                <span className="status-dot" aria-hidden="true" />
              </div>
              <dl>
                <div>
                  <dt>OPERATOR</dt>
                  <dd>{PROFILE.name}</dd>
                </div>
                <div>
                  <dt>STATION</dt>
                  <dd>{PROFILE.location}</dd>
                </div>
                <div>
                  <dt>LOCAL TIME</dt>
                  <dd>{PROFILE.timezone}</dd>
                </div>
                <div>
                  <dt>STATUS</dt>
                  <dd className="is-live">ONLINE</dd>
                </div>
              </dl>
            </div>
            <p className="exp-gate__aside-note">
              No audio. Motion adapts to your device and your reduced-motion preference.
            </p>
          </aside>
        </div>
      )}

      <footer className="exp-intro__footer">
        <span>LAT 26.2389° N / LON 73.0243° E</span>
        <span className="exp-intro__footer-mid">PORTFOLIO BUILD / 2026</span>
        <span>BEST VIEWED FULLSCREEN</span>
      </footer>
    </div>
  );
}
