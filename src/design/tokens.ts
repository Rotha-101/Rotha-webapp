/**
 * The `typography` and `components` key names must stay exactly in sync with
 * DESIGN.md's front matter — scripts/check-tokens.mjs compares the two lists
 * and fails the build on any added, missing or renamed key. Values may differ.
 *
 * Rotha Primer token mappings. Values read semantic CSS variables defined in
 * src/design/primer.css and mapped into Tailwind v4 via @theme in globals.css.
 */

export const typography = {
  "display-xl": "font-sans text-title-lg sm:text-display font-semibold",
  "display-lg": "font-sans text-title-lg sm:text-display font-semibold",
  "display-md": "font-sans text-title-lg font-semibold",
  "display-sm": "font-sans text-title-md font-semibold",
  "title-lg": "text-title-md font-semibold",
  "title-md": "text-title-card font-semibold",
  "title-sm": "text-title-sm font-semibold",
  "body-md": "text-body",
  "body-sm": "text-body",
  caption: "text-caption font-medium",
  code: "font-mono text-xs leading-5",
  button: "text-body font-medium",
  "nav-link": "text-body font-medium",
} as const;

/** The set components actually use. Same keys as `typography`, with responsive steps. */
export const typographyResponsive = {
  "display-xl": "font-sans text-title-lg sm:text-display font-semibold",
  "display-lg": "font-sans text-title-lg sm:text-display font-semibold",
  "display-md": "font-sans text-title-lg font-semibold",
  "display-sm": "font-sans text-title-md font-semibold",
  "title-lg": "text-title-md font-semibold",
  "title-md": "text-title-card font-semibold",
  "title-sm": "text-title-sm font-semibold",
  "body-md": "text-body",
  "body-sm": "text-body",
  caption: "text-caption font-medium",
  code: "font-mono text-xs leading-5",
  button: "text-body font-medium",
  "nav-link": "text-body font-medium",
} as const;

/** The component tokens the site renders, mirrored key-for-key in DESIGN.md's front matter. */
export const components = {
  "button-primary":
    "h-8 px-3 rounded-md border border-btn-primary-border bg-btn-primary text-fg-on-emphasis text-sm font-medium shadow-xs hover:bg-btn-primary-hover active:bg-btn-primary-active transition-colors cursor-pointer",
  "button-secondary":
    "h-8 px-3 rounded-md border border-btn-border bg-btn text-fg text-sm font-medium shadow-xs hover:bg-btn-hover active:bg-btn-active transition-colors cursor-pointer",
  "button-icon-circular":
    "size-8 rounded-md border border-btn-border bg-btn text-fg-muted hover:bg-btn-hover hover:text-fg flex items-center justify-center transition-colors cursor-pointer",
  "button-text-link":
    "bg-transparent text-accent hover:underline underline-offset-2 text-sm font-medium transition-colors cursor-pointer",
  "text-link":
    "bg-transparent text-accent hover:underline underline-offset-2 text-sm font-normal transition-colors",
  "top-nav": "bg-header text-fg border-b border-line text-sm h-16",
  "nav-pill-group": "flex gap-1",
  "feature-card":
    "bg-canvas text-fg border border-line rounded-lg p-5 transition-all duration-200 hover:border-line-strong",
  "feature-icon-card":
    "bg-canvas text-fg border border-line rounded-lg p-5 hover:border-line-strong hover:shadow-sm transition-all duration-200",
  "category-tab": "h-8 px-2 rounded-md text-sm text-fg hover:bg-hover transition-colors",
  "avatar-circle":
    "bg-canvas-subtle text-fg border border-line size-8 rounded-full font-semibold text-sm flex items-center justify-center",
  "badge-pill":
    "inline-flex items-center h-6 px-2.5 rounded-full border border-line bg-canvas-subtle text-caption font-medium text-fg-muted",
  footer: "bg-canvas-subtle text-fg-muted border-t border-line text-sm py-10",
} as const;

