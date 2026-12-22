"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Compass,
  FileText,
  Menu,
  X,
} from "lucide-react";
import { PROFILE, SOCIALS, STATIONS, type StationId } from "@/lib/content";
import { SohamMark, SocialIcon } from "./ui/Icons";

const SECONDARY_LINKS = [
  { label: "About page", href: "/about/" },
  { label: "Project index", href: "/projects/" },
  { label: "Labs", href: "/labs/" },
  { label: "Open source", href: "/opensource/" },
  { label: "Writing", href: "/blog/" },
  { label: "Contact page", href: "/contact/" },
];

function LocalClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());

    setTime(format());
    const timer = window.setInterval(() => setTime(format()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return <span suppressHydrationWarning>{time || "--:--"} IST</span>;
}

type ExperienceHudProps = {
  active: StationId;
  entered: boolean;
  exploreEnabled: boolean;
  lite: boolean;
  onNavigate: (id: StationId) => void;
  onExplore: () => void;
  onToggleLite: () => void;
};

export default function ExperienceHud({
  active,
  entered,
  exploreEnabled,
  lite,
  onNavigate,
  onExplore,
  onToggleLite,
}: ExperienceHudProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setCompact(window.scrollY > 48);
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    document.body.classList.add("exp-lock-menu");
    const timer = window.setTimeout(() => closeRef.current?.focus(), 40);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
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

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.classList.remove("exp-lock-menu");
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const navigate = (id: StationId) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`exp-hud${compact ? " is-compact" : ""}${entered ? " is-visible" : ""}`}
      >
        <a
          className="exp-hud__brand"
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            navigate("home");
          }}
          aria-label="Soham Vyas — go to origin station"
        >
          <SohamMark className="exp-hud__mark" />
          <span className="exp-hud__brand-text">
            <strong>SOHAM VYAS</strong>
            <small>RESEARCH FACILITY / 01</small>
          </span>
        </a>

        <nav className="exp-hud__nav" aria-label="Portfolio stations">
          {STATIONS.filter((station) => station.id !== "home").map((station) => (
            <a
              key={station.id}
              href={`#${station.id}`}
              className={active === station.id ? "is-active" : ""}
              aria-current={active === station.id ? "true" : undefined}
              onClick={(event) => {
                event.preventDefault();
                navigate(station.id);
              }}
            >
              <span>{station.index}</span>
              {station.short}
            </a>
          ))}
        </nav>

        <div className="exp-hud__actions">
          <span className="exp-hud__status" title={`${PROFILE.location} — ${PROFILE.timezone}`}>
            <i aria-hidden="true" />
            {lite ? "LITE" : "ONLINE"}
          </span>

          <button
            type="button"
            className="exp-hud__explore"
            onClick={onExplore}
            disabled={!exploreEnabled}
            title={
              exploreEnabled
                ? "Explore the facility in first person"
                : "3D exploration is unavailable in this mode"
            }
          >
            <Compass size={14} aria-hidden="true" />
            <span>Explore</span>
          </button>

          <button
            type="button"
            className="exp-hud__menu-btn"
            aria-label="Open facility menu"
            aria-expanded={menuOpen}
            aria-controls="exp-menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={18} aria-hidden="true" />
          </button>
        </div>
      </header>

      <nav className="exp-rail" aria-label="Station index">
        <span className="exp-rail__line" aria-hidden="true" />
        {STATIONS.map((station) => (
          <button
            key={station.id}
            type="button"
            className={active === station.id ? "is-active" : ""}
            onClick={() => navigate(station.id)}
            aria-label={`Go to ${station.label} station`}
            aria-current={active === station.id ? "true" : undefined}
          >
            <span className="exp-rail__index">{station.index}</span>
            <span className="exp-rail__dot" aria-hidden="true" />
            <span className="exp-rail__label">{station.label}</span>
          </button>
        ))}
      </nav>

      {menuOpen && (
        <div className="exp-menu" id="exp-menu" role="dialog" aria-modal="true" aria-label="Facility menu">
          <div className="exp-menu__backdrop" aria-hidden="true" onClick={() => setMenuOpen(false)} />
          <div className="exp-menu__panel" ref={panelRef}>
            <div className="exp-menu__head">
              <div>
                <span className="exp-kicker">FACILITY INDEX</span>
                <p className="exp-menu__title">Navigate the world.</p>
              </div>
              <button
                ref={closeRef}
                type="button"
                className="exp-icon-btn"
                onClick={() => setMenuOpen(false)}
                aria-label="Close facility menu"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="exp-menu__body">
              <nav className="exp-menu__nav" aria-label="Menu stations">
                {STATIONS.map((station) => (
                  <a
                    key={station.id}
                    href={`#${station.id}`}
                    className={active === station.id ? "is-active" : ""}
                    onClick={(event) => {
                      event.preventDefault();
                      navigate(station.id);
                    }}
                  >
                    <span className="exp-menu__index">{station.index}</span>
                    <span className="exp-menu__label">{station.label}</span>
                    <span className="exp-menu__code">{station.code}</span>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </a>
                ))}
              </nav>

              <aside className="exp-menu__aside">
                <div>
                  <p className="exp-menu__aside-label">DIRECT CHANNELS</p>
                  <ul className="exp-menu__socials">
                    {SOCIALS.map((social) => (
                      <li key={social.label}>
                        <a
                          href={social.href}
                          target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                          rel={social.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                        >
                          <SocialIcon icon={social.icon} width={15} height={15} />
                          <span>{social.label}</span>
                          <small>{social.handle}</small>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="exp-menu__aside-block">
                  <p className="exp-menu__aside-label">ARCHIVE & PAGES</p>
                  <ul className="exp-menu__pages">
                    {SECONDARY_LINKS.map((link) => (
                      <li key={link.href}>
                        <a href={link.href}>
                          {link.label}
                          <ArrowUpRight size={12} aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="exp-menu__aside-actions">
                  <a className="exp-btn exp-btn--small" href={PROFILE.resume} target="_blank" rel="noopener noreferrer">
                    <FileText size={14} aria-hidden="true" />
                    Résumé
                  </a>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={lite}
                    className="exp-switch"
                    onClick={onToggleLite}
                  >
                    <span className="exp-switch__track" aria-hidden="true">
                      <span />
                    </span>
                    <span className="exp-switch__text">
                      Lite mode
                      <small>{lite ? "CSS fallback active" : "WebGL scene active"}</small>
                    </span>
                  </button>
                </div>
              </aside>
            </div>

            <footer className="exp-menu__foot">
              <span>
                <LocalClock /> / {PROFILE.location}
              </span>
              <span>{PROFILE.availability}</span>
            </footer>
          </div>
        </div>
      )}
    </>
  );
}
