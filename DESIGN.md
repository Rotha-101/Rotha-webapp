---
version: "2.0"
name: Rotha Primer (chearotha.dev)
target: Tailwind CSS v4
description: The Rotha Primer design system for chearotha.dev — crisp 1px bordered boxes, layered neutral canvases (light + dark parity via CSS custom properties in src/design/primer.css), a system-font stack (+ Kantumruy Pro for Khmer), one green primary action per view, blue links and focus outlines, and a 4px grid with a 6px standard radius. The executable copy is src/design/tokens.ts, and the typography/components key sets below are machine-checked against it by scripts/check-tokens.mjs.

colors:
  canvas: bg-canvas
  canvas-subtle: bg-canvas-subtle
  canvas-inset: bg-canvas-inset
  overlay: bg-overlay
  ink: fg-default
  muted: fg-muted
  subtle: fg-subtle
  on-emphasis: fg-on-emphasis
  hairline: border-default
  hairline-muted: border-muted
  hairline-strong: border-emphasis
  accent: accent-fg
  accent-emphasis: accent-emphasis
  primary: btn-primary-bg
  success: success-fg
  attention: attention-fg
  danger: danger-fg
  done: done-fg

typography:
  display-xl: "font-sans text-title-lg sm:text-display font-semibold"
  display-lg: "font-sans text-title-lg sm:text-display font-semibold"
  display-md: "font-sans text-title-lg font-semibold"
  display-sm: "font-sans text-title-md font-semibold"
  title-lg: "text-title-md font-semibold"
  title-md: "text-title-card font-semibold"
  title-sm: "text-title-sm font-semibold"
  body-md: "text-body"
  body-sm: "text-body"
  caption: "text-caption font-medium"
  code: "font-mono text-xs leading-5"
  button: "text-body font-medium"
  nav-link: "text-body font-medium"

rounded:
  sm: radius-sm (3px)
  md: radius-md (6px default)
  lg: radius-lg (12px dialogs/media)
  pill: radius-full

spacing:
  band: 16
  band-compact: 12
  card: 4
  gutter: 6
  footer-gap: 10

components:
  button-primary: "h-8 px-3 rounded-md border border-btn-primary-border bg-btn-primary text-fg-on-emphasis text-sm font-medium shadow-xs hover:bg-btn-primary-hover active:bg-btn-primary-active transition-colors cursor-pointer"
  button-secondary: "h-8 px-3 rounded-md border border-btn-border bg-btn text-fg text-sm font-medium shadow-xs hover:bg-btn-hover active:bg-btn-active transition-colors cursor-pointer"
  button-icon-circular: "size-8 rounded-md border border-btn-border bg-btn text-fg-muted hover:bg-btn-hover hover:text-fg flex items-center justify-center transition-colors cursor-pointer"
  button-text-link: "bg-transparent text-accent hover:underline underline-offset-2 text-sm font-medium transition-colors cursor-pointer"
  text-link: "bg-transparent text-accent hover:underline underline-offset-2 text-sm font-normal transition-colors"
  top-nav: "bg-header text-fg border-b border-line text-sm h-16"
  nav-pill-group: "flex gap-1"
  feature-card: "bg-canvas text-fg border border-line rounded-lg p-5 transition-all duration-200 hover:border-line-strong"
  feature-icon-card: "bg-canvas text-fg border border-line rounded-lg p-5 hover:border-line-strong hover:shadow-sm transition-all duration-200"
  category-tab: "h-8 px-2 rounded-md text-sm text-fg hover:bg-hover transition-colors"
  avatar-circle: "bg-canvas-subtle text-fg border border-line size-8 rounded-full font-semibold text-sm flex items-center justify-center"
  badge-pill: "inline-flex items-center h-6 px-2.5 rounded-full border border-line bg-canvas-subtle text-caption font-medium text-fg-muted"
  footer: "bg-canvas-subtle text-fg-muted border-t border-line text-sm py-10"
