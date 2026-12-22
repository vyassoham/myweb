import React from "react";
import type { Project } from "@/lib/content";

type GlyphKind = Project["glyph"];

const GLYPH_LABEL: Record<GlyphKind, string> = {
  shield: "Security risk schematic",
  server: "Distributed rate limiter schematic",
  table: "Schema validation schematic",
  wave: "Speech synthesis waveform schematic",
  medical: "Medicine intelligence schematic",
  orbit: "Social operations schematic",
  chart: "Market analytics schematic",
};

/**
 * Original, abstract technical schematics used in place of project
 * screenshots. They describe the shape of each system without pretending
 * to be a real UI capture.
 */
export default function ProjectGlyph({
  kind,
  accent,
  className = "",
}: {
  kind: GlyphKind;
  accent: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 160 120"
      role="img"
      aria-label={GLYPH_LABEL[kind]}
      className={`project-glyph ${className}`}
      style={{ color: accent }}
    >
      <circle cx="80" cy="60" r="46" fill="currentColor" opacity="0.055" />
      <g stroke="currentColor" strokeWidth="0.7" opacity="0.22">
        <path d="M16 16h10M16 16v10M144 16h-10M144 16v10M16 104h10M16 104V94M144 104h-10M144 104V94" />
        <path d="M24 60h112" strokeDasharray="2 6" opacity="0.5" />
        <path d="M80 12v96" strokeDasharray="2 6" opacity="0.35" />
      </g>

      {kind === "shield" && (
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M80 24 108 35v25c0 17-12 29-28 36-16-7-28-19-28-36V35l28-11Z"
            strokeWidth="1.6"
            opacity="0.95"
          />
          <path d="M80 34 99 41v19c0 12-8 21-19 27-11-6-19-15-19-27V41l19-7Z" strokeWidth="0.8" opacity="0.4" />
          <circle cx="80" cy="56" r="7" strokeWidth="1.4" />
          <path d="M80 63v13" strokeWidth="1.6" />
          <g strokeWidth="1" opacity="0.7">
            <path d="M48 92v-6M55 92v-11M62 92v-4M69 92v-9M76 92v-15M83 92v-7M90 92v-12M97 92v-5M104 92v-10M111 92v-6" />
          </g>
          <path d="M44 96h72" strokeWidth="0.8" opacity="0.35" />
        </g>
      )}

      {kind === "server" && (
        <g fill="none" stroke="currentColor" strokeLinecap="round">
          <rect x="48" y="27" width="64" height="18" rx="3" strokeWidth="1.4" />
          <rect x="48" y="51" width="64" height="18" rx="3" strokeWidth="1.4" opacity="0.8" />
          <rect x="48" y="75" width="64" height="18" rx="3" strokeWidth="1.4" opacity="0.6" />
          <g strokeWidth="1.2">
            <circle cx="57" cy="36" r="2" fill="currentColor" stroke="none" />
            <circle cx="57" cy="60" r="2" fill="currentColor" stroke="none" opacity="0.7" />
            <circle cx="57" cy="84" r="2" fill="currentColor" stroke="none" opacity="0.5" />
          </g>
          <g strokeWidth="0.9" opacity="0.55">
            <path d="M68 36h33M68 60h25M68 84h30" strokeDasharray="3 4" />
          </g>
          <path d="M112 36h8v48h-8" strokeWidth="1" opacity="0.5" />
          <path d="M120 60h12" strokeWidth="1" opacity="0.8" />
          <circle cx="136" cy="60" r="3.5" strokeWidth="1.2" />
          <path d="M80 18v9M80 93v9" strokeWidth="0.9" opacity="0.45" />
        </g>
      )}

      {kind === "table" && (
        <g fill="none" stroke="currentColor" strokeLinecap="round">
          <rect x="36" y="28" width="88" height="64" rx="3" strokeWidth="1.3" />
          <path d="M36 43h88M64 43v49M94 43v49M36 64h88M36 82h88" strokeWidth="0.8" opacity="0.5" />
          <path d="M36 43h88" strokeWidth="2.2" opacity="0.8" />
          <g strokeWidth="0.9" opacity="0.55">
            <path d="M43 54h13M43 73h13M43 90h13M71 54h15M71 73h15M101 54h16M101 73h16" />
          </g>
          <circle cx="116" cy="90" r="11" fill="currentColor" opacity="0.08" stroke="none" />
          <path d="m110 90 4 4 8-9" strokeWidth="1.8" />
          <path d="M44 22v6M52 22v6M60 22v6M68 22v6M76 22v6M84 22v6M92 22v6M100 22v6M108 22v6M116 22v6" strokeWidth="0.8" opacity="0.35" />
        </g>
      )}

      {kind === "wave" && (
        <g fill="none" stroke="currentColor" strokeLinecap="round">
          <path d="M24 60h112" strokeWidth="0.8" opacity="0.3" />
          <g strokeWidth="1.6">
            <path d="M30 60v-4M36 60v-10M42 60v-16M48 60v-7M54 60v-22M60 60v-31M66 60v-18M72 60v-38M78 60v-24M84 60v-44M90 60v-29M96 60v-19M102 60v-33M108 60v-14M114 60v-23M120 60v-9M126 60v-15M132 60v-5" />
          </g>
          <g strokeWidth="1.1" opacity="0.45">
            <path d="M30 60v4M36 60v10M42 60v16M48 60v7M54 60v22M60 60v31M66 60v18M72 60v38M78 60v24M84 60v44M90 60v29M96 60v19M102 60v33M108 60v14M114 60v23M120 60v9M126 60v15M132 60v5" />
          </g>
          <path d="M84 12v96" strokeWidth="1.2" opacity="0.75" />
          <path d="m79 18 5-6 5 6M79 102l5 6 5-6" strokeWidth="1" opacity="0.6" />
        </g>
      )}

      {kind === "medical" && (
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <rect x="44" y="30" width="72" height="60" rx="8" strokeWidth="1.3" />
          <path d="M70 46h20v10h10v20H90v10H70V76H60V56h10V46Z" strokeWidth="1.5" />
          <path d="M48 72h14l5-12 7 24 6-30 5 18h27" strokeWidth="1.1" opacity="0.65" />
          <path d="M44 30h72" strokeWidth="2" opacity="0.25" />
          <circle cx="108" cy="42" r="3" strokeWidth="1.1" opacity="0.6" />
          <circle cx="52" cy="82" r="3" strokeWidth="1.1" opacity="0.6" />
        </g>
      )}

      {kind === "orbit" && (
        <g fill="none" stroke="currentColor">
          <circle cx="80" cy="60" r="13" strokeWidth="1.5" />
          <circle cx="80" cy="60" r="4" fill="currentColor" stroke="none" />
          <ellipse cx="80" cy="60" rx="48" ry="20" strokeWidth="0.9" opacity="0.55" transform="rotate(-18 80 60)" />
          <ellipse cx="80" cy="60" rx="48" ry="20" strokeWidth="0.9" opacity="0.35" transform="rotate(52 80 60)" />
          <ellipse cx="80" cy="60" rx="48" ry="20" strokeWidth="0.7" opacity="0.22" transform="rotate(108 80 60)" />
          <circle cx="122" cy="46" r="3.5" fill="currentColor" stroke="none" />
          <circle cx="51" cy="82" r="2.8" fill="currentColor" stroke="none" opacity="0.8" />
          <circle cx="96" cy="95" r="2.2" fill="currentColor" stroke="none" opacity="0.6" />
          <g strokeWidth="0.8" opacity="0.4">
            <path d="M28 60h8M124 60h8M80 14v8M80 98v8" />
          </g>
        </g>
      )}

      {kind === "chart" && (
        <g fill="none" stroke="currentColor" strokeLinecap="round">
          <path d="M32 28v64h96" strokeWidth="1.3" opacity="0.8" />
          <g strokeWidth="0.7" opacity="0.25">
            <path d="M32 44h96M32 60h96M32 76h96M56 28v64M80 28v64M104 28v64" />
          </g>
          <path
            d="m38 82 12-9 9 5 12-16 9 6 13-24 9 10 12-18 9 4"
            strokeWidth="1.8"
          />
          <g strokeWidth="1.2">
            <path d="M50 64v10M62 54v9M74 58v13M86 40v12M98 46v10M110 30v9M122 36v11" />
          </g>
          <g fill="currentColor" stroke="none">
            <circle cx="38" cy="82" r="2" />
            <circle cx="110" cy="30" r="2.4" />
          </g>
          <path d="M110 30 126 20" strokeWidth="0.8" strokeDasharray="2 3" opacity="0.6" />
        </g>
      )}

      <g fill="currentColor" opacity="0.5" fontFamily="var(--font-mono)" fontSize="5" letterSpacing="0.8">
        <text x="16" y="113">SCHEMATIC / {kind.toUpperCase()}</text>
        <text x="144" y="113" textAnchor="end">NOT TO SCALE</text>
      </g>
    </svg>
  );
}
