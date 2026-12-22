import React from "react";

type IconProps = React.SVGProps<SVGSVGElement>;

export function GithubIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

export function LinkedinIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function XIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function OrcidIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 18.208H5.51V8.797h1.859v9.411zM6.44 7.531a1.08 1.08 0 110-2.16 1.08 1.08 0 010 2.16zm12.223 10.677h-1.859v-4.791c0-1.143-.02-2.613-1.592-2.613-1.594 0-1.838 1.245-1.838 2.531v4.873H11.5V8.797h1.784v1.286h.025c.248-.47.854-1.286 2.358-1.286 2.523 0 2.988 1.66 2.988 3.819v5.592z" />
    </svg>
  );
}

export function LinkIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M10 13a5 5 0 007.07 0l2.12-2.12a5 5 0 00-7.07-7.07L10.7 5.23" />
      <path d="M14 11a5 5 0 00-7.07 0L4.8 13.12a5 5 0 007.07 7.07l1.42-1.42" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
    </svg>
  );
}

export function SohamMark(props: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" {...props}>
      <path
        d="M24 2.5 43 13v22L24 45.5 5 35V13L24 2.5Z"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.55"
      />
      <path
        d="M24 8.5 37.5 16v16L24 39.5 10.5 32V16L24 8.5Z"
        stroke="currentColor"
        strokeWidth="0.6"
        opacity="0.25"
      />
      <path
        d="M31.4 16.6c-1.5-1.4-3.7-2.2-6.2-2.2-4.1 0-7 2-7 5.1 0 2.8 2.1 4.2 6.1 5.1 3.2.7 4.2 1.2 4.2 2.5 0 1.5-1.4 2.4-3.7 2.4-2.4 0-4.4-.9-6-2.5l-2.3 2.8c1.9 2 4.7 3.1 8.1 3.1 4.3 0 7.3-2.1 7.3-5.6 0-3.1-2-4.6-6.4-5.5-3.1-.7-4-1.1-4-2.3 0-1.2 1.2-2 3.3-2 1.9 0 3.5.6 4.8 1.7l1.8-2.6Z"
        fill="currentColor"
      />
      <circle cx="24" cy="24" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function SocialIcon({
  icon,
  ...props
}: IconProps & { icon: "github" | "linkedin" | "x" | "mail" | "orcid" | "link" }) {
  if (icon === "github") return <GithubIcon {...props} />;
  if (icon === "linkedin") return <LinkedinIcon {...props} />;
  if (icon === "x") return <XIcon {...props} />;
  if (icon === "mail") return <MailIcon {...props} />;
  if (icon === "orcid") return <OrcidIcon {...props} />;
  return <LinkIcon {...props} />;
}