---

## Overview

chearotha.dev is built on **Rotha Primer**: white or dark neutral surfaces separated by 1px `border-default` hairlines, a system-font stack (plus `Kantumruy Pro` for Khmer), **one green primary CTA per view**, blue for links and focus outlines, and a 4px grid with a 6px default radius. Light and dark themes share semantic CSS custom properties in `src/design/primer.css`, mapped into Tailwind v4 `@theme inline` tokens in `src/app/globals.css`.

## Colour

Tokens are semantic and themed (`:root` light first, `.dark` / `[data-theme="dark"]` second). Components reference semantic Tailwind utilities (`bg-canvas`, `text-fg-muted`, `border-line`, `bg-btn-primary`, etc.) rather than literal colours or `dark:` twins.

### Roles

- **Canvas** — `bg-canvas`, `bg-canvas-subtle` (headers, table heads, alternating bands), `bg-canvas-inset` (code, terminal, admin canvas), `bg-overlay` (dialogs, menus, toasts).
- **Text** — `fg-default`, `fg-muted`, `fg-subtle` (placeholders and disabled labels only), `fg-on-emphasis`.
- **Lines** — `border-default` (1px everywhere), `border-muted` (inner Box dividers), `border-emphasis` (hover borders and checkbox rims).
- **Accent** — `accent-fg` and `accent-emphasis` (links, focus ring `focus-outline`, current-page underline, checked controls, info Flash).
- **Status** — `success-*`, `attention-*`, `danger-*`, `done-*` (`-fg`, `-emphasis`, `-muted`, `-subtle`). Never colour alone: errors pair text with Octicons, `aria-invalid`, and `aria-describedby`.
- **Buttons** — `btn-primary-*` (green CTA, one per view), `btn-*` (default controls), `btn-danger-*` (destructive actions).

### Measured contrast rules (Rotha Primer)

Every token pair meets WCAG 2.1 AA (4.5:1+ normal text, 3:1+ UI borders/rings) against `bg-canvas` unless noted; the legacy `gray-500` bans are obsolete because `fg-muted` passes on every surface in both themes:

- **Light:** `fg-default` **15.8:1** · `fg-muted` **6.1:1** (**5.7:1** on `bg-canvas-subtle`) · `accent-fg` **5.2:1** · `danger-fg` **5.2:1** · `fg-on-emphasis` on `btn-primary-bg` **4.5:1** · non-text `border-emphasis` **3.5:1** · `focus-outline` **5.2:1**.
- **Dark:** `fg-default` **17.4:1** · `fg-muted` **6.5:1** (**5.9:1** on `bg-canvas-subtle`) · `accent-fg` **6.1:1** · `danger-fg` **5.7:1** · `fg-on-emphasis` on `btn-primary-bg` **4.6:1** · non-text `border-emphasis` **3.6:1** · `focus-outline` **4.1:1**.
- **Status pairs:** every status `-fg` (`success-fg`, `attention-fg`, `danger-fg`, `done-fg`) on its own `-subtle` fill passes 4.5:1+ in both themes.

## Typography

- **Sans:** `-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"`.
- **Mono:** `ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace`.
- **Khmer:** `"Kantumruy Pro"` (`next/font/google`, `preload: false`), applied under `html[lang="km"]`.
- **Weights & case:** `600` (`font-semibold`) is the heaviest weight; sentence case is used across headings, labels, and badges.

### The ladder

The 13 `typography` tokens in the front matter are the complete type system, driven by named `@theme` font sizes in `globals.css` (`display` 40/48, `title-lg` 32/40, `title-md` 20/28, `title-sm` 16/24, `body` 14/20, `caption` 12/16).

## Layout & band rhythm

