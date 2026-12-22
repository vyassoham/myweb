# DESIGN.md — Soham Vyas (soham.lol)

> Governing style spec. Save this in the repo; any coding agent should build in
> this style. Distilled from `app/globals.css` + `app/experience/experience.css`
> and reconciled against the OpenDesignMD reference library. Pick **one** style
> and stay consistent; do not introduce a second accent or a second token set.

## Verdict / thesis

**"Swiss precision meets a dark research facility."** Dark-only. Near-black
canvas, light ink, hairline borders, technical monospace metadata, one brand
accent + three functional hues. No light theme. No gradient CTAs. No atmospheric
gradient soup — the WebGL scene provides the depth; chrome stays restrained.

## Color

### Canvas & surfaces (dark elevation ladder, no shadows)
| token | value | use |
|---|---|---|
| `canvas` | `#04050a` | page background |
| `panel` | `rgba(7,9,18,0.78)` / `#080b15` | panels, elevated |
| `surface-1` | `#0d0d14` / `rgba(8,11,21,0.62)` | cards |
| `surface-2` | `#13131e` | hovered/featured cards |
| `hairline` | `rgba(160,175,255,0.13)` | 1px borders |
| `hairline-strong` | `rgba(170,185,255,0.28)` | stronger 1px borders / focus |

### Ink
| token | value |
|---|---|
| `ink` | `#eef0fb` (home) / `#f8fafc` (app) |
| `ink-muted` | `#9ba4c5` / `#94a3b8` |
| `ink-dim` | `#68718f` / `#64748b` |
| `ink-on-accent` | `#ffffff` |

### Accent — roles, not a rainbow
| role | token | value | use ONLY for |
|---|---|---|---|
| brand | `--accent-brand` | `#8b5cf6` | logo, primary CTA, link emphasis, focus accent |
| interactive | `--accent-interactive` | `#22d3ee` | links, technical hints, focus ring, selection |
| status | `--accent-status` | `#34d399` | success/online/verified/test-passing dots |
| highlight | `--accent-highlight` | `#fbbf24` | stars, milestone highlights |
| error | `--accent-error` | `#fb7185` | validation, destructive |

- **One brand accent.** Do not use accent as a section background. Do not pill-round CTAs.
- CTA `button-primary`: solid `--accent-brand`, white text, no gradient. Hover lightens to `#9a6bff`.
- Secondary `button-secondary`: `surface-1`, hairline border, ink text.
- `selection`: `rgba(139,92,246,0.4)`.

## Typography

Families (Next/font, `display: swap`, latin):
- **Display** `Space Grotesk` (`--font-display`) — headings, hero, wordmarks. Weight 500–600. Negative tracking.
- **Body** `Inter` (`--font-sans`) — UI + prose. Weight 400; 500 for emphasis/labels.
- **Mono** `JetBrains Mono` (`--font-mono`) — kickers, metadata, tech, code, badges. 500.

### Type scale (12px floor — no 7–11px real text)
| token | size | line-height | use |
|---|---|---|---|
| `text-xs` | 12px | 1.4 | labels, captions, badges, mono metadata |
| `text-sm` | 13px | 1.5 | small body, card body |
| `text-base` | 15px | 1.6 | body |
| `text-md` | 16px | 1.6 | lead / readable body |
| `text-lg` | 18px | 1.55 | card titles / lead |
| `text-xl` | 20px | 1.3 | h3 |
| `text-2xl` | 24px | 1.2 | h2 |
| `text-3xl` | 32px | 1.1 | stat numbers |
| `display-sm` | clamp(1.5rem,3vw,2.15rem) | 1.05 | section titles |
| `display` | clamp(2rem,3.3vw,3.15rem) | 1.02 | section display |
| `hero` | clamp(3rem,9vw,7.5rem) | 0.92 | hero name |

- Display tracking `-0.02em … -0.045em`. Mono kicker tracking `+0.14em…0.24em`, uppercase.
- **Body never below 15px. Labels never below 12px.**
- `max-width` prose ~60ch. Keep `section-title` ~18ch.

## Spacing — 4px base scale
`1=4, 2=8, 3=12, 4=16, 5=20, 6=24, 7=32, 8=40, 9=48, 10=64, 11=80, 12=96, 13=128`.
- Component padding ~22–28px panels; 24px cards; 8–14px buttons.
- **Station rhythm:** `clamp(96px,12vw,144px)` between sections; container max **1240px**; gutter `clamp(16px,4vw,32px)`.

## Shape
- **Radius scale:** `1=2px, 2=4px, 3=8px, 4=12px, pill=999px`. Sharp/technical. No 16px+ on chrome.
- Buttons `4px`; cards `8px`; panels `4px`; badges `pill`. Hairline 1px. Surface ladder + hairline instead of shadows; inset top highlight `inset 0 1px 0 rgba(255,255,255,0.04)`.

## Layout & responsiveness
- Container 1240px, fluid gutters. Asymmetric where it serves rhythm; rely on grid, not visible rules.
- **Breakpoints:** `1024` (hero/about/contact grids → 1 col; principles 1 col), `768` (forms 1 col; hide HUD nav + rail + scroll-cue; scroll-margin 72px; archive 2-col), `480` (full-width CTAs; footer 1 col). `clamp()` for fluid type. `scroll-margin-top` ~96px / 72px.
- Touch targets ≥44px. `prefers-reduced-motion` honored. `lite` mode + WebGL fallback.

## Motion
- Snappy `cubic-bezier(0.16,1,0.3,1)`. Restrained: entrance reveals + tactile feedback. No gratuitous full-page spins/drags.
- Hover `translateY(-1px)`. Reduced-motion removes pulses/cues. Intro boot <1.2s; returning visitors skip (`localStorage`); always provide Skip.

## Components
- `.section-heading` (`.eyebrow` + `.section-title` + `.section-desc`) leads every section.
- `.holo-panel` (hairline + inset top + `panel-corner` accents + `.panel-head`), `.exp-btn`, `.exp-link`, `.exp-filter`, `.exp-project`, `.exp-skill-group`, `.exp-timeline`, `.exp-form/.exp-field`, `.exp-footer`.
- Status dot (`status-dot`) for live/verified. Semantic `aria` everywhere.

## Accessibility
Semantic landmarks; skip link; `inert` on hidden content; `aria-current`; `aria-pressed`; `aria-invalid`/`aria-describedby`; `aria-live`; visible `focus-visible`; focus trap in modals; `prefers-reduced-motion`; WCAG-AA contrast; `sr`-safe icons (`aria-hidden` + labels). **Dark-only committed**; no custom cursor on the experience page; native cursor preserved on forms.

## Do / Don't (from OpenDesignMD linear.app / evilmartians / landonorris)
**Do** reserve accent scarcely; 4px scales; negative display tracking; hairline surface ladder; 12px min labels / 15–16px body; real product content as protagonist.
**Don't** ship light mode; second accent; gradient CTAs; pill CTAs; shadows on dark; 7–11px text; two token systems; sub-44px touch targets.

## Hygiene
Single token layer (`globals.css` `:root` + `.exp-root` `--exp-*` aliases mapping to it). Keep `_space-test.txt` / scratch files out of `main`. Clean `.agents` artifacts before deploy.
