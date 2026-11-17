/**
 * The `typography` and `components` key names must stay exactly in sync with
 * DESIGN.md's front matter — scripts/check-tokens.mjs compares the two lists
 * and fails the build on any added, missing or renamed key. Values may differ.
 *
 * To restyle the site: paste new values here, update the font lines in
 * globals.css, run `npm run verify`.
 */

export const typography = {
  "display-xl": "font-display text-5xl lg:text-6xl font-bold leading-none tracking-tight",
  "display-lg": "font-display text-4xl lg:text-5xl font-bold leading-none tracking-tight",
  "display-md": "font-display text-3xl lg:text-4xl font-semibold leading-tight tracking-tight",
  "display-sm": "font-display text-2xl lg:text-3xl font-semibold leading-tight tracking-tight",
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
    "font-display text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight",
  "display-lg":
    "font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight",
  "display-md":
    "font-display text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight tracking-tight",
  "display-sm":
    "font-display text-xl sm:text-2xl lg:text-3xl font-semibold leading-snug tracking-tight",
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
    "bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-100 text-sm font-medium leading-none px-4 py-2.5 h-9 rounded-md transition-colors cursor-pointer",
  "button-secondary":
    "bg-white text-neutral-900 border border-neutral-200 hover:bg-neutral-50 dark:bg-neutral-900 dark:text-neutral-100 dark:border-neutral-800 dark:hover:bg-neutral-800 text-sm font-medium leading-none px-4 py-2.5 h-9 rounded-md transition-colors cursor-pointer",
  "button-icon-circular":
    "bg-white text-neutral-900 border border-neutral-200 hover:bg-neutral-50 dark:bg-neutral-900 dark:text-neutral-100 dark:border-neutral-800 dark:hover:bg-neutral-800 size-9 rounded-md transition-colors flex items-center justify-center",
  "button-text-link":
    "bg-transparent text-neutral-900 hover:text-neutral-600 dark:text-neutral-100 dark:hover:text-neutral-300 text-sm font-medium leading-none transition-colors",
  "text-link":
    "bg-transparent text-neutral-900 hover:text-neutral-600 dark:text-neutral-100 dark:hover:text-neutral-300 text-sm font-normal leading-normal transition-colors",
  "top-nav":
    "bg-white/80 dark:bg-black/80 backdrop-blur-md text-neutral-900 dark:text-neutral-100 border-b border-neutral-200/80 dark:border-neutral-800/80 text-sm font-medium leading-snug h-14",
  "nav-pill-group":
    "bg-neutral-100 dark:bg-neutral-900/60 text-neutral-900 dark:text-neutral-100 text-sm font-medium leading-snug p-1 border border-neutral-200 dark:border-neutral-800 rounded-lg",
  "feature-card":
    "bg-neutral-50/50 dark:bg-neutral-900/40 text-neutral-900 dark:text-neutral-100 border border-neutral-200 dark:border-neutral-800 rounded-xl p-6 transition-colors hover:border-neutral-300 dark:hover:border-neutral-700",
  "feature-icon-card":
    "bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 border border-neutral-200 dark:border-neutral-800 rounded-xl p-6 transition-colors hover:border-neutral-300 dark:hover:border-neutral-700",
  "category-tab":
    "bg-transparent text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 text-sm font-medium leading-snug px-3 py-1.5 rounded-md transition-colors",
  "avatar-circle":
    "bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 border border-neutral-200 dark:border-neutral-700 size-8 rounded-full font-medium flex items-center justify-center",
  "badge-pill":
    "bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200/80 dark:border-neutral-700/80 text-xs font-medium leading-snug px-2.5 py-0.5 rounded-md",
  footer:
    "bg-white dark:bg-black text-neutral-500 dark:text-neutral-400 border-t border-neutral-200 dark:border-neutral-800 text-sm font-normal leading-normal py-16",
} as const;