- **Container:** `max-w-7xl` (1280px) with `px-4 sm:px-6`.
- **4px grid:** `space-4` · `space-8` · `space-12` · `space-16` · `space-20` · `space-24` · `space-32` · `space-40` · `space-48` · `space-64`.
- **Band padding:** `py-12 sm:py-16` (`band-padding`); `py-8 sm:py-12` (`band-padding-compact`). Alternating `bg-canvas` and `bg-canvas-subtle` bands keep consecutive bands visually distinct.

### The six layout tokens

Only the responsive collapses this spec names are tokenised in `layout`: `hero-grid`, `hero-col-content`, `hero-col-mockup`, `feature-grid-3`, `feature-grid-2`, and `footer-grid`.

## Radius & elevation

- **`radius-sm` (3px):** checkboxes, inline code, inline focus outlines.
- **`radius-md` (6px default):** buttons, inputs, Boxes, Flash, menus, browser/table frames (`rounded-md`).
- **`radius-lg` (12px):** Dialogs and large media frames (`rounded-lg`).
- **`radius-full`:** status Labels, CounterLabels, avatars.

Flat by default: cards at rest carry a 1px `border-default` border and no shadow. Hover lift on public project cards uses at most `shadow-sm`; floating menus/toasts use `shadow-md`; dialogs use `shadow-lg`; full-screen sheets use `shadow-overlay`. In dark mode floating shadows pair with a 1px `border-default` ring.

## Components

Class strings live in the front matter above and in `src/design/tokens.ts` — the body of this spec references keys and never re-quotes strings, so there is exactly one copy to drift.

### Header

Sticky `top-nav` (white, `h-16`) with a `hairline-bottom`. Left: the wordmark (`wordmark` — display face at `font-semibold`, the one non-bold display use, because at 18px bold Bricolage reads clenched). Center, from `md:`: `nav-pill-group` — a `gray-50` `rounded-full` wrapper holding `category-tab` links (Services, Work, About, Experience, Testimonials). Right: CV `button-text-link` (from `lg:`) and the primary CTA (from `md:`).

The "current section" highlight is not a class: each band publishes a CSS view timeline and the matching label runs the `nav-current` colour animation in `globals.css` (with a `:target` fallback for engines without scroll timelines). Hover ink comes from `category-tab-hover`.

### Hero & terminal

7/5 split (`hero-grid`). Content column: avatar + `badge-pill` eyebrow, the `display-xl` h1 (with the waving 👋, see Motion), `hero-subhead` (the only 18px-normal-muted text in the system — no ladder token is 18px + normal + muted), primary + secondary buttons, location row, availability row (`availability-dot` emerald with an `animate-ping` ring while available, `availability-dot-muted` grey otherwise), social icons.

The mockup column is `terminal-frame` — the site's second dark surface and the hero's brand artifact: a CLI transcript typed out character by character. It reuses the footer's surface family: `neutral-950` ground, `zinc-400` soft text, `white/10` hairline bar, borderless. Line tones: commands `white`, status/glyphs `emerald-400`. The three bar dots are monochrome `white/15`, not traffic-light colours — decoration must not compete with the page's single accent. The §Colour dark-surface rules apply verbatim: no `gray-500`-based token may appear inside it.

The trust bar closes the hero band under a `hairline-top`: `trust-caption` (12px uppercase, `gray-700` per the contrast floor) over six client logos. The three `client-logo*` heights (20/24/28px) were set by rendering every mark at a common height, measuring its wordmark ink, and scaling to a shared 70% cap — the step is stored per mark in `TRUST_BAR.marks`, not derived at render time. **Change one height and re-measure all three.**

### Buttons & links

Four button variants, all from the `Button` primitive: `button-primary`, `button-secondary`, `button-icon-circular`, `button-text-link`. Interactive states are **prefixed delta keys**, not separate full recipes: `button-primary-hover` (`neutral-800`), `button-primary-press` (`neutral-700`), `button-secondary-hover` (`gray-50` fill + `gray-300` border), `button-disabled`. The primary ladder exists because hover occupies the old press colour — see §Interaction states.