/** Extended token mappings for overrides and semantic theme states. */
export const overrides = {
  wordmark: "font-sans text-sm font-semibold text-fg",
  "wordmark-pill":
    "inline-flex items-center justify-center h-8 min-w-8 px-2 rounded-md border border-line bg-canvas text-fg font-semibold text-sm hover:bg-hover transition-colors cursor-pointer select-none",
  "wordmark-avatar":
    "relative inline-flex size-9 shrink-0 overflow-hidden rounded-full border border-line-strong bg-canvas-subtle hover:opacity-90 transition-opacity cursor-pointer select-none",
  "wordmark-dark": "font-sans text-sm font-semibold text-fg",
  "caption-muted": "text-caption font-normal text-fg-muted",
  "band-canvas": "bg-canvas text-fg band-seigaiha-canvas",
  "band-soft": "bg-canvas-subtle text-fg border-y border-line band-seigaiha-soft",
  "band-dark": "bg-canvas-inset text-fg border-y border-line band-seigaiha-canvas",
  "graph-network-canvas":
    "fixed inset-0 -z-10 pointer-events-none transform-gpu will-change-transform",
  "trust-wordmark": "font-sans text-sm font-medium text-fg-muted",
  "trust-caption": "text-caption font-semibold text-fg-muted",
  "hero-eyebrow": "flex items-center gap-2 text-sm text-fg-muted",
  "hero-eyebrow-line": "w-6 h-px bg-line-strong",
  "hero-headline": "font-sans text-title-lg sm:text-display font-semibold text-fg",
  "hero-name-solid": "font-semibold text-fg",
  "hero-name-outline": "block font-semibold text-fg-muted",
  "hero-title-badge":
    "mt-3 inline-flex items-center gap-2 rounded-full border border-success-muted bg-success-subtle px-2.5 py-0.5 text-caption font-medium text-success",
  "hero-title-dot": "size-2 rounded-full bg-success",
  "hero-subhead": "text-base leading-7 text-fg-muted",
  "prose-lead": "text-base sm:text-title-card leading-relaxed text-fg",
  "prose-body": "text-base leading-7 text-fg-muted",
  "article-body": "text-base leading-7 text-fg",
  "hero-blob-wrap":
    "relative w-72 h-80 sm:w-80 sm:h-80 flex items-center justify-center select-none mx-auto",
  "hero-blob-glow": "hidden",
  "hero-blob-1": "hidden",
  "hero-blob-2": "hidden",
  "hero-blob-3":
    "relative w-full h-full overflow-hidden rounded-lg border border-line bg-canvas",
  "hero-blob-image": "object-cover",
  "hero-blob-dot": "hidden",
  "hero-blob-dot-float": "hidden",
  "card-meta": "text-body text-fg-muted",
  "text-ink": "text-fg",
  "text-body": "text-fg",
  "text-muted": "text-fg-muted",
  "text-on-dark": "text-fg",
  "text-on-dark-soft": "text-fg-muted",
  "band-padding": "py-12 sm:py-16",
  "band-padding-compact": "py-8 sm:py-12",
  container: "mx-auto w-full max-w-7xl px-4 sm:px-6",
  "focus-ring":
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
  "focus-ring-dark":
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
  "focus-ring-inline":
    "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
  "control-radius": "rounded-md",
  // Header CTA buttons (Download CV, Let's talk): one step below Button's
  // "small" (h-7). 24px is exactly the WCAG 2.5.8 AA minimum — do not go lower.
  "header-action": "h-6 px-2 gap-1 text-caption",
  "button-primary-press": "",
  "button-primary-hover": "",
  "button-secondary-hover": "transition-colors hover:bg-btn-hover",
  "link-hover": "transition-colors hover:text-accent hover:underline underline-offset-2",
  "category-tab-hover": "transition-colors hover:bg-hover hover:text-fg",
  "category-tab-active": "font-semibold text-fg",
  "category-tab-inactive": "font-normal text-fg-muted hover:text-fg",
  "category-tab-pill":
    "absolute top-0.5 bottom-0.5 rounded-md bg-hover pointer-events-none transition-all duration-200 ease-out motion-reduce:transition-none",
  // Compact header control: 24px tall, matching header-action. The two 22px
  // segments pass WCAG 2.5.8 via its spacing exception (each ~30px wide, so a
  // 24px circle on one never reaches the other).
  "lang-switcher-group":
    "inline-flex h-6 items-center p-0 rounded-md border border-btn-border bg-canvas-subtle",
  "lang-switcher-active":
    "inline-flex h-full items-center justify-center rounded-sm px-2 text-caption font-semibold bg-canvas text-fg shadow-xs transition-colors",
  "lang-switcher-inactive":
    "inline-flex h-full items-center justify-center rounded-sm px-2 text-caption font-medium text-fg-muted hover:text-fg transition-colors",
  "footer-link-hover":
    "transition-colors hover:text-accent hover:underline underline-offset-2",
  "wordmark-hover": "transition-opacity hover:opacity-80",
  "button-disabled":
    "disabled:cursor-not-allowed disabled:bg-control-disabled disabled:border-btn-border disabled:text-fg-subtle disabled:shadow-none",
  "button-icon-touch":
    "inline-flex items-center justify-center size-10 rounded-md border border-btn-border bg-btn text-fg-muted hover:bg-btn-hover hover:text-fg transition-colors",
  "browser-frame": "rounded-md border border-line bg-canvas overflow-hidden",
  "browser-frame-bar":
    "h-8 bg-canvas-subtle border-b border-line px-3 flex items-center justify-between",
  "browser-frame-dot": "size-2.5 rounded-full bg-line",
  "browser-frame-url":
    "h-5 rounded-sm bg-canvas border border-line font-mono text-caption text-fg-muted px-2 flex items-center",
  "hairline-top": "border-t border-line",
  "hairline-bottom": "border-b border-line",
  "sheet-backdrop": "backdrop:bg-backdrop",
  "footer-divider": "border-t border-line-muted",
  "footer-heading": "text-caption font-semibold text-fg",
  "footer-sketch": "footer-sketch-surface",
  "footer-content": "footer-sketch-content",
  "footer-link":
    "text-body text-fg-muted hover:text-accent hover:underline underline-offset-2 transition-colors",
  "skip-link":
    "sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-3 focus:rounded-md focus:bg-accent-emphasis focus:px-3 focus:py-1.5 focus:text-sm focus:font-medium focus:text-fg-on-emphasis",
  "avatar-tone-orange":
    "bg-attention-subtle text-attention border border-attention-muted",
  "avatar-tone-pink": "bg-danger-subtle text-danger border border-danger-muted",
  "avatar-tone-violet": "bg-done-subtle text-done border border-line",
  "avatar-tone-emerald":
    "bg-success-subtle text-success border border-success-muted",
  "availability-dot": "size-2 rounded-full bg-success",
  "availability-dot-muted": "size-2 rounded-full bg-fg-subtle",
  "photo-frame": "overflow-hidden rounded-lg border border-line bg-canvas",
  "photo-frame-card": "overflow-hidden rounded-lg border border-line bg-canvas",
  "photo-frame-caption":
    "border-t border-line bg-canvas-subtle px-4 py-3 flex items-center justify-between gap-2 text-caption text-fg-muted",
  "about-quickbits-box":
    "rounded-lg border border-line bg-canvas p-6 flex flex-col gap-3.5",
  "about-bullet-dot": "mt-2 size-1.5 shrink-0 rounded-full bg-accent-emphasis",
  "tech-logo": "h-8 w-auto",
  "tech-logo-wide": "h-6 w-auto",
  "tech-logo-narrow": "h-10 w-auto",
  "tech-logo-slot":
    "flex size-10 shrink-0 items-center justify-center rounded-md border border-line bg-canvas-subtle transition duration-200 group-hover/tile:border-line-strong group-hover/tile:shadow-xs",
  "tech-item-tile":
    "group/tile flex shrink-0 items-center gap-2.5 whitespace-nowrap transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0",
  "tech-marquee-viewport": "tech-marquee-viewport",
  "tech-marquee-track": "tech-marquee-track",
  "tech-marquee-track-reverse": "tech-marquee-track-reverse",
  "tech-marquee-group": "tech-marquee-group",
  "tech-marquee-clone": "tech-marquee-clone",
  "client-logo":
    "h-6 w-auto object-contain opacity-80 hover:opacity-100 dark:invert transition-opacity",
  "client-logo-sm":
    "h-5 w-auto object-contain opacity-80 hover:opacity-100 dark:invert transition-opacity",
  "client-logo-lg":
    "h-7 w-auto object-contain opacity-80 hover:opacity-100 dark:invert transition-opacity",
  "client-logo-slot": "flex h-8 items-center",
  "company-logo": "h-8 sm:h-9 w-auto max-w-36 object-contain transition-all",
  "date-range": "text-caption font-mono text-fg-muted tabular-nums",
  "contact-link":
    "bg-transparent text-accent text-sm font-medium underline underline-offset-4 hover:text-accent transition-colors",
  "availability-pill-dark":
    "inline-flex items-center gap-2 rounded-full border border-success-muted bg-success-subtle px-2.5 py-0.5 text-caption font-medium text-success",
  "project-card-shell":
    "group overflow-hidden rounded-lg border border-line bg-canvas text-fg hover:border-line-strong hover:shadow-sm transition-all duration-200",
  "project-media-flush":
    "relative aspect-video w-full overflow-hidden bg-canvas-subtle border-b border-line",
  "project-media-flush-featured":
    "relative aspect-video lg:aspect-auto lg:min-h-80 lg:h-full w-full overflow-hidden bg-canvas-subtle border-b lg:border-b-0 lg:border-r border-line",
  "project-card-body": "flex flex-1 flex-col justify-between gap-5 p-5 sm:p-6",
  "project-role-row":
    "border-l-2 border-line-strong pl-3 text-caption font-medium leading-5 text-fg-muted",
  "project-stack-chip":
    "inline-flex items-center h-6 px-2.5 rounded-md border border-line bg-canvas-subtle text-caption font-medium text-fg-muted transition-colors group-hover:border-line-strong",
  "project-footer-bar":
    "flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-line-muted",
  "project-domain-label": "font-mono text-caption text-fg-subtle truncate",
  "project-media-frame":
    "relative aspect-video w-full overflow-hidden rounded-md border border-line bg-canvas-subtle",
  "project-media-image":
    "h-full w-full object-cover transition-transform duration-300 group-hover:scale-102 motion-reduce:transition-none motion-reduce:group-hover:scale-100",
  "project-featured-badge":
    "inline-flex items-center gap-1.5 rounded-full border border-success-muted bg-success-subtle px-2.5 py-0.5 text-caption font-medium text-success",
  "service-icon-box":
    "flex size-10 items-center justify-center rounded-md border border-line bg-canvas-subtle text-fg-muted",
  "service-card-teal": "service-card-teal",
  "service-card-sky": "service-card-sky",
  "service-card-gold": "service-card-gold",
  "service-icon-teal": "flex size-11 items-center justify-center service-icon-teal",
  "service-icon-sky": "flex size-11 items-center justify-center service-icon-sky",
  "service-icon-gold": "flex size-11 items-center justify-center service-icon-gold",
  "testimonial-card-teal": "testimonial-sketch-teal",
  "testimonial-card-sky": "testimonial-sketch-sky",
  "testimonial-card-gold": "testimonial-sketch-gold",
  "testimonial-quote-stamp": "testimonial-sketch-quote-stamp",
  "testimonial-divider": "testimonial-sketch-divider",
  "testimonial-avatar": "testimonial-sketch-avatar",
  "company-logo-slot":
    "flex items-center justify-center rounded-md border border-line bg-fg-on-emphasis p-2.5 h-14 sm:h-16 w-36 sm:w-44 shrink-0",
  "bullet-dot": "mt-2 size-1.5 shrink-0 rounded-full bg-fg-subtle",
  "timeline-badge":
    "inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-line bg-canvas-subtle px-3 py-1.5 text-body font-medium tabular-nums text-fg",
  "terminal-frame":
    "bg-canvas-inset border border-line rounded-md overflow-hidden",
  "terminal-bar":
    "h-9 border-b border-line bg-canvas-subtle px-4 flex items-center justify-between",
  "terminal-dot": "size-2 rounded-full bg-line",
  "terminal-title": "font-mono text-caption font-normal text-fg-muted",
  "terminal-body": "p-4 font-mono text-caption leading-5 text-fg",
  "terminal-line-command": "text-fg font-medium",
  "terminal-line-status": "text-success",
  "terminal-glyph": "text-success",
  "terminal-cursor": "select-none text-fg font-semibold",

  // ---- Admin (CMS) surfaces
  "admin-canvas": "bg-canvas-inset",
  "admin-panel": "w-full rounded-md border border-line bg-canvas p-6",
  "admin-sidebar": "border-r border-line bg-canvas",
  "admin-topbar": "border-b border-line bg-header",
  "admin-nav-heading": "px-3 text-caption font-semibold text-fg-muted",
  "admin-nav-link":
    "flex h-8 items-center gap-2 rounded-md px-3 text-body font-medium text-fg transition-colors",
  "admin-nav-link-active":
    "relative bg-hover font-semibold text-fg before:absolute before:inset-y-1 before:left-0 before:w-0.5 before:rounded-full before:bg-accent-emphasis",
  "admin-nav-link-hover": "transition-colors hover:bg-hover",
  input:
    "block w-full h-8 rounded-md border border-line bg-control px-3 text-sm text-fg inset-shadow-xs placeholder:text-fg-subtle focus-visible:outline-none focus-visible:border-accent-emphasis focus-visible:ring-2 focus-visible:ring-accent-muted transition-all",
  "input-hover": "hover:border-line-strong",
  "input-invalid": "aria-invalid:border-danger-emphasis aria-invalid:focus-visible:ring-danger-muted",
  "input-disabled":
    "disabled:bg-control-disabled disabled:text-fg-muted disabled:cursor-not-allowed disabled:shadow-none read-only:bg-control-disabled",
  textarea: "min-h-28 h-auto py-2.5 leading-6 resize-y",
  "input-mono": "font-mono",
  select: "pr-8",
  checkbox:
    "size-4 shrink-0 rounded-sm border border-line-strong bg-control accent-accent-emphasis cursor-pointer",
  label: "text-sm font-semibold leading-5 text-fg",
  "field-hint": "text-caption font-normal text-fg-muted",
  "field-error": "text-caption font-semibold text-danger",
  "char-count": "text-caption font-medium tabular-nums text-fg-muted",
  "char-count-over": "text-danger",
  "error-summary":
    "rounded-md border border-danger-muted bg-danger-subtle p-4 text-sm text-fg",
  notice:
    "rounded-md border border-accent-muted bg-accent-subtle p-4 text-sm text-fg",
  table: "w-full text-left text-sm text-fg",
  "table-head":
    "bg-canvas-subtle border-b border-line text-caption font-semibold text-fg-muted",
  "table-row":
    "border-t border-line-muted first:border-t-0 hover:bg-hover transition-colors",
  "table-cell": "px-4 py-3 align-middle",
  "table-cell-mono": "font-mono text-caption text-fg-muted",
  "table-cell-strong": "font-semibold",
  "count-strong":
    "inline-flex items-center justify-center min-w-5 px-1.5 rounded-full bg-neutral-muted text-caption font-medium text-fg tabular-nums",
  "button-danger":
    "h-8 px-3 rounded-md border border-btn-border bg-btn text-btn-danger hover:bg-btn-danger-hover hover:border-btn-primary-border hover:text-fg-on-emphasis text-sm font-medium shadow-xs transition-colors cursor-pointer",
  "button-danger-hover": "hover:bg-btn-danger-hover hover:text-fg-on-emphasis",
  dialog:
    "m-auto w-full max-w-md rounded-lg border border-line bg-overlay p-6 text-fg shadow-lg",
  "dialog-wide": "max-w-3xl",
  "toast-region":
    "fixed bottom-4 right-4 left-4 z-50 flex flex-col items-end gap-2",
  toast:
    "flex w-full max-w-sm items-start gap-3 rounded-md border border-line bg-overlay px-4 py-3 text-sm text-fg shadow-md",
  "toast-icon-success": "text-success",
  "toast-icon-error": "text-danger",
  thumb: "rounded-md border border-line bg-canvas-subtle object-contain",
  "thumb-selected": "border-accent-emphasis ring-1 ring-accent-emphasis",
  "thumb-focus":
    "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus",
  dropzone:
    "rounded-md border border-dashed border-line-strong bg-canvas-subtle p-6 text-center",
  skeleton: "motion-safe:animate-pulse rounded-md bg-neutral-muted",
  spinner: "size-4 motion-safe:animate-spin",
  "stat-value": "font-sans text-title-lg font-semibold tabular-nums text-fg",
  "stat-value-amber":
    "font-sans text-title-lg font-semibold tabular-nums text-attention",
  "stat-label-upper": "text-caption font-semibold text-fg-muted",
  "stat-subtext": "text-caption font-normal text-fg-muted",
  "badge-success":
    "inline-flex items-center px-2 h-5 rounded-full text-caption font-medium border border-success-muted bg-success-subtle text-success",
  "badge-warning":
    "inline-flex items-center px-2 h-5 rounded-full text-caption font-medium border border-attention-muted bg-attention-subtle text-attention",
  "badge-info":
    "inline-flex items-center px-2 h-5 rounded-full text-caption font-medium border border-accent-muted bg-accent-subtle text-accent",
  "badge-code":
    "inline-flex items-center font-mono text-caption px-2.5 h-6 rounded-md border border-line bg-canvas-subtle text-fg",
  "quick-action-pill":
    "inline-flex items-center gap-1.5 px-3 h-7 rounded-md text-caption font-medium border border-btn-border bg-btn hover:bg-btn-hover text-fg shadow-xs transition-colors",
  "bar-track": "h-2 w-full rounded-full bg-neutral-muted overflow-hidden",
  "bar-fill": "h-full rounded-full bg-accent-emphasis transition-all duration-500",
  "attention-card":
    "flex items-start justify-between gap-4 p-4 rounded-lg border border-attention-muted bg-attention-subtle text-fg",
  "code-box":
    "rounded-lg border border-line bg-canvas-inset text-fg overflow-hidden",
  "code-header":
    "flex items-center justify-between border-b border-line bg-canvas-subtle px-4 py-2 text-caption font-mono text-fg-muted",
  "code-pre": "p-4 text-caption font-mono overflow-x-auto leading-5 text-fg",
  "output-box":
    "rounded-lg border border-line bg-canvas-inset p-4 font-mono text-caption leading-5 text-fg",
  "interactive-pane":
    "flex flex-col gap-3 rounded-lg border border-line bg-canvas p-5",
  "tag-pill":
    "inline-flex items-center px-2.5 h-6 rounded-md border border-line bg-canvas-subtle text-caption font-medium text-fg-muted",
  "hub-filter-pill":
    "inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-canvas px-3 text-body font-medium text-fg-muted hover:border-line-strong hover:bg-hover hover:text-fg transition-colors",
  "hub-filter-pill-active":
    "inline-flex h-8 items-center gap-1.5 rounded-md border border-accent-emphasis bg-accent-subtle px-3 text-body font-semibold text-accent transition-colors",
  "hub-sketch-kicker": "hub-sketch-kicker",
  "hub-sketch-stat": "hub-sketch-stat",
  "hub-sketch-filter-bar": "hub-sketch-filter-bar",
  "hub-sketch-pill": "hub-sketch-pill",
  "hub-sketch-pill-active": "hub-sketch-pill-active",
  "hub-sketch-search": "hub-sketch-search",
  "hub-sketch-btn": "hub-sketch-btn",
  "hub-sketch-empty": "hub-sketch-empty",
  "article-sketch-teal": "article-sketch-teal",
  "article-sketch-sky": "article-sketch-sky",
  "article-sketch-gold": "article-sketch-gold",
  "article-sketch-media-wrap": "article-sketch-media-wrap",
  "article-sketch-media-frame": "article-sketch-media-frame",
  "article-sketch-category": "article-sketch-category",
  "article-sketch-divider": "article-sketch-divider",
  "article-sketch-tag": "article-sketch-tag",
  "editorial-sketch-hero-frame": "editorial-sketch-hero-frame",
  "editorial-sketch-hero-caption": "editorial-sketch-hero-caption",
  "article-sketch-quote": "article-sketch-quote",
  "article-sketch-code-box": "article-sketch-code-box",
  "article-sketch-code-header": "article-sketch-code-header",
  "tutorial-sketch-live": "tutorial-sketch-live",
  "tutorial-sketch-sidebar": "tutorial-sketch-sidebar",
  "tutorial-sketch-rail": "tutorial-sketch-rail",
  "tutorial-sketch-lesson": "tutorial-sketch-lesson",
  "tutorial-notebook-teal": "tutorial-notebook-teal",
  "tutorial-notebook-sky": "tutorial-notebook-sky",
  "tutorial-notebook-coral": "tutorial-notebook-coral",
  "tutorial-notebook-media": "tutorial-notebook-media",
  "tutorial-notebook-media-inner": "tutorial-notebook-media-inner",
  "tutorial-notebook-track": "tutorial-notebook-track",
  "tutorial-notebook-cta": "tutorial-notebook-cta",
  "vibe-marquee": "vibe-marquee",
  "vibe-marquee-source": "vibe-marquee-source",
  "vibe-marquee-viewport": "vibe-marquee-viewport",
  "vibe-marquee-track": "vibe-marquee-track",
  "vibe-marquee-track-reverse": "vibe-marquee-track-reverse",
  "vibe-marquee-strip": "vibe-marquee-strip",
  "vibe-marquee-clone": "vibe-marquee-clone",
  "contact-sketch-card": "contact-sketch-card",
  "contact-sketch-status": "contact-sketch-status",
  "contact-sketch-status-dot": "contact-sketch-status-dot",
  "contact-sketch-btn-primary": "contact-sketch-btn-primary",
  "contact-sketch-btn-secondary": "contact-sketch-btn-secondary",
  "contact-sketch-divider": "contact-sketch-divider",
  "contact-sketch-deck-label": "contact-sketch-deck-label",
  "contact-sketch-row": "contact-sketch-row",
  "contact-sketch-row-icon": "contact-sketch-row-icon",
  "contact-sketch-row-link": "contact-sketch-row-link",
  "contact-sketch-social": "contact-sketch-social",
  "contact-sketch-social-teal": "contact-sketch-social-teal",
  "contact-sketch-social-sky": "contact-sketch-social-sky",
  "contact-sketch-social-gold": "contact-sketch-social-gold",
  "contact-sketch-social-ink": "contact-sketch-social-ink",
  "contact-sketch-social-icon": "contact-sketch-social-icon",
  "contact-sketch-social-body": "contact-sketch-social-body",
  "contact-sketch-social-name": "contact-sketch-social-name",
  "contact-sketch-social-handle": "contact-sketch-social-handle",
  "contact-sketch-social-arrow": "contact-sketch-social-arrow",
  "article-lead-card":
    "group overflow-hidden rounded-lg border border-line bg-canvas text-fg hover:border-line-strong hover:shadow-sm transition-all duration-200 lg:grid lg:grid-cols-12 lg:items-stretch",
  "article-quote":
    "border-l-2 border-accent-emphasis bg-canvas-subtle px-4 py-3 rounded-r-md text-base italic leading-7 text-fg-muted",
  "article-author-chip":
    "size-9 shrink-0 rounded-full border border-line bg-canvas-subtle flex items-center justify-center text-caption font-semibold text-fg",
  "article-inline-code":
    "rounded-sm border border-line-muted bg-canvas-subtle px-1.5 py-0.5 font-mono text-xs text-fg",
  "article-strong": "font-semibold text-fg",
  "empty-state-box":
    "rounded-md border border-dashed border-line-strong bg-canvas-subtle p-10 text-center flex flex-col items-center gap-3",
  "japan-stage": "japan-stage",
  "japan-detail-hero": "japan-detail-hero",
  "japan-stage-bg": "japan-stage-bg",
  "japan-stage-scrim": "japan-stage-scrim",
  "japan-vertical-quote": "japan-vertical-quote",
  "japan-vertical-quote-col": "japan-vertical-quote-col",
  "japan-vertical-quote-col-secondary": "japan-vertical-quote-col-secondary",
  "japan-accent-rule": "japan-accent-rule",
  "japan-avatar-frame": "japan-avatar-frame",
  "japan-wordmark": "japan-wordmark",
  "japan-top-link": "japan-top-link",
  "japan-title": "japan-title",
  "japan-subhead": "japan-subhead",
  "japan-body": "japan-body",
  "japan-body-muted": "japan-body-muted",
  "japan-cta-link": "japan-cta-link",
  "japan-cta-underline": "japan-cta-underline",
  "japan-nav-link": "japan-nav-link",
  "japan-nav-active": "japan-nav-active",
  "japan-nav-sep": "japan-nav-sep",
  "japan-chevron-btn": "japan-chevron-btn",
  "japan-edge-nav-btn": "japan-edge-nav-btn",
  "japan-edge-nav-prev": "japan-edge-nav-prev",
  "japan-edge-nav-next": "japan-edge-nav-next",
  "japan-edge-nav-icon": "japan-edge-nav-icon",
  "japan-edge-nav-label": "japan-edge-nav-label",
  "samurai-quote-rail": "samurai-quote-rail",
  "samurai-crest-wrap": "samurai-crest-wrap",
  "samurai-crest-svg": "samurai-crest-svg",
  "samurai-hairline": "samurai-hairline",
  "samurai-vertical-cols": "samurai-vertical-cols",
  "samurai-vertical-main": "samurai-vertical-main",
  "samurai-vertical-sub": "samurai-vertical-sub",
  "samurai-footer-meta": "samurai-footer-meta",
  "samurai-hanko": "samurai-hanko",
  "samurai-translation": "samurai-translation",
  "samurai-quote-banner": "samurai-quote-banner",
  "sketch-section-eyebrow": "sketch-section-eyebrow",
  "sketch-section-eyebrow-text": "sketch-section-eyebrow-text",
  "sketch-section-eyebrow-dot": "sketch-section-eyebrow-dot",
  "sketch-section-heading": "sketch-section-heading",
  // ---- Tokyo editorial home (reference "Visit Tokyo" layout). Each key is
  // a same-named class in globals.css's "TOKYO EDITORIAL" block.
  "home-night": "dark home-night",
  "site-header": "dark site-header",
  "site-header-inner": "site-header-inner",
  "header-sentinel": "header-sentinel",
  "tokyo-brand": "tokyo-brand",
  "tokyo-brand-avatar": "tokyo-brand-avatar",
  "tokyo-brand-text": "tokyo-brand-text",
  "tokyo-nav-indicator": "tokyo-nav-indicator",
  "tokyo-nav-link": "tokyo-nav-link",
  "tokyo-nav-link-active": "tokyo-nav-link-active",
  "tokyo-nav-link-inactive": "tokyo-nav-link-inactive",
  "tokyo-header-actions": "tokyo-header-actions",
  "tokyo-header-action": "tokyo-header-action",
  "tokyo-header-action-cv": "tokyo-header-action-cv",
  "tokyo-header-action-cta": "tokyo-header-action-cta",
  "tokyo-hero": "tokyo-hero",
  "tokyo-hero-content": "tokyo-hero-content",
  "tokyo-hero-main": "tokyo-hero-main",
  "tokyo-hero-eyebrow": "tokyo-hero-eyebrow",
  "tokyo-hero-title": "tokyo-hero-title",
  "tokyo-hero-title-line": "tokyo-hero-title-line",
  "tokyo-hero-media": "tokyo-hero-media",
  "tokyo-hero-slide": "tokyo-hero-slide",
  "tokyo-hero-slide-image": "tokyo-hero-slide-image",
  "tokyo-hero-scrim": "tokyo-hero-scrim",
  "tokyo-pager": "tokyo-pager",
  "tokyo-pager-list": "tokyo-pager-list",
  "tokyo-pager-btn": "tokyo-pager-btn",
  "tokyo-pager-num": "tokyo-pager-num",
  "tokyo-pager-line": "tokyo-pager-line",
  "tokyo-pager-toggle": "tokyo-pager-toggle",
  "tokyo-teasers-wrap": "tokyo-teasers-wrap",
  "tokyo-teasers": "tokyo-teasers",
  "tokyo-teaser": "tokyo-teaser",
  "tokyo-teaser-body": "tokyo-teaser-body",
  "tokyo-more-link": "tokyo-more-link",
  "tokyo-rule": "tokyo-rule",
  "tokyo-rule-accent": "tokyo-rule-accent",
  "band-night": "band-night",
  "band-night-alt": "band-night-alt",
  "tokyo-band-header": "tokyo-band-header",
  "tokyo-band-eyebrow": "tokyo-band-eyebrow",
  "tokyo-band-heading": "tokyo-band-heading",
  "tokyo-band-subhead": "tokyo-band-subhead",
  "tokyo-trust-strip": "tokyo-trust-strip",
  "tokyo-trust-label": "tokyo-trust-label",
  "tokyo-trust-viewport": "tokyo-trust-viewport",
  "tokyo-trust-track": "tokyo-trust-track",
  "tokyo-trust-list": "tokyo-trust-list",
  "tokyo-trust-clone": "tokyo-trust-clone",
  "tokyo-rail": "tokyo-rail",
  "tokyo-rail-item": "tokyo-rail-item",
  "tokyo-card": "tokyo-card",
  "tokyo-card-image": "tokyo-card-image",
  "tokyo-card-scrim": "tokyo-card-scrim",
  "tokyo-card-body": "tokyo-card-body",
  "tokyo-card-title": "tokyo-card-title",
  "tokyo-card-caption": "tokyo-card-caption",
  "tokyo-rail-footer": "tokyo-rail-footer",
  "tokyo-rail-controls": "tokyo-rail-controls",
  "tokyo-rail-btn": "tokyo-rail-btn",
  "tokyo-rail-btn-line": "tokyo-rail-btn-line",
  "tokyo-view-all": "tokyo-view-all",
  "tokyo-cta": "tokyo-cta",
  "tokyo-cta-bg": "tokyo-cta-bg",
  "tokyo-cta-scrim": "tokyo-cta-scrim",
  "tokyo-cta-inner": "tokyo-cta-inner",
  "tokyo-cta-top": "tokyo-cta-top",
  "tokyo-cta-eyebrow": "tokyo-cta-eyebrow",
  "tokyo-cta-heading": "tokyo-cta-heading",
  "tokyo-cta-play": "tokyo-cta-play",
  "tokyo-cta-play-ring": "tokyo-cta-play-ring",
  "tokyo-cta-play-label": "tokyo-cta-play-label",
  "tokyo-cta-bottom": "tokyo-cta-bottom",
  "tokyo-cta-info": "tokyo-cta-info",
  "tokyo-cta-body": "tokyo-cta-body",
  "tokyo-cta-contacts": "tokyo-cta-contacts",
  "tokyo-cta-contact": "tokyo-cta-contact",
  "tokyo-cta-contact-link": "tokyo-cta-contact-link",
  "tokyo-cta-socials": "tokyo-cta-socials",
  "tokyo-cta-social": "tokyo-cta-social",
  "tokyo-cta-cards": "tokyo-cta-cards",
  "tokyo-cta-card": "tokyo-cta-card",
  "tokyo-cta-card-btn": "tokyo-cta-card-btn",
  "tokyo-cta-card-text": "tokyo-cta-card-text",
  "tokyo-cta-card-label": "tokyo-cta-card-label",
  "tokyo-cta-card-caption": "tokyo-cta-card-caption",
  "tokyo-cta-card-arrow": "tokyo-cta-card-arrow",
  "tokyo-about-portrait": "tokyo-about-portrait",
  "tokyo-about-portrait-image": "tokyo-about-portrait-image",
  "tokyo-about-portrait-scrim": "tokyo-about-portrait-scrim",
  "tokyo-about-portrait-caption": "tokyo-about-portrait-caption",
  "tokyo-about-portrait-name": "tokyo-about-portrait-name",
  "tokyo-about-portrait-meta": "tokyo-about-portrait-meta",
  "tokyo-about-copy": "tokyo-about-copy",
  "tokyo-about-lead": "tokyo-about-lead",
  "tokyo-about-body": "tokyo-about-body",
  "tokyo-about-facts": "tokyo-about-facts",
  "tokyo-about-facts-title": "tokyo-about-facts-title",
  "tokyo-about-fact": "tokyo-about-fact",
  "tokyo-about-fact-num": "tokyo-about-fact-num",
  "tokyo-about-fact-text": "tokyo-about-fact-text",
  "tokyo-about-closing": "tokyo-about-closing",
  "tokyo-about-closing-text": "tokyo-about-closing-text",
} as const;

/** Only the six responsive collapses DESIGN.md itself names. */
export const layout = {
  "hero-grid": "grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16",
  "hero-col-content": "lg:col-span-7",
  "hero-col-mockup": "lg:col-span-5",
  "feature-grid-3": "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3",
  "feature-grid-2": "grid grid-cols-1 gap-6 md:grid-cols-2",
  "footer-grid": "grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4",
} as const;
