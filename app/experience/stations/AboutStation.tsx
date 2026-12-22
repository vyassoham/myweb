"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, FileText, GraduationCap, MapPin, Radio } from "lucide-react";
import { PROFILE } from "@/lib/content";
import HoloPanel from "../ui/HoloPanel";
import SectionHeading from "../ui/SectionHeading";
import { GithubIcon, LinkedinIcon, OrcidIcon } from "../ui/Icons";

const PRINCIPLES = [
  {
    index: "01",
    title: "Rigorous foundations",
    body: "Mathematics before models. Understand the mechanism, then build.",
  },
  {
    index: "02",
    title: "Reproducible code",
    body: "Tests, explicit interfaces and results another engineer can rerun.",
  },
  {
    index: "03",
    title: "Software that ships",
    body: "Research earns its value when it becomes something people can use.",
  },
];

export default function AboutStation() {
  return (
    <section
      id="about"
      data-station="about"
      className="exp-station exp-station--left"
      aria-labelledby="about-title"
    >
      <div className="exp-station__inner">
        <div className="exp-station__panel">
          <SectionHeading
            index="01"
            eyebrow="PROFILE"
            title="The operator behind the signal."
            description="A student of intelligence, systems, and the space between them."
            id="about-title"
          />

          <HoloPanel label="OPERATOR / DOSSIER" status="VERIFIED">
            <div className="exp-about">
              <figure className="exp-about__portrait">
                <div className="exp-about__frame">
                  <Image
                    src="/assets/soham-vyas.webp"
                    alt="Portrait of Soham Vyas"
                    width={460}
                    height={460}
                    sizes="(max-width: 768px) 70vw, 260px"
                    className="exp-about__image"
                  />
                  <span className="exp-about__scan" aria-hidden="true" />
                  <span className="exp-about__corner exp-about__corner--tl" aria-hidden="true" />
                  <span className="exp-about__corner exp-about__corner--br" aria-hidden="true" />
                </div>
                <figcaption>
                  <span className="status-dot" aria-hidden="true" />
                  <span>SOHAM VYAS</span>
                  <span className="exp-about__caption-muted">IIT JODHPUR</span>
                </figcaption>
              </figure>

              <div className="exp-about__body">
                <p className="exp-about__lead">{PROFILE.longBio}</p>
                <p className="exp-about__support">
                  My current focus is the overlap between mathematical foundations,
                  applied AI, and systems engineering — from upstream computer algebra
                  to production Python services.
                </p>

                <dl className="exp-facts">
                  <div>
                    <dt>
                      <MapPin size={12} aria-hidden="true" />
                      Base
                    </dt>
                    <dd>{PROFILE.location}</dd>
                  </div>
                  <div>
                    <dt>
                      <GraduationCap size={12} aria-hidden="true" />
                      Studying
                    </dt>
                    <dd>
                      {PROFILE.degree}
                      <a href="https://www.iitj.ac.in/" target="_blank" rel="noopener noreferrer">
                        {PROFILE.universityShort}
                        <ArrowUpRight size={11} aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt>
                      <Radio size={12} aria-hidden="true" />
                      Currently
                    </dt>
                    <dd>
                      SymPy contributor · GSoC 2027 preparation · building in public
                    </dd>
                  </div>
                </dl>

                <div className="exp-about__links">
                  <a
                    className="exp-link"
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GithubIcon width={14} height={14} />
                    GitHub
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                  <a
                    className="exp-link"
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <LinkedinIcon width={14} height={14} />
                    LinkedIn
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                  <a
                    className="exp-link"
                    href={PROFILE.orcid}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <OrcidIcon width={14} height={14} />
                    ORCID
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                  <a
                    className="exp-link"
                    href={PROFILE.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FileText size={14} aria-hidden="true" />
                    Résumé
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </HoloPanel>

          <div className="exp-principles">
            {PRINCIPLES.map((principle) => (
              <article key={principle.index} className="exp-principle">
                <span className="exp-principle__index">{principle.index}</span>
                <h3>{principle.title}</h3>
                <p>{principle.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