Touch targets: `button-icon-circular` is 36px and reserved for non-tappable/compact contexts; anything actually tappable uses `button-icon-touch` (`size-11`, 44px — the WCAG minimum). The copy buttons in Contact are the live consumer.

Inline links: `text-link` (via the `Link` primitive) for prose links; `contact-link` adds a **permanent** `underline underline-offset-4` — a link distinguished from surrounding body copy by colour alone fails WCAG 1.4.1 (Use of Colour), so the underline never moves to hover-only. Hover adds a colour shift on top (`link-hover`); it never carries the distinction by itself.

### Cards

Two card surfaces, one primitive (`Card`):

- **muted** = `feature-card` — `neutral-100`, no border, `p-8`. Services capabilities, stack groups, testimonials, the contact CTA.
- **outlined** = `feature-icon-card` — white, `gray-200` border, `p-6`. Project cards, experience rows.

Padding variants ride `className` and win via `twMerge`: **the testimonial card is the muted surface at `p-6`; the contact CTA card is the muted surface at `p-12`.** Grey cards signal editorial claims; white outlined cards signal artifacts (real screenshots, real dates).

Meta text on cards follows the §Colour rule: `card-meta` (`gray-500`) only on white cards; on `neutral-100` use `body-sm` with its `gray-700` default.

### Browser frame

Project screenshots sit inside `browser-frame` — fake, `aria-hidden` browser chrome: `rounded-lg` `gray-200` border, `h-9` `gray-50` bar with three `gray-300` dots, and a mono URL pill (`browser-frame-url`, `gray-700` per the 12px floor). The frame is the "this is a real shipped product" signal; screenshots stay 16:9.

### Badges, avatars, logos, dates

- `badge-pill` — section eyebrows and project stack chips.
- `avatar-circle` — `size-9` circle: photo, or initials over one of the four measured `avatar-tone-*` fills.
- `tech-logo*` — three height tiers (24/32/40px against the fixed 40px `tech-logo-slot`) assigned by aspect ratio, because a single height makes wide marks read ~85% larger than tall ones (apparent size ≈ √(width × height)). The tiers were measured together — **change one and re-measure all four.**
- `company-logo` — experience wordmarks in a fixed 128×40 `object-contain object-left` box, so a 4.4:1 wordmark doesn't render at twice the width of its neighbours.
- `date-range` — `tabular-nums` so the three right-aligned experience date columns align digit-for-digit; `gray-700` because a tenure is information, not fine print.

### Footer family

`footer` is the page's full stop: `neutral-950`, `zinc-400` body, `py-16`, on the 4-column `footer-grid`. Inside it: `wordmark-dark`, `footer-heading` (white), `footer-link` + `footer-link-hover` (`zinc-100`), `footer-divider` (`white/10`) above the copyright line, and `availability-pill-dark` — a `neutral-900` pill that deliberately sets no text colour, inheriting the footer's `zinc-400` so its label can set its own tone.

### Mobile sheet

Below `md:` the nav is a native `<dialog>` bottom sheet (no React open state). Its backdrop is `sheet-backdrop` (`neutral-950/40` — a `::backdrop` inherits nothing, so its colour can only live here). The sheet reuses `category-tab` for links and the standard primary/secondary buttons for actions.

### Focus & skip

