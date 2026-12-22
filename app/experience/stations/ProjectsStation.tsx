"use client";

import React, { useState, type CSSProperties } from "react";
import { ArrowUpRight, ChevronDown, Star } from "lucide-react";
import {
  ARCHIVE,
  PROJECTS,
  type Project,
  type ProjectCategory,
} from "@/lib/content";
import HoloPanel from "../ui/HoloPanel";
import SectionHeading from "../ui/SectionHeading";
import ProjectGlyph from "../ui/ProjectGlyph";
import { GithubIcon } from "../ui/Icons";

type Filter = "all" | ProjectCategory;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "systems", label: "Systems" },
  { id: "ai", label: "AI / ML" },
  { id: "data", label: "Data" },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const readoutId = `project-readout-${project.id}`;

  return (
    <article
      className={`exp-project${expanded ? " is-expanded" : ""}`}
      style={{ "--project-accent": project.accent } as CSSProperties}
    >
      <div className="exp-project__top">
        <span className="exp-project__index">{String(index + 1).padStart(2, "0")}</span>
        <span className="exp-project__category">{project.categoryLabel}</span>
        <span className="exp-project__stars" aria-label={`${project.stars} GitHub stars`}>
          <Star size={11} aria-hidden="true" />
          {project.stars}
        </span>
      </div>

      <div className="exp-project__visual">
        <ProjectGlyph kind={project.glyph} accent={project.accent} />
      </div>

      <h3 className="exp-project__title">{project.title}</h3>
      <p className="exp-project__desc">{project.description}</p>

      <ul className="exp-project__tech" aria-label="Technology stack">
        {project.tech.slice(0, 4).map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
        {project.tech.length > 4 && <li>+{project.tech.length - 4}</li>}
      </ul>

      <div className="exp-project__actions">
        <a
          className="exp-project__repo"
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          <GithubIcon width={14} height={14} />
          Repository
          <ArrowUpRight size={12} aria-hidden="true" />
        </a>
        {project.demo && (
          <a
            className="exp-project__demo"
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
          >
            Live demo
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        )}
        <button
          type="button"
          className="exp-project__toggle"
          aria-expanded={expanded}
          aria-controls={readoutId}
          onClick={() => setExpanded((value) => !value)}
        >
          Readout
          <ChevronDown size={14} aria-hidden="true" />
        </button>
      </div>

      {expanded && (
        <div className="exp-project__readout" id={readoutId}>
          <p className="exp-project__readout-label">SYSTEM HIGHLIGHTS</p>
          <ul>
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
          <p className="exp-project__readout-stack">
            <span>STACK</span>
            {project.tech.join(" · ")}
          </p>
        </div>
      )}
    </article>
  );
}

export default function ProjectsStation() {
  const [filter, setFilter] = useState<Filter>("all");
  const filtered = PROJECTS.filter(
    (project) => filter === "all" || project.category === filter,
  );

  return (
    <section
      id="projects"
      data-station="projects"
      className="exp-station exp-station--right exp-station--tall"
      aria-labelledby="projects-title"
    >
      <div className="exp-station__inner">
        <div className="exp-station__panel">
          <SectionHeading
            index="02"
            eyebrow="SYSTEMS"
            title="Built to hold up under pressure."
            description="Seven featured builds across AI security, data quality, speech synthesis, and full-stack products. Live demos are linked only where a public deployment is verified."
            id="projects-title"
          />

          <div className="exp-projects__toolbar">
            <div className="exp-filter" role="group" aria-label="Filter projects by discipline">
              {FILTERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={filter === item.id ? "is-active" : ""}
                  aria-pressed={filter === item.id}
                  onClick={() => setFilter(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <span className="exp-projects__count" aria-live="polite">
              {String(filtered.length).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")} modules
            </span>
          </div>

          <div className="exp-projects__grid">
            {filtered.map((project) => (
              <ProjectCard
                key={`${filter}-${project.id}`}
                project={project}
                index={PROJECTS.indexOf(project)}
              />
            ))}
          </div>

          <HoloPanel
            className="exp-archive"
            label="ARCHIVE / ADDITIONAL BUILDS"
            status={`${String(ARCHIVE.length).padStart(2, "0")} PUBLIC`}
          >
            <ul className="exp-archive__list">
              {ARCHIVE.map((item) => (
                <li key={item.title}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    <span className="exp-archive__title">{item.title}</span>
                    <span className="exp-archive__desc">{item.description}</span>
                    <span className="exp-archive__tech">{item.tech}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="exp-archive__foot">
              <a className="exp-link" href="/projects/">
                Full project index
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
              <a className="exp-link" href="/opensource/">
                Open-source work
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            </div>
          </HoloPanel>
        </div>
      </div>
    </section>
  );
}
