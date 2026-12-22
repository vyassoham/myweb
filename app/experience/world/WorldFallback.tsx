import React from "react";

/**
 * CSS-only stand-in for the WebGL scene. Used when WebGL is unavailable,
 * when the visitor opts into lite mode, or when the canvas fails to initialise.
 */
export default function WorldFallback() {
  return (
    <div className="world-fallback" aria-hidden="true">
      <div className="world-fallback__stars" />
      <div className="world-fallback__grid" />
      <div className="world-fallback__beam" />
      <div className="world-fallback__core">
        <span className="world-fallback__ring world-fallback__ring--a" />
        <span className="world-fallback__ring world-fallback__ring--b" />
        <span className="world-fallback__ring world-fallback__ring--c" />
        <span className="world-fallback__heart" />
      </div>
      <div className="world-fallback__floor" />
    </div>
  );
}
