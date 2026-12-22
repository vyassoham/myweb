"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Send,
} from "lucide-react";
import { PROFILE, SOCIALS, STATIONS, type StationId } from "@/lib/content";
import HoloPanel from "../ui/HoloPanel";
import SectionHeading from "../ui/SectionHeading";
import Magnetic from "../ui/Magnetic";
import { SocialIcon } from "../ui/Icons";

const SUBJECTS = [
  "General / hello",
  "GSoC 2027 / SymPy",
  "AI systems role",
  "Open-source collaboration",
  "Research conversation",
];

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

type Status = {
  kind: "idle" | "ok" | "error" | "copied";
  text: string;
};

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  subject: SUBJECTS[0],
  message: "",
};

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (form.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (form.message.trim().length < 10) {
    errors.message = "A little more detail helps — at least 10 characters.";
  }
  return errors;
}

export default function ContactStation({
  onNavigate,
}: {
  onNavigate: (id: StationId) => void;
}) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle", text: "" });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const draft = useMemo(
    () =>
      [
        `Hi Soham,`,
        "",
        form.message.trim() || "[Your message]",
        "",
        "—",
        form.name.trim() || "[Your name]",
        form.email.trim() || "[Your email]",
      ].join("\n"),
    [form],
  );

  const mailto = useMemo(() => {
    const subject = `${form.subject} — ${form.name.trim() || "Portfolio enquiry"}`;
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(draft)}`;
  }, [draft, form.name, form.subject]);

  const update = (key: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
    if (status.kind === "error") setStatus({ kind: "idle", text: "" });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      setStatus({ kind: "error", text: "Check the highlighted fields and try again." });
      const first = Object.keys(nextErrors)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    window.location.href = mailto;
    setStatus({
      kind: "ok",
      text: "Draft opened in your mail app. Nothing is sent until you press send there.",
    });
  };

  const copyDraft = async () => {
    const text = `To: ${PROFILE.email}\nSubject: ${form.subject} — ${
      form.name.trim() || "Portfolio enquiry"
    }\n\n${draft}`;
    try {
      await navigator.clipboard.writeText(text);
      setStatus({ kind: "copied", text: "Draft copied. Paste it into any email client." });
    } catch {
      setStatus({
        kind: "error",
        text: "Clipboard unavailable. Use “Open mail client” or email hello@soham.lol directly.",
      });
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setStatus({ kind: "error", text: "Clipboard unavailable. The address is hello@soham.lol." });
    }
  };

  return (
    <section
      id="contact"
      data-station="contact"
      className="exp-station exp-station--contact"
      aria-labelledby="contact-title"
    >
      <div className="exp-station__inner exp-contact__inner">
        <SectionHeading
          index="05"
          eyebrow="COMMS"
          title="Open a channel."
          description="For open source, GSoC 2027 mentorship, research conversations, or AI systems work — the door is open."
          id="contact-title"
        />

        <div className="exp-contact__grid">
          <div className="exp-contact__left">
            <HoloPanel label="DIRECT CHANNEL" status="OPEN">
              <div className="exp-contact__email-block">
                <span className="exp-contact__label">EMAIL</span>
                <a className="exp-contact__email" href={`mailto:${PROFILE.email}`}>
                  {PROFILE.email}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
                <button type="button" className="exp-copy" onClick={copyEmail}>
                  {copiedEmail ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                  {copiedEmail ? "Copied" : "Copy address"}
                </button>
              </div>

              <div className="exp-contact__availability">
                <span className="status-dot" aria-hidden="true" />
                <span>{PROFILE.availability}</span>
              </div>

              <ul className="exp-contact__socials">
                {SOCIALS.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel={social.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                    >
                      <SocialIcon icon={social.icon} width={16} height={16} />
                      <span>{social.label}</span>
                      <small>{social.handle}</small>
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="exp-contact__meta">
                <span>{PROFILE.location}</span>
                <span>{PROFILE.timezone}</span>
                <span>No automated reply system.</span>
              </div>
            </HoloPanel>

            <div className="exp-contact__resume">
              <div>
                <span className="exp-contact__label">FULL DOSSIER</span>
                <p>Education, projects and open-source work in one PDF.</p>
              </div>
              <a
                className="exp-btn exp-btn--ghost exp-btn--small"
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

          <HoloPanel className="exp-contact__form-panel" label="MESSAGE COMPOSER" status="MAILTO">
            <form className="exp-form" onSubmit={handleSubmit} noValidate>
              <div className="exp-form__row">
                <div className="exp-field">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(event) => update("name", event.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    placeholder="Ada Lovelace"
                  />
                  {errors.name && (
                    <span className="exp-field__error" id="contact-name-error">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="exp-field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(event) => update("email", event.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <span className="exp-field__error" id="contact-email-error">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="exp-field">
                <label htmlFor="contact-subject">Subject</label>
                <select
                  id="contact-subject"
                  name="subject"
                  value={form.subject}
                  onChange={(event) => update("subject", event.target.value)}
                >
                  {SUBJECTS.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
              </div>

              <div className="exp-field">
                <label htmlFor="contact-message">
                  Message
                  <span>{form.message.trim().length} chars</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  value={form.message}
                  onChange={(event) => update("message", event.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  placeholder="What are you building, and where could I help?"
                />
                {errors.message && (
                  <span className="exp-field__error" id="contact-message-error">
                    {errors.message}
                  </span>
                )}
              </div>

              <div className="exp-form__actions">
                <Magnetic>
                  <button type="submit" className="exp-btn exp-btn--primary">
                    <Send size={15} aria-hidden="true" />
                    Open mail client
                  </button>
                </Magnetic>
                <button type="button" className="exp-btn exp-btn--quiet" onClick={copyDraft}>
                  <Copy size={14} aria-hidden="true" />
                  Copy draft
                </button>
              </div>

              <p className="exp-form__note">
                This is a static site with no backend. The form opens a pre-filled email in your
                mail app; nothing is stored or transmitted by soham.lol.
              </p>

              <p
                className={`exp-form__status${status.kind !== "idle" ? ` is-${status.kind}` : ""}`}
                role="status"
                aria-live="polite"
              >
                {status.text}
              </p>
            </form>
          </HoloPanel>
        </div>

        <footer className="exp-footer">
          <div className="exp-footer__top">
            <div className="exp-footer__wordmark">
              <span>SOHAM</span>
              <span>VYAS</span>
            </div>
            <p className="exp-footer__tagline">
              Exploring intelligence.
              <br />
              Engineering possibilities.
            </p>
            <button type="button" className="exp-footer__top-btn" onClick={() => onNavigate("home")}>
              <ArrowUp size={14} aria-hidden="true" />
              Back to origin
            </button>
          </div>

          <div className="exp-footer__grid">
            <div>
              <p className="exp-footer__label">STATIONS</p>
              <ul>
                {STATIONS.map((station) => (
                  <li key={station.id}>
                    <button type="button" onClick={() => onNavigate(station.id)}>
                      <span>{station.index}</span>
                      {station.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="exp-footer__label">ELSEWHERE</p>
              <ul>
                {SOCIALS.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel={social.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                    >
                      {social.label}
                      <ArrowUpRight size={11} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="exp-footer__label">FULL ARCHIVE</p>
              <ul>
                <li>
                  <a href="/projects/">Projects</a>
                </li>
                <li>
                  <a href="/opensource/">Open source</a>
                </li>
                <li>
                  <a href="/labs/">Labs</a>
                </li>
                <li>
                  <a href="/blog/">Writing</a>
                </li>
                <li>
                  <a href="/about/">About</a>
                </li>
                <li>
                  <a href="/contact/">Contact page</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="exp-footer__bottom">
            <span>© 2026 Soham Vyas. All rights reserved.</span>
            <span>JODHPUR, IN / {PROFILE.timezone}</span>
            <span>BUILT WITH NEXT.JS · THREE.JS · REACT THREE FIBER</span>
          </div>
        </footer>
      </div>
    </section>
  );
}
