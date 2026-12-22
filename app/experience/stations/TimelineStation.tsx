"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { PROFILE, TIMELINE } from "@/lib/content";
import SectionHeading from "../ui/SectionHeading";

const STATUS_LABEL: Record<string, string> = {
  ongoing: "IN PROGRESS",
  active: "ACTIVE",
  next: "NEXT / 2027",
};

export default function TimelineStation() {
  return (
    <section
      id="timeline"
      data-station="timeline"
      className="exp-station exp-station--right"
      aria-labelledby="timeline-title"
    >
      <div className="exp-station__inner">
        <div className="exp-station__panel">
          <SectionHeading
            index="04"
            eyebrow="TRAJECTORY"
            title="The path so far."
            description="Education, upstream open source, and the next deliberate step — ordered by where the signal is going."
            id="timeline-title"
          />

          <ol className="exp-timeline">
            {TIMELINE.map((entry, index) => (
              <li
                key={`${entry.period}-${entry.title}`}
                className={`exp-timeline__item exp-timeline__item--${entry.status}`}
              >
                <div className="exp-timeline__marker" aria-hidden="true">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>

                <div className="exp-timeline__content">
                  <div className="exp-timeline__meta">
                    <span className="exp-timeline__period">{entry.period}</span>
                    <span className={`exp-status exp-status--${entry.status}`}>
                      {STATUS_LABEL[entry.status]}
                    </span>
                  </div>
                  <h3>{entry.title}</h3>
                  <p className="exp-timeline__org">{entry.org}</p>
                  <p className="exp-timeline__desc">{entry.description}</p>
                  <ul className="exp-timeline__tags" aria-label="Topics">
                    {entry.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  {entry.href && entry.hrefLabel && (
                    <a
                      className="exp-link exp-timeline__link"
                      href={entry.href}
                      target={entry.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel={entry.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                    >
                      {entry.hrefLabel}
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <p className="exp-timeline__note">
            <span className="status-dot" aria-hidden="true" />
            Timeline verified {PROFILE.statsAsOf}. GSoC is a preparation track, not a selection.
          </p>
        </div>
      </div>
    </section>
  );
}
