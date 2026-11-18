/**
 * The `typography` and `components` key names must stay exactly in sync with
 * DESIGN.md's front matter — scripts/check-tokens.mjs compares the two lists
 * and fails the build on any added, missing or renamed key. Values may differ.
 *
 * To restyle the site: paste new values here, update the font lines in
 * globals.css, run `npm run verify`.
 */

export const typography = {
  "display-xl": "font-display text-5xl lg:text-6xl font-bold uppercase leading-none tracking-tight",
  "display-lg": "font-display text-4xl lg:text-5xl font-bold uppercase leading-none tracking-tight",
  "display-md": "font-display text-3xl lg:text-4xl font-semibold uppercase leading-tight tracking-tight",
  "display-sm": "font-display text-2xl lg:text-3xl font-semibold uppercase leading-tight tracking-tight",
  "title-lg": "text-xl lg:text-2xl font-semibold leading-snug tracking-tight",
  "title-md": "text-lg font-semibold leading-snug tracking-tight",
  "title-sm": "text-base font-medium leading-snug",
  "body-md": "text-base font-normal leading-relaxed",
  "body-sm": "text-sm font-normal leading-normal",
  caption: "text-xs font-medium leading-snug",
  code: "font-mono text-sm font-normal leading-normal",
  button: "text-sm font-medium leading-none",
  "nav-link": "text-sm font-medium leading-none",
} as const;

/** The set components actually use. Same keys as `typography`, with responsive steps. */
export const typographyResponsive = {
  "display-xl":
    "font-display text-3xl sm:text-5xl lg:text-6xl font-bold uppercase leading-tight tracking-tight",
  "display-lg":
    "font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase leading-tight tracking-tight",
  "display-md":
    "font-display text-2xl sm:text-3xl lg:text-4xl font-semibold uppercase leading-tight tracking-tight",
  "display-sm":
    "font-display text-xl sm:text-2xl lg:text-3xl font-semibold uppercase leading-snug tracking-tight",
  "title-lg": "text-xl lg:text-2xl font-semibold leading-snug tracking-tight",
  "title-md": "text-lg font-semibold leading-snug tracking-tight",
  "title-sm": "text-base font-medium leading-snug",
  "body-md": "text-base font-normal leading-relaxed",
  "body-sm": "text-sm font-normal leading-normal",
  caption: "text-xs font-medium leading-snug",
  code: "font-mono text-sm font-normal leading-normal",
  button: "text-sm font-medium leading-none",
  "nav-link": "text-sm font-medium leading-none",
} as const;

/** The component tokens the site renders, mirrored key-for-key in DESIGN.md's front matter. */
export const components = {
  "button-primary":
    "bg-sage-100 text-forest-950 hover:bg-white text-sm font-semibold leading-none px-5 py-2.5 h-10 rounded-full transition-colors cursor-pointer",
  "button-secondary":
    "bg-forest-800/90 text-sage-100 border border-forest-500/80 hover:bg-forest-750 text-sm font-medium leading-none px-5 py-2.5 h-10 rounded-full transition-colors cursor-pointer",
  "button-icon-circular":
    "bg-forest-800 text-sage-100 border border-forest-500/80 hover:bg-forest-750 size-10 rounded-full transition-colors flex items-center justify-center",
  "button-text-link":
    "bg-transparent text-sage-300 hover:text-sage-100 text-sm font-medium leading-none transition-colors",
  "text-link":
    "bg-transparent text-sage-300 hover:text-sage-100 text-sm font-normal leading-normal transition-colors",
  "top-nav":
    "bg-forest-900/85 backdrop-blur-md text-sage-100 border-b border-forest-500/40 text-sm font-medium leading-snug h-16",
  "nav-pill-group":
    "bg-forest-800/80 text-sage-100 text-sm font-medium leading-snug p-1 border border-forest-500/50 rounded-full",
  "feature-card":
    "bg-forest-700/75 text-sage-100 border border-forest-500/50 rounded-2xl p-6 transition-colors hover:border-forest-400/80",
  "feature-icon-card":
    "bg-forest-650/85 text-sage-100 border border-forest-500/60 rounded-2xl p-6 transition-colors hover:border-forest-400/80",
  "category-tab":
    "bg-transparent text-sage-400 hover:text-sage-100 text-sm font-medium leading-snug px-3 py-1.5 rounded-full transition-colors",
  "avatar-circle":
    "bg-forest-800 text-sage-100 border border-forest-500/60 size-9 rounded-full font-medium flex items-center justify-center",
  "badge-pill":
    "bg-forest-800 text-sage-300 border border-forest-500/60 text-xs font-mono uppercase tracking-wider px-3 py-1 rounded-full",
  footer:
    "bg-forest-950 text-sage-400 border-t border-forest-500/50 text-sm font-normal leading-normal py-16",
} as const;

