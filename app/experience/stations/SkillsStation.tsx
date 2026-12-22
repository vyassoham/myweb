"use client";

import React from "react";
import {
  Brain,
  Code2,
  Database,
  Server,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { SKILL_GROUPS, type SkillGroup } from "@/lib/content";
import HoloPanel from "../ui/HoloPanel";
import SectionHeading from "../ui/SectionHeading";

const ICONS: Record<SkillGroup["icon"], LucideIcon> = {
  code: Code2,
  database: Database,
  brain: Brain,
  sparkles: Sparkles,
  server: Server,
  wrench: Wrench,
};

const TIER_LABEL: Record<string, string> = {
  core: "Core",
  working: "Working",
  exploring: "Exploring",
};

export default function SkillsStation() {
  const totalSkills = SKILL_GROUPS.reduce((sum, group) => sum + group.skills.length, 0);

  return (
    <section
      id="skills"
      data-station="skills"
      className="exp-station exp-station--left"
      aria-labelledby="skills-title"
    >
      <div className="exp-station__inner">
        <div className="exp-station__panel">
          <SectionHeading
            index="03"
            eyebrow="CAPABILITY"
            title="A stack built in layers."
            description="Six domains, one operating system. Tiers are qualitative signals of depth, not self-scored percentages."
            id="skills-title"
          />

          <div className="exp-skills__meta">
            <span>
              <strong>{String(totalSkills).padStart(2, "0")}</strong> tracked capabilities
            </span>
            <span className="exp-skills__legend">
              <span data-tier="core">
                <i aria-hidden="true" />
                Core
              </span>
              <span data-tier="working">
                <i aria-hidden="true" />
                Working
              </span>
              <span data-tier="exploring">
                <i aria-hidden="true" />
                Exploring
              </span>
            </span>
          </div>

          <div className="exp-skills__grid">
            {SKILL_GROUPS.map((group, groupIndex) => {
              const Icon = ICONS[group.icon];
              return (
                <article key={group.id} className="exp-skill-group">
                  <header className="exp-skill-group__head">
                    <span className="exp-skill-group__icon" aria-hidden="true">
                      <Icon size={16} />
                    </span>
                    <div>
                      <span className="exp-skill-group__index">
                        {String(groupIndex + 1).padStart(2, "0")}
                      </span>
                      <h3>{group.title}</h3>
                    </div>
                    <span className="exp-skill-group__count" aria-label={`${group.skills.length} skills`}>
                      {String(group.skills.length).padStart(2, "0")}
                    </span>
                  </header>
                  <p className="exp-skill-group__desc">{group.description}</p>
                  <ul className="exp-skill-list">
                    {group.skills.map((skill) => (
                      <li
                        key={skill.name}
                        data-tier={skill.tier}
                        aria-label={`${skill.name} — ${TIER_LABEL[skill.tier]} tier`}
                      >
                        <i aria-hidden="true" />
                        <span>{skill.name}</span>
                        <small>{TIER_LABEL[skill.tier]}</small>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <HoloPanel className="exp-skills__note" label="MAINTENANCE NOTE">
            <p>
              This capability map is maintained in <code>lib/content.ts</code>. Add a skill or
              adjust its tier in one place and every station updates. No numerical proficiency
              scores are stored or displayed.
            </p>
          </HoloPanel>
        </div>
      </div>
    </section>
  );
}