The spec documents focus states because keyboard users need them: `focus-ring` (2px `neutral-900` outline, offset 2) on light surfaces, `focus-ring-dark` (white) on dark, `focus-ring-inline` (adds `rounded-sm`; a caller's own radius wins via `twMerge`) on inline links. `skip-link` is the sr-only-until-focused jump to `#main`.

## Motion

All motion is CSS — keyframes and utilities in `globals.css`, applied behind `motion-safe:`; a global reduced-motion kill switch zeroes durations (including the FAQ's `::details-content` slide).

| Animation | Consumer | Notes |
|---|---|---|
| `wave` | Hero 👋 | Runs 3× on load, replays on hover; `wave-origin` pivots at the wrist (70%/70%), not the glyph centre |
| `typewriter-*` | Terminal lines | Per-line reveal: width animates 0 → `chars × 1ch` with `steps(chars)`, driven by `--typewriter-delay/duration/steps` custom properties `TerminalFrame` sets inline. `backwards` fill (not `both`) on purpose: Geist Mono loads `preload: false`, and a persisted end width would freeze a `ch` value snapshotted against the fallback font |
| `terminal-blink` | Terminal cursor | `step-end` — the hard on/off is what reads as a cursor |
| `icon-pop` | Copy button ✓ | Overshoots to 1.15 before settling; a plain scale-to-1 reads as a fade, not a confirmation |
| `animate-ping` (built-in) | Availability dot | Only while available |
| `::details-content` transition | FAQ accordion | `interpolate-size: allow-keywords`; Chromium animates, elsewhere it snaps — acceptable degradation |
| `nav-current` | Header labels | Scroll-driven view-timeline scroll-spy; `:target` fallback for Firefox / reduced motion |

Reserve keyframes — defined in `@theme`, unreferenced by any TSX: `sheet-in`, `sheet-out`, `fade-out`, `marquee` (the mobile sheet uses discrete transitions instead; there is no marquee). `fade-in` looks unreferenced too but is consumed inside the typewriter utilities.

## Interaction states

Hover feedback follows three hard rules:

1. **Colour (or opacity) shifts only.** No `hover:scale-*`, no `hover:-translate-*`, no `hover:shadow-*`. Nothing moves, lifts, or grows.
2. **Every hover token carries its own `transition-colors`.** The reduced-motion kill switch zeroes the transition; Tailwind v4 gates `hover:` behind `@media (hover: hover)`, so touch devices never see a stuck state.
3. **Hover never carries meaning alone.** Underlines that distinguish links stay permanent; hover only reinforces.

| Key | Consumers |
|---|---|
| `button-primary-hover` | Primary buttons |
| `button-secondary-hover` | Secondary + icon buttons |
| `link-hover` | Nav/inline links, text-link buttons, social icons (light) |
| `category-tab-hover` | Header nav pills |
| `footer-link-hover` | Footer links, social icons (dark) |
| `wordmark-hover` | Header wordmark — opacity, not colour: it is already ink-black, and a grey step would read as a weight change |

Because hover took `neutral-800`, press moved one step further down the ladder: rest `900` → hover `800` → press `700`. The copy button's `icon-pop` is a state-change confirmation, not a hover — same feedback budget, different trigger.

## Accessibility rules

The consolidated hard rules, each grounded in a measurement or WCAG criterion above:

- `gray-500` only on white, never below `text-sm`, never on dark surfaces (§Colour).
- Muted terminal/footer text is `zinc-400`; the accent on dark is `emerald-400`, not 500.
- Tappable targets are ≥ 44px (`button-icon-touch`, social links, trust-bar links); the 36px `button-icon-circular` is for non-tappable/compact contexts only.
- Links inside body copy carry a permanent underline (WCAG 1.4.1).
- Every focusable element gets a visible `focus-visible` outline from the `focus-ring` family; the page starts with `skip-link`.
- `colorScheme` stays `light` — the two dark surfaces are content, not a theme.

## Do / Don't

**Do**

- Keep the action layer monochrome: `neutral-900` buttons, `neutral-900` ink.
- Put every display headline in `font-display font-bold`; body in `font-sans`. Bigger before bolder.
- Alternate band surfaces; end with the dark footer.
- Show real artifacts — screenshots in browser frames, real dates, real logos — instead of decoration.
- Measure contrast before introducing any new tone/surface pair; record the ratio in `tokens.ts`.

**Don't**

- Don't add a third dark surface, or accent colour on any CTA.
- Don't use `font-extrabold`/`font-black` or `tracking-tighter` anywhere.
- Don't exceed `rounded-2xl` or `shadow-md`.
- Don't put two same-surface bands in a row.
- Don't move, lift, or grow anything on hover.
- Don't hand-write colour/type/radius/shadow/border utilities in sections or data-display files, and never write hex, `oklch()`, or arbitrary values (`p-[13px]`) anywhere in `src/` — `check-tokens` fails the build.

## Responsive behavior

Tailwind's default breakpoints, unmodified.

| Range | What changes |
|---|---|
| < `md` | Header collapses to the dialog sheet; hero stacks (content first, terminal below); all grids 1-up; footer single column |
| ≥ `md` | Pill nav + CTA appear; `feature-grid-3` → 2-up, `feature-grid-2` → 2-up; hero still stacked; footer 2-col |
| ≥ `lg` | Hero 7/5 split; 3-up grids complete; CV link appears; footer 4-col |
| ≥ `xl` | Content scales to `max-w-7xl` (1280px), scaling smoothly up to `max-w-screen-2xl` (1536px) on `2xl` displays |

Display type never changes at call sites — the ladder lives inside `typographyResponsive`. Images are static imports; `ProjectCard` requires an explicit `sizes` (only the layout knows the slot); screenshots keep 16:9; avatars stay circles.

## Admin surfaces

The CMS at `/admin` is the same system, not a second one — same faces, ladder, action colours, hairlines and radii, and the same token contract (`check-tokens` scans `src/components/admin/**` and `src/app/admin/**`).

- **Canvas & panels** — the soft `gray-50` canvas (`admin-canvas`) with white, `gray-200`-bordered `rounded-xl` panels (`admin-panel`): the outlined-card rule. No grey card ever sits on the grey canvas.
- **Shell** — a white sidebar (`admin-sidebar`) with the `wordmark` and grouped nav links (`admin-nav-link`; active = `neutral-100` fill, the category-tab idea at sidebar scale), a white top bar (`admin-topbar`). Below `lg` the nav collapses into a native `<details>` — no JavaScript, like the public FAQ.
- **Forms** — 44px controls (`input`, `select`, `textarea`, `checkbox` tinted with `accent-neutral-900`) at `text-base` (stops iOS zoom), `label` in ink semibold, hints in `field-hint` (white surfaces only — the `gray-500` rule), errors in `field-error` under their field plus one focusable `error-summary` above the form. Live `n/max` counters (`char-count`) where a limit is visible on the site, e.g. the 32-cell terminal lines (`input-mono`).
- **Dialogs & toasts** — native `<dialog>` (`dialog`, `rounded-2xl` + `shadow-md`, the elevation ceiling) over the existing `sheet-backdrop`; Cancel is focused first. Toasts (`toast`) are white bordered cards with `shadow-md`; the success icon is the only emerald in the admin (`toast-icon-success`), the error icon `red-700`.
- **Buttons** — `button-primary` saves, `button-secondary` for everything reversible, `button-danger` only inside a confirmation dialog or a page's delete panel. Hovers stay colour-only.
- **Images** — thumbnails sit in `thumb` (contain-fit on `gray-50`); the picker marks the chosen one with `thumb-selected` and draws the hidden radio's focus ring on the image (`thumb-focus`).

## Iteration guide

1. **Restyle** = edit class strings in `tokens.ts`. **Typeface change** = edit the loaders in `src/app/fonts.ts` (the three `--font-*` lines in `globals.css` are aliases of them). Then `npm run verify`.
2. **The check-tokens contract:** the front matter's `typography:` and `components:` blocks must open this file and mirror the `tokens.ts` exports key-for-key — keys exactly 2-space indented, block headers at column 0. Values aren't diffed, but keep them byte-identical to `tokens.ts`: the script detects renames by matching values, and a drifted copy disarms that. `typographyResponsive` must expose exactly the `typography` key set. `overrides` and `layout` are not machine-checked.
3. **Adding or removing a key** = edit `tokens.ts` and this front matter in the same change.
4. The body of this spec references token keys and never repeats class strings — keep it that way; a second copy is a copy that drifts.
5. When a value needs a why (a ratio, a calibration, a browser quirk), the why lives as a comment next to the value in `tokens.ts`.

## Appendix — overrides & layout index

Purpose index for the keys outside the machine-checked maps. Class strings and their rationale comments live in `src/design/tokens.ts`.

### `overrides` (112)

**Bands & shell** — `band-canvas` / `band-soft` / `band-dark` band surfaces · `band-padding` / `band-padding-compact` band rhythm · `container` the 1280px page column.

**Text roles** — `text-ink` / `text-body` / `text-muted` / `text-on-dark` / `text-on-dark-soft` the colour roles as classes (so `Text` never hard-codes one) · `wordmark` / `wordmark-dark` header/footer brand marks · `caption-muted` 12px meta at the `gray-700` floor · `trust-wordmark` / `trust-caption` trust-bar text · `hero-subhead` the 18px muted subhead · `card-meta` white-card meta (see §Colour) · `date-range` tabular-nums tenure columns · `contact-link` permanently underlined contact links.

**Interaction deltas** — `button-primary-hover` / `button-primary-press` / `button-secondary-hover` / `button-disabled` button states · `link-hover` / `category-tab-hover` / `footer-link-hover` / `wordmark-hover` link states · `control-radius` the control radius as a standalone key (FAQ summary outline).

**Focus & touch** — `focus-ring` / `focus-ring-dark` / `focus-ring-inline` visible focus · `skip-link` skip to content · `button-icon-touch` the 44px tappable icon button.

**Hairlines & chrome** — `hairline-top` / `hairline-bottom` light dividers · `browser-frame` / `browser-frame-bar` / `browser-frame-dot` / `browser-frame-url` project-card chrome · `sheet-backdrop` mobile dialog backdrop · `photo-frame` rounded-2xl clip for the about photo.

**Footer & availability** — `footer-divider` / `footer-heading` / `footer-link` footer internals · `availability-pill-dark` the footer pill · `availability-dot` / `availability-dot-muted` status dots.

**Avatars & logos** — `avatar-tone-orange` / `-pink` / `-violet` / `-emerald` measured initial-chip fills · `tech-logo` / `tech-logo-wide` / `tech-logo-narrow` / `tech-logo-slot` the stack-logo calibration set · `client-logo` / `client-logo-sm` / `client-logo-lg` / `client-logo-slot` the trust-bar calibration set · `company-logo` experience wordmark box.

**Admin** — `admin-canvas` / `admin-panel` / `admin-sidebar` / `admin-topbar` / `admin-nav-heading` / `admin-nav-link` / `admin-nav-link-active` / `admin-nav-link-hover` the CMS shell · `input` / `input-hover` / `input-invalid` / `input-disabled` / `input-mono` / `textarea` / `select` / `checkbox` form controls · `label` / `field-hint` / `field-error` / `char-count` / `char-count-over` / `error-summary` / `notice` field text and callouts · `table` / `table-head` / `table-row` / `table-cell` lists · `button-danger` / `button-danger-hover` destructive confirm · `dialog` / `dialog-wide` / `toast-region` / `toast` / `toast-icon-success` / `toast-icon-error` overlays · `thumb` / `thumb-selected` / `thumb-focus` / `dropzone` media · `skeleton` / `spinner` loading · `stat-value` dashboard numbers.

**Terminal** — `terminal-frame` / `terminal-bar` / `terminal-dot` / `terminal-title` / `terminal-body` / `terminal-line-command` / `terminal-line-status` / `terminal-glyph` / `terminal-cursor` the hero terminal family.

### `layout` (6)

`hero-grid` + `hero-col-content` + `hero-col-mockup` — the hero's 12-column 7/5 split · `feature-grid-3` / `feature-grid-2` — the card grids · `footer-grid` — the footer's 1→2→4 columns.