/** Extended token mappings for overrides and theme states. */
export const overrides = {
  wordmark:
    "font-display text-base font-bold tracking-tight text-sage-100 uppercase",
  "wordmark-pill":
    "bg-forest-800 text-sage-100 hover:bg-forest-750 font-display text-sm font-bold tracking-tight px-3.5 h-9 rounded-full border border-forest-500/60 transition-colors cursor-pointer inline-flex items-center justify-center select-none",
  "wordmark-dark":
    "font-display text-xl font-bold tracking-tight text-sage-100 uppercase",
  "caption-muted": "text-xs font-mono leading-snug text-sage-500",
  "trust-wordmark":
    "font-mono text-sm font-medium tracking-tight text-sage-400",
  "trust-caption":
    "text-xs font-mono font-medium leading-snug tracking-wider uppercase text-sage-500",
  "hero-subhead": "text-base sm:text-lg font-normal leading-relaxed text-sage-400",
  "card-meta": "text-xs sm:text-sm font-mono leading-normal text-sage-400",
  "text-ink": "text-sage-100",
  "text-body": "text-sage-400",
  "text-muted": "text-sage-500",
  "text-on-dark": "text-sage-100",
  "text-on-dark-soft": "text-sage-400",
  "band-canvas": "bg-forest-900 text-sage-100",
  "band-soft": "bg-forest-800 text-sage-100",
  "band-dark": "bg-forest-950 text-sage-100",
  "band-padding": "py-20 sm:py-24",
  "band-padding-compact": "py-10 sm:py-12",
  container: "mx-auto w-full max-w-7xl 2xl:max-w-screen-2xl px-4 sm:px-6 lg:px-8",
  "focus-ring":
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-100",
  "focus-ring-dark":
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-100",
  "focus-ring-inline":
    "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-100",
  "control-radius": "rounded-full",
  "button-primary-press": "active:bg-sage-200",
  "button-primary-hover": "transition-colors hover:bg-white",
  "button-secondary-hover":
    "transition-colors hover:bg-forest-750 hover:border-forest-400",
  "link-hover": "transition-colors hover:text-sage-100",
  "category-tab-hover": "transition-colors hover:text-sage-100",
  "category-tab-active":
    "bg-forest-700 text-sage-100 border border-forest-500/80 shadow-xs font-medium rounded-full transition-all duration-200 ease-out",
  "category-tab-inactive":
    "bg-transparent text-sage-400 border border-transparent hover:text-sage-100 hover:bg-forest-800/50 rounded-full transition-all duration-200 ease-out",
  "footer-link-hover": "transition-colors hover:text-sage-100",
  "wordmark-hover": "transition-opacity hover:opacity-80",
  "button-disabled":
    "disabled:opacity-50 disabled:pointer-events-none",
  "button-icon-touch":
    "inline-flex items-center justify-center size-10 rounded-full border border-forest-500/80 bg-forest-800 text-sage-100 hover:bg-forest-750 transition-colors",
  "browser-frame": "rounded-2xl border border-forest-500/60 bg-forest-900 overflow-hidden shadow-lg",
  "browser-frame-bar": "h-9 bg-forest-950 border-b border-forest-500/50 px-3 flex items-center justify-between",
  "browser-frame-dot": "size-2.5 rounded-full bg-forest-600",
  "browser-frame-url":
    "h-5 rounded-md bg-forest-900 border border-forest-500/50 font-mono text-xs text-sage-400 px-2 flex items-center",
  "hairline-top": "border-t border-forest-500/40",
  "hairline-bottom": "border-b border-forest-500/40",
  "sheet-backdrop": "backdrop:bg-forest-950/80 backdrop-blur-sm",
  "footer-divider": "border-t border-forest-500/40",
  "footer-heading": "text-xs font-mono font-semibold uppercase tracking-wider text-sage-300",
  "footer-link": "text-sm font-normal text-sage-400 hover:text-sage-100 transition-colors",
  "skip-link":
    "sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-3 focus:rounded-md focus:bg-sage-100 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-forest-950",
  "avatar-tone-orange": "bg-orange-500/20 text-orange-300 border border-orange-500/30",
  "avatar-tone-pink": "bg-pink-500/20 text-pink-300 border border-pink-500/30",
  "avatar-tone-violet": "bg-violet-500/20 text-violet-300 border border-violet-500/30",
  "avatar-tone-emerald": "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",
  "availability-dot": "size-2 rounded-full bg-emerald-400 animate-pulse",
  "availability-dot-muted": "size-2 rounded-full bg-forest-500",
  "photo-frame": "overflow-hidden rounded-2xl border border-forest-500/60 shadow-xl",
  "tech-logo": "h-8 w-auto brightness-110",
  "tech-logo-wide": "h-6 w-auto brightness-110",
  "tech-logo-narrow": "h-10 w-auto brightness-110",
  "tech-logo-slot": "flex size-11 shrink-0 items-center justify-center rounded-xl border border-forest-500/50 bg-forest-800",
  "client-logo": "h-6 w-auto object-contain opacity-75 hover:opacity-100 invert transition-opacity",
  "client-logo-sm": "h-5 w-auto object-contain opacity-75 hover:opacity-100 invert transition-opacity",
  "client-logo-lg": "h-7 w-auto object-contain opacity-75 hover:opacity-100 invert transition-opacity",
  "client-logo-slot": "flex h-8 items-center",
  "company-logo": "h-8 sm:h-9 w-auto max-w-36 object-contain transition-all",
  "date-range": "text-xs sm:text-sm font-mono tabular-nums text-sage-400",
  "contact-link":
    "bg-transparent text-sage-100 text-sm font-medium underline underline-offset-4 hover:text-sage-300 transition-colors",
  "availability-pill-dark":
    "inline-flex items-center gap-2 rounded-full border border-forest-500/60 bg-forest-800 px-3 py-1 text-xs font-mono text-sage-200",
  "project-media-frame":
    "relative aspect-video w-full overflow-hidden rounded-2xl border border-forest-500/50 bg-forest-950 shadow-md transition-colors group-hover:border-forest-400",
  "project-media-image":
    "h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105",
  "project-featured-badge":
    "inline-flex items-center gap-1.5 rounded-full border border-forest-400/50 bg-forest-800/90 px-3 py-1 text-xs font-mono text-sage-200",
  "service-icon-box":
    "flex size-11 items-center justify-center rounded-xl border border-forest-500/50 bg-forest-800 text-sage-100 shadow-sm transition-colors group-hover:border-forest-400",
  "company-logo-slot":
    "flex items-center justify-center rounded-2xl border border-forest-500/50 bg-forest-800 p-2.5 shadow-sm h-14 sm:h-16 w-36 sm:w-44 shrink-0",
  "bullet-dot": "mt-2 size-1.5 shrink-0 rounded-full bg-forest-400",
  "timeline-badge":
    "inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-forest-500/60 bg-forest-800 px-3.5 py-2 text-sm font-mono tabular-nums text-sage-200 shadow-sm",
  "terminal-frame": "bg-forest-950 border border-forest-500/50 rounded-2xl shadow-xl overflow-hidden",
  "terminal-bar": "h-9 border-b border-forest-500/50 bg-forest-900 px-4 flex items-center justify-between",
  "terminal-dot": "size-2 rounded-full bg-forest-600",
  "terminal-title": "font-mono text-xs font-normal text-sage-400",
  "terminal-body":
    "p-5 font-mono text-xs sm:text-sm leading-relaxed text-sage-300",
  "terminal-line-command": "text-sage-100 font-medium",
  "terminal-line-status": "text-emerald-400",
  "terminal-glyph": "text-emerald-400",
  "terminal-cursor": "select-none text-sage-100 font-bold",

  // ---- Admin (CMS) surfaces
  "admin-canvas": "bg-forest-950 text-sage-100",
  "admin-panel": "w-full rounded-2xl border border-forest-500/50 bg-forest-800/80 p-6 shadow-md",
  "admin-sidebar": "border-r border-forest-500/40 bg-forest-900",
  "admin-topbar": "border-b border-forest-500/40 bg-forest-900",
  "admin-nav-heading":
    "px-3 text-xs font-mono font-medium uppercase leading-snug tracking-wider text-sage-500",
  "admin-nav-link":
    "flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium leading-snug text-sage-400 transition-colors",
  "admin-nav-link-active": "bg-forest-750 text-sage-100 font-semibold",
  "admin-nav-link-hover":
    "transition-colors hover:bg-forest-800 hover:text-sage-100",
  input:
    "block w-full min-h-10 rounded-lg border border-forest-500/60 bg-forest-900 px-3 py-2 text-sm text-sage-100 placeholder:text-sage-500 transition-colors hover:border-forest-400",
  "input-hover": "transition-colors hover:border-forest-400",
  "input-invalid": "aria-invalid:border-red-500",
  "input-disabled":
    "disabled:bg-forest-850 disabled:text-sage-500 read-only:bg-forest-850",
  textarea: "min-h-28 resize-y",
  "input-mono": "font-mono",
  select: "pr-8",
  checkbox: "size-4 shrink-0 rounded border-forest-500 bg-forest-900 accent-sage-300",
  label: "text-sm font-medium leading-snug text-sage-200",
  "field-hint": "text-xs font-normal leading-normal text-sage-400",
  "field-error": "text-xs font-medium leading-snug text-red-400",
  "char-count": "text-xs font-mono leading-snug tabular-nums text-sage-500",
  "char-count-over": "text-red-400",
  "error-summary":
    "rounded-xl border border-red-900/50 bg-red-950/40 p-4 text-sm leading-normal text-red-300",
  notice:
    "rounded-xl border border-forest-500/50 bg-forest-800/80 p-4 text-sm leading-normal text-sage-300",
  table: "w-full text-left text-sm leading-normal text-sage-200",
  "table-head":
    "border-b border-forest-500/50 text-xs font-mono uppercase tracking-wider text-sage-400",
  "table-row": "border-b border-forest-500/30 last:border-b-0 hover:bg-forest-750/50 transition-colors",
  "table-cell": "px-4 py-3 align-middle",
  "table-cell-mono": "font-mono",
  "table-cell-strong": "font-medium",
  "count-strong": "font-semibold",
  "button-danger":
    "bg-red-700 hover:bg-red-800 text-white text-sm font-medium leading-none px-4 py-2.5 h-10 rounded-full transition-colors",
  "button-danger-hover": "transition-colors hover:bg-red-800",
  dialog: "m-auto w-full max-w-md rounded-2xl border border-forest-500/60 bg-forest-900 p-6 shadow-2xl",
  "dialog-wide": "max-w-3xl",
  "toast-region": "fixed bottom-4 right-4 left-4 z-50 flex flex-col items-end gap-2",
  toast:
    "flex w-full max-w-sm items-start gap-3 rounded-xl border border-forest-500/60 bg-forest-900 px-4 py-3 text-sm leading-normal text-sage-100 shadow-xl",
  "toast-icon-success": "text-emerald-400",
  "toast-icon-error": "text-red-400",
  thumb: "rounded-lg border border-forest-500/50 bg-forest-850 object-contain",
  "thumb-selected": "border-sage-300 ring-1 ring-sage-300",
  "thumb-focus":
    "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sage-100",
  dropzone: "rounded-2xl border border-dashed border-forest-500/60 bg-forest-900/60 p-6 text-center",
  skeleton: "motion-safe:animate-pulse rounded-lg bg-forest-800",
  spinner: "size-4 motion-safe:animate-spin",
  "stat-value":
    "font-display text-3xl font-bold leading-none tracking-tight text-sage-100",
  "stat-value-amber":
    "font-display text-3xl font-bold leading-none tracking-tight text-amber-400",
  "stat-label-upper":
    "text-xs font-mono uppercase tracking-wider text-sage-400",
  "stat-subtext":
    "text-xs font-normal text-sage-500",
  "badge-success":
    "inline-flex items-center px-2.5 py-0.5 rounded text-xs font-mono bg-forest-800 text-emerald-400 border border-forest-500/70",
  "badge-warning":
    "inline-flex items-center px-2.5 py-0.5 rounded text-xs font-mono bg-forest-800 text-amber-400 border border-forest-500/70",
  "badge-info":
    "inline-flex items-center px-2.5 py-0.5 rounded text-xs font-mono bg-forest-800 text-blue-300 border border-forest-500/70",
  "badge-code":
    "inline-flex items-center font-mono text-xs px-2.5 py-0.5 rounded-md bg-forest-800 text-sage-300 border border-forest-500/50",
  "quick-action-pill":
    "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono border border-forest-500/60 bg-forest-800 hover:bg-forest-750 text-sage-200 shadow-sm transition-colors",
  "bar-track":
    "h-2.5 w-full rounded-full bg-forest-800 overflow-hidden",
  "bar-fill":
    "h-full rounded-full bg-sage-300 transition-all duration-500",
  "attention-card":
    "flex items-start justify-between gap-4 p-4 rounded-2xl border border-forest-500/50 bg-forest-800/60",
  "code-box":
    "rounded-2xl border border-forest-500/50 bg-forest-950 text-sage-100 overflow-hidden shadow-lg",
  "code-header":
    "flex items-center justify-between border-b border-forest-500/50 bg-forest-900/80 px-4 py-2 text-xs font-mono text-sage-400",
  "code-pre":
    "p-4 text-xs sm:text-sm font-mono overflow-x-auto leading-relaxed text-sage-200",
  "output-box":
    "rounded-2xl border border-forest-500/50 bg-forest-900 p-4 font-mono text-xs sm:text-sm leading-relaxed text-sage-200",
  "interactive-pane":
    "flex flex-col gap-3 rounded-2xl border border-forest-500/50 bg-forest-800 p-6 shadow-md",
  "tag-pill":
    "inline-flex items-center px-3 py-1 rounded-full text-xs font-mono border border-forest-500/50 bg-forest-800 text-sage-300",
  "project-metric-grid": "grid grid-cols-2 sm:grid-cols-4 gap-2.5 py-3",
  "project-metric-box":
    "flex flex-col gap-0.5 p-2.5 rounded-lg border border-forest-500/40 bg-forest-800/50",
  "project-metric-value":
    "font-mono text-sm sm:text-base font-bold text-sage-100",
  "project-metric-label":
    "text-xs font-mono text-sage-400",
  "kpi-crosshair-grid":
    "grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-forest-500/50 border border-forest-500/50 rounded-2xl bg-forest-800/70 overflow-hidden shadow-xl",
  "kpi-crosshair-cell":
    "flex flex-col justify-between p-6 sm:p-7 hover:bg-forest-750/50 transition-colors",
  "kpi-num":
    "font-display text-4xl sm:text-5xl font-bold tracking-tight text-sage-100 leading-none",
  "kpi-label":
    "text-xs font-mono uppercase tracking-wider text-sage-300 font-semibold mb-2",
  "kpi-desc":
    "text-xs sm:text-sm font-normal text-sage-400 mt-2 leading-snug",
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
