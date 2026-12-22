"use client";

import React, { useEffect, useRef } from "react";
import { ArrowLeft, Move, MousePointer2, X } from "lucide-react";
import { STATIONS, type StationId } from "@/lib/content";
import { exploreInput } from "./world/state";

type ExploreOverlayProps = {
  active: StationId;
  onExit: () => void;
  onTravel: (id: StationId) => void;
};

export default function ExploreOverlay({ active, onExit, onTravel }: ExploreOverlayProps) {
  const knobRef = useRef<HTMLSpanElement>(null);
  const stickRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let dragging = false;
    let pointerId: number | null = null;
    let lastX = 0;
    let lastY = 0;

    const isUi = (target: EventTarget | null) =>
      target instanceof Element &&
      Boolean(
        target.closest(
          "a, button, input, textarea, select, [data-explore-ui], [role='switch']",
        ),
      );

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      if (isUi(event.target)) return;
      dragging = true;
      pointerId = event.pointerId;
      lastX = event.clientX;
      lastY = event.clientY;
      document.body.classList.add("is-looking");
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!dragging) return;
      if (pointerId !== null && event.pointerId !== pointerId) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      exploreInput.lookX += dx;
      exploreInput.lookY += dy;
    };

    const endDrag = () => {
      dragging = false;
      pointerId = null;
      document.body.classList.remove("is-looking");
    };

    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    window.addEventListener("blur", endDrag);

    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
      window.removeEventListener("blur", endDrag);
      document.body.classList.remove("is-looking");
      exploreInput.lookX = 0;
      exploreInput.lookY = 0;
    };
  }, []);

  const moveStick = (clientX: number, clientY: number) => {
    const stick = stickRef.current;
    if (!stick) return;
    const rect = stick.getBoundingClientRect();
    const radius = rect.width / 2;
    let dx = clientX - (rect.left + radius);
    let dy = clientY - (rect.top + radius);
    const distance = Math.hypot(dx, dy);
    if (distance > radius * 0.72) {
      const scale = (radius * 0.72) / distance;
      dx *= scale;
      dy *= scale;
    }
    if (knobRef.current) {
      knobRef.current.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    }
    exploreInput.joystickX = dx / (radius * 0.72);
    exploreInput.joystickY = -dy / (radius * 0.72);
  };

  const resetStick = () => {
    exploreInput.joystickX = 0;
    exploreInput.joystickY = 0;
    if (knobRef.current) {
      knobRef.current.style.transform = "translate3d(0px, 0px, 0)";
    }
  };

  const handleStickDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    moveStick(event.clientX, event.clientY);
  };

  return (
    <div className="exp-explore" aria-label="Free exploration mode">
      <div className="exp-explore__top" data-explore-ui>
        <div className="exp-explore__badge">
          <span className="exp-explore__pulse" aria-hidden="true" />
          <span>FREE EXPLORE</span>
          <small>{STATIONS.find((station) => station.id === active)?.code ?? "ORIGIN"}</small>
        </div>
        <button type="button" className="exp-btn exp-btn--ghost exp-btn--small" onClick={onExit}>
          <X size={14} aria-hidden="true" />
          Exit explore
          <kbd>ESC</kbd>
        </button>
      </div>

      <div className="exp-explore__crosshair" aria-hidden="true">
        <span />
        <span />
      </div>

      <div className="exp-explore__hint" aria-hidden="true">
        <MousePointer2 size={14} />
        <span>Drag to look</span>
        <span className="exp-explore__hint-sep" />
        <Move size={14} />
        <span>WASD / arrows to move</span>
      </div>

      <div className="exp-explore__stations" data-explore-ui>
        <span className="exp-explore__stations-label">TRAVEL</span>
        {STATIONS.map((station) => (
          <button
            key={station.id}
            type="button"
            className={active === station.id ? "is-active" : ""}
            onClick={() => onTravel(station.id)}
          >
            <span>{station.index}</span>
            {station.short}
          </button>
        ))}
      </div>

      <div
        className="exp-joystick"
        data-explore-ui
        ref={stickRef}
        onPointerDown={handleStickDown}
        onPointerMove={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            moveStick(event.clientX, event.clientY);
          }
        }}
        onPointerUp={resetStick}
        onPointerCancel={resetStick}
        onLostPointerCapture={resetStick}
        role="group"
        aria-label="Movement joystick"
      >
        <span className="exp-joystick__ring" aria-hidden="true" />
        <span className="exp-joystick__knob" ref={knobRef} aria-hidden="true" />
        <span className="exp-joystick__label">MOVE</span>
      </div>

      <div className="exp-explore__mobile-hint" aria-hidden="true">
        <ArrowLeft size={13} />
        Drag anywhere to look
      </div>
    </div>
  );
}