/** Extended token mappings for overrides and theme states. */
export const overrides = {
  wordmark:
    "font-sans text-base font-semibold tracking-tight text-neutral-900 dark:text-white",
  "wordmark-pill":
    "bg-neutral-950 text-white hover:bg-neutral-900 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-100 font-display text-sm font-bold tracking-tight px-3.5 h-9 rounded-lg border border-neutral-800 dark:border-neutral-200 transition-colors cursor-pointer inline-flex items-center justify-center shadow-xs select-none",
  "wordmark-dark":
    "font-sans text-xl font-semibold tracking-tight text-neutral-900 dark:text-white",
  "caption-muted": "text-xs font-normal leading-snug text-neutral-500 dark:text-neutral-400",
  "trust-wordmark":
    "font-sans text-sm font-medium tracking-tight text-neutral-500 dark:text-neutral-400",
  "trust-caption":
    "text-xs font-medium leading-snug tracking-wider uppercase text-neutral-500 dark:text-neutral-400",
  "hero-subhead": "text-base sm:text-lg font-normal leading-relaxed text-neutral-600 dark:text-neutral-400",
  "card-meta": "text-xs sm:text-sm font-normal leading-normal text-neutral-500 dark:text-neutral-400",
  "text-ink": "text-neutral-900 dark:text-white",
  "text-body": "text-neutral-600 dark:text-neutral-300",
  "text-muted": "text-neutral-500 dark:text-neutral-400",
  "text-on-dark": "text-neutral-900 dark:text-white",
  "text-on-dark-soft": "text-neutral-600 dark:text-neutral-400",
  "band-canvas": "bg-white dark:bg-black",
  "band-soft": "bg-neutral-50/60 dark:bg-neutral-950",
  "band-dark": "bg-neutral-950 dark:bg-black",
  "band-padding": "py-20 sm:py-24",
  "band-padding-compact": "py-10 sm:py-12",
  container: "mx-auto w-full max-w-7xl 2xl:max-w-screen-2xl px-4 sm:px-6 lg:px-8",
  "focus-ring":
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-white",
  "focus-ring-dark":
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
  "focus-ring-inline":
    "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-white",
  "control-radius": "rounded-md",
  "button-primary-press": "active:bg-neutral-800 dark:active:bg-neutral-200",
  "button-primary-hover": "transition-colors hover:bg-neutral-800 dark:hover:bg-neutral-200",
  "button-secondary-hover":
    "transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700",
  "link-hover": "transition-colors hover:text-neutral-900 dark:hover:text-white",
  "category-tab-hover": "transition-colors hover:text-neutral-900 dark:hover:text-white",
  "category-tab-active":
    "bg-white/90 text-neutral-950 border border-neutral-200/90 shadow-xs backdrop-blur-md dark:bg-white/15 dark:text-white dark:border-white/20 font-medium rounded-md transition-all duration-200 ease-out",
  "category-tab-inactive":
    "bg-transparent text-neutral-500 border border-transparent hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white hover:bg-neutral-200/40 dark:hover:bg-white/5 rounded-md transition-all duration-200 ease-out",
  "footer-link-hover": "transition-colors hover:text-neutral-900 dark:hover:text-white",
  "wordmark-hover": "transition-opacity hover:opacity-80",
  "button-disabled":
    "disabled:opacity-50 disabled:pointer-events-none",
  "button-icon-touch":
    "inline-flex items-center justify-center size-9 rounded-md border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors",
  "browser-frame": "rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 overflow-hidden shadow-2xs",
  "browser-frame-bar": "h-9 bg-neutral-50 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 px-3 flex items-center justify-between",
  "browser-frame-dot": "size-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700",
  "browser-frame-url":
    "h-5 rounded-md bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 font-mono text-xs text-neutral-500 dark:text-neutral-400 px-2 flex items-center",
  "hairline-top": "border-t border-neutral-200 dark:border-neutral-800",
  "hairline-bottom": "border-b border-neutral-200 dark:border-neutral-800",
  "sheet-backdrop": "backdrop:bg-black/60 backdrop-blur-xs",
  "footer-divider": "border-t border-neutral-200 dark:border-neutral-800",
  "footer-heading": "text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-neutral-100",
  "footer-link": "text-sm font-normal text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-colors",
  "skip-link":
    "sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-3 focus:rounded-md focus:bg-neutral-900 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white dark:focus:bg-white dark:focus:text-neutral-900",
  "avatar-tone-orange": "bg-orange-500/10 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400 border border-orange-500/20",
  "avatar-tone-pink": "bg-pink-500/10 text-pink-600 dark:bg-pink-500/20 dark:text-pink-400 border border-pink-500/20",
  "avatar-tone-violet": "bg-violet-500/10 text-violet-600 dark:bg-violet-500/20 dark:text-violet-400 border border-violet-500/20",
  "avatar-tone-emerald": "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 border border-emerald-500/20",
  "availability-dot": "size-2 rounded-full bg-emerald-500 animate-pulse",
  "availability-dot-muted": "size-2 rounded-full bg-neutral-400 dark:bg-neutral-600",
  "photo-frame": "overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800 shadow-xs",
  "tech-logo": "h-8 w-auto dark:brightness-110",
  "tech-logo-wide": "h-6 w-auto dark:brightness-110",
  "tech-logo-narrow": "h-10 w-auto dark:brightness-110",
  "tech-logo-slot": "flex size-10 shrink-0 items-center justify-center rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900",
  "client-logo": "h-6 w-auto object-contain opacity-70 hover:opacity-100 dark:opacity-50 dark:hover:opacity-90 dark:invert transition-opacity",
  "client-logo-sm": "h-5 w-auto object-contain opacity-70 hover:opacity-100 dark:opacity-50 dark:hover:opacity-90 dark:invert transition-opacity",
  "client-logo-lg": "h-7 w-auto object-contain opacity-70 hover:opacity-100 dark:opacity-50 dark:hover:opacity-90 dark:invert transition-opacity",
  "client-logo-slot": "flex h-8 items-center",
  "company-logo": "h-8 sm:h-9 w-auto max-w-36 object-contain transition-all",
  "date-range": "text-xs sm:text-sm font-normal tabular-nums text-neutral-500 dark:text-neutral-400",
  "contact-link":
    "bg-transparent text-neutral-900 dark:text-white text-sm font-medium underline underline-offset-4 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors",
  "availability-pill-dark":
    "inline-flex items-center gap-2 rounded-full border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 px-3 py-1 text-xs font-medium text-neutral-800 dark:text-neutral-200",
  "project-media-frame":
    "relative aspect-video w-full overflow-hidden rounded-xl border border-neutral-200/90 dark:border-neutral-800/90 bg-neutral-100 dark:bg-neutral-900 shadow-2xs transition-colors group-hover:border-neutral-300 dark:group-hover:border-neutral-700",
  "project-media-image":
    "h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105",
  "project-featured-badge":
    "inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400",
  "service-icon-box":
    "flex size-11 items-center justify-center rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 shadow-2xs transition-colors group-hover:border-neutral-300 dark:group-hover:border-neutral-700",
  "company-logo-slot":
    "flex items-center justify-center rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-2.5 shadow-2xs h-14 sm:h-16 w-36 sm:w-44 shrink-0",
  "bullet-dot": "mt-2 size-1.5 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-600",
  "timeline-badge":
    "inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 px-3.5 py-2 text-sm font-medium tabular-nums text-neutral-800 dark:text-neutral-200 shadow-2xs",
  "terminal-frame": "bg-neutral-950 dark:bg-black border border-neutral-800 rounded-xl shadow-lg overflow-hidden",
  "terminal-bar": "h-9 border-b border-neutral-800 bg-neutral-900/50 px-4 flex items-center justify-between",
  "terminal-dot": "size-2 rounded-full bg-neutral-700",
  "terminal-title": "font-mono text-xs font-normal text-neutral-400",
  "terminal-body":
    "p-5 font-mono text-xs sm:text-sm leading-relaxed text-neutral-300",
  "terminal-line-command": "text-white font-medium",
  "terminal-line-status": "text-emerald-400",
  "terminal-glyph": "text-emerald-400",
  "terminal-cursor": "select-none text-white font-bold",

  // ---- Admin (CMS) surfaces
  "admin-canvas": "bg-neutral-50 dark:bg-black",
  "admin-panel": "w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-6 shadow-2xs",
  "admin-sidebar": "border-r border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950",
  "admin-topbar": "border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950",
  "admin-nav-heading":
    "px-3 text-xs font-medium uppercase leading-snug tracking-wider text-neutral-500 dark:text-neutral-400",
  "admin-nav-link":
    "flex min-h-10 items-center gap-3 rounded-md px-3 text-sm font-medium leading-snug text-neutral-600 dark:text-neutral-400 transition-colors",
  "admin-nav-link-active": "bg-neutral-100 dark:bg-neutral-900 text-neutral-900 dark:text-white font-semibold",
  "admin-nav-link-hover":
    "transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-900 hover:text-neutral-900 dark:hover:text-white",
  input:
    "block w-full min-h-10 rounded-md border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-3 py-2 text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-600 transition-colors hover:border-neutral-300 dark:hover:border-neutral-700",
  "input-hover": "transition-colors hover:border-neutral-300 dark:hover:border-neutral-700",
  "input-invalid": "aria-invalid:border-red-600 dark:aria-invalid:border-red-500",
  "input-disabled":
    "disabled:bg-neutral-100 dark:disabled:bg-neutral-900 disabled:text-neutral-400 read-only:bg-neutral-50 dark:read-only:bg-neutral-900",
  textarea: "min-h-28 resize-y",
  "input-mono": "font-mono",
  select: "pr-8",
  checkbox: "size-4 shrink-0 rounded border-neutral-300 dark:border-neutral-700 accent-neutral-900 dark:accent-white",
  label: "text-sm font-medium leading-snug text-neutral-900 dark:text-white",
  "field-hint": "text-xs font-normal leading-normal text-neutral-500 dark:text-neutral-400",
  "field-error": "text-xs font-medium leading-snug text-red-600 dark:text-red-400",
  "char-count": "text-xs font-medium leading-snug tabular-nums text-neutral-500 dark:text-neutral-400",
  "char-count-over": "text-red-600 dark:text-red-400",
  "error-summary":
    "rounded-lg border border-red-200 dark:border-red-900/50 bg-red-50/50 dark:bg-red-950/30 p-4 text-sm leading-normal text-red-700 dark:text-red-300",
  notice:
    "rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-4 text-sm leading-normal text-neutral-700 dark:text-neutral-300",
  table: "w-full text-left text-sm leading-normal text-neutral-700 dark:text-neutral-300",
  "table-head":
    "border-b border-neutral-200 dark:border-neutral-800 text-xs font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-400",
  "table-row": "border-b border-neutral-200 dark:border-neutral-800 last:border-b-0 hover:bg-neutral-50/50 dark:hover:bg-neutral-900/30 transition-colors",
  "table-cell": "px-4 py-3 align-middle",
  "table-cell-mono": "font-mono",
  "table-cell-strong": "font-medium",
  "count-strong": "font-semibold",
  "button-danger":
    "bg-red-600 hover:bg-red-700 text-white text-sm font-medium leading-none px-4 py-2.5 h-9 rounded-md transition-colors",
  "button-danger-hover": "transition-colors hover:bg-red-700",
  dialog: "m-auto w-full max-w-md rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-6 shadow-xl",
  "dialog-wide": "max-w-3xl",
  "toast-region": "fixed bottom-4 right-4 left-4 z-50 flex flex-col items-end gap-2",
  toast:
    "flex w-full max-w-sm items-start gap-3 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-4 py-3 text-sm leading-normal text-neutral-900 dark:text-white shadow-lg",
  "toast-icon-success": "text-emerald-500",
  "toast-icon-error": "text-red-500",
  thumb: "rounded-md border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 object-contain",
  "thumb-selected": "border-neutral-900 dark:border-white ring-1 ring-neutral-900 dark:ring-white",
  "thumb-focus":
    "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-neutral-900 dark:peer-focus-visible:outline-white",
  dropzone: "rounded-xl border border-dashed border-neutral-300 dark:border-neutral-700 bg-neutral-50/50 dark:bg-neutral-950 p-6 text-center",
  skeleton: "motion-safe:animate-pulse rounded-md bg-neutral-100 dark:bg-neutral-800",
  spinner: "size-4 motion-safe:animate-spin",
  "stat-value":
    "font-sans text-3xl font-bold leading-none tracking-tight text-neutral-900 dark:text-white",
  "stat-value-amber":
    "font-sans text-3xl font-bold leading-none tracking-tight text-amber-600 dark:text-amber-500",
  "stat-label-upper":
    "text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400",
  "stat-subtext":
    "text-xs font-normal text-neutral-500 dark:text-neutral-400",
  "badge-success":
    "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800",
  "badge-warning":
    "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800",
  "badge-info":
    "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800",
  "badge-code":
    "inline-flex items-center font-mono text-xs px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800",
  "quick-action-pill":
    "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 hover:bg-neutral-50 dark:hover:bg-neutral-900 text-neutral-800 dark:text-neutral-200 shadow-2xs transition-colors",
  "bar-track":
    "h-2.5 w-full rounded-full bg-neutral-100 dark:bg-neutral-800 overflow-hidden",
  "bar-fill":
    "h-full rounded-full bg-neutral-900 dark:bg-neutral-200 transition-all duration-500",
  "attention-card":
    "flex items-start justify-between gap-4 p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30",
  "code-box":
    "rounded-xl border border-neutral-800 bg-neutral-950 text-neutral-100 overflow-hidden shadow-md",
  "code-header":
    "flex items-center justify-between border-b border-neutral-800 bg-neutral-900/60 px-4 py-2 text-xs font-mono text-neutral-400",
  "code-pre":
    "p-4 text-xs sm:text-sm font-mono overflow-x-auto leading-relaxed text-neutral-200",
  "output-box":
    "rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-4 font-mono text-xs sm:text-sm leading-relaxed text-neutral-800 dark:text-neutral-200",
  "interactive-pane":
    "flex flex-col gap-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-6 shadow-sm",
  "tag-pill":
    "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border border-neutral-200 dark:border-neutral-800 bg-neutral-100/60 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300",
  "project-metric-grid": "grid grid-cols-2 sm:grid-cols-4 gap-2.5 py-3",
  "project-metric-box":
    "flex flex-col gap-0.5 p-2.5 rounded-lg border border-neutral-200/90 dark:border-neutral-800/90 bg-neutral-50/60 dark:bg-neutral-900/40",
  "project-metric-value":
    "font-mono text-sm sm:text-base font-bold text-neutral-900 dark:text-white",
  "project-metric-label":
    "text-xs font-normal text-neutral-500 dark:text-neutral-400",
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
