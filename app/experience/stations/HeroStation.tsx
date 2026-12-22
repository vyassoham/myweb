"use client";

import React from "react";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { PROFILE, type StationId } from "@/lib/content";
import Magnetic from "../ui/Magnetic";

type HeroStationProps = {
  onNavigate: (id: StationId) => void;
};

export default function HeroStation({ onNavigate }: HeroStationProps) {
  return (
    <section
      id="home"
      data-station="home"
      className="exp-station exp-station--hero"
      aria-labelledby="hero-title"
    >
      <div className="exp-station__inner exp-hero">
        <div className="exp-hero__copy">
          <div className="exp-kicker exp-hero__kicker">
            <span className="exp-kicker__dot" aria-hidden="true" />
            PORTFOLIO / 2026
            <span className="exp-kicker__sep" aria-hidden="true" />
            <MapPin size={11} aria-hidden="true" />
            JODHPUR, IN
          </div>

          <h1 className="exp-hero__name" id="hero-title">
            <span className="exp-hero__first">SOHAM</span>
            <span className="exp-hero__last">VYAS</span>
          </h1>

          <div className="exp-hero__meta">
            <span>{PROFILE.role}</span>
            <span className="exp-hero__meta-line" aria-hidden="true" />
            <span className="exp-hero__meta-status">
              <i aria-hidden="true" />
              AVAILABLE FOR 2027
            </span>
          </div>

          <p className="exp-hero__headline">{PROFILE.headline}</p>
          <p className="exp-hero__bio">{PROFILE.shortBio}</p>

          <div className="exp-hero__actions">
            <Magnetic>
              <a
                className="exp-btn exp-btn--primary"
                href="#about"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate("about");
                }}
              >
                <span>Enter the facility</span>
                <ArrowDown size={16} aria-hidden="true" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                className="exp-btn exp-btn--ghost"
                href="#projects"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate("projects");
                }}
              >
                <span>View my projects</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </Magnetic>
          </div>

          <dl className="exp-hero__stats" aria-label="Verified GitHub and open-source statistics">
            <div>
              <dt>SymPy PRs merged</dt>
              <dd>
                <strong>{String(PROFILE.stats.sympyPrs).padStart(2, "0")}</strong>
                <span>upstream</span>
              </dd>
            </div>
            <div>
              <dt>Public repositories</dt>
              <dd>
                <strong>{PROFILE.stats.publicRepos}</strong>
                <span>GitHub</span>
              </dd>
            </div>
            <div>
              <dt>Flagship stars</dt>
              <dd>
                <strong>{PROFILE.stats.flagshipStars}</strong>
                <span>Risk Analyzer</span>
              </dd>
            </div>
            <p className="exp-hero__stats-note">Verified {PROFILE.statsAsOf}</p>
          </dl>
        </div>

        <aside className="exp-hero__readout" aria-label="Facility status">
          <div className="exp-hero__readout-head">
            <span>FACILITY / STATUS</span>
            <span className="status-dot" aria-hidden="true" />
          </div>
          <dl>
            <div>
              <dt>OPERATOR</dt>
              <dd>S. VYAS</dd>
            </div>
            <div>
              <dt>DISCIPLINE</dt>
              <dd>DS × AI</dd>
            </div>
            <div>
              <dt>CORE</dt>
              <dd className="is-live">STABLE</dd>
            </div>
            <div>
              <dt>LOCALE</dt>
              <dd>JODHPUR / IST</dd>
            </div>
          </dl>
          <span className="exp-hero__coords" aria-hidden="true">
            26.2389° N<br />
            73.0243° E
          </span>
        </aside>
      </div>

      <a
        className="exp-scroll-cue"
        href="#about"
        onClick={(event) => {
          event.preventDefault();
          onNavigate("about");
        }}
      >
        <span>SCROLL TO DESCEND</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
}
