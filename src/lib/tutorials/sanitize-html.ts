// Pure, zero-dependency HTML sanitizer for rich tutorial book content.
// Preserves semantic HTML, inline Skitch SVGs (including <foreignObject> labels),
// pre-rendered KaTeX MathML/HTML, and <pre class="mermaid"> blocks while stripping
// active script execution vectors, event handlers, dangerous URL schemes, and
// unsafe CSS expressions. Safe to import from client, server, and Node tests.

const BLOCK_STRIP_TAGS = [
  "script",
  "style",
  "iframe",
  "object",
  "applet",
  "form",
  "noscript",
  "template",
] as const;

const VOID_OR_INTERACTIVE_STRIP_TAGS = [
  "embed",
  "base",
  "meta",
  "link",
  "input",
  "textarea",
  "select",
  "button",
  "isindex",
] as const;

const URL_ATTR_RE =
  /(\s+)(href|xlink:href|src|action|poster|data|background)(\s*=\s*)(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/gi;

const EVENT_OR_DANGEROUS_ATTR_RE =
  /\s+(?:on[a-z]+|srcdoc|formaction)(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?/gi;

const STYLE_ATTR_RE =
  /(\s+style\s*=\s*)(?:"([^"]*)"|'([^']*)')/gi;

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&#x([0-9a-f]+);?/gi, (_, hex) => {
      const code = Number.parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : "";
    })
    .replace(/&#([0-9]+);?/g, (_, dec) => {
      const code = Number.parseInt(dec, 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : "";
    })
    .replace(/&colon;/gi, ":")
    .replace(/&newline;/gi, "\n")
    .replace(/&tab;/gi, "\t")
    .replace(/&amp;/gi, "&");
}

function isSafeUrlValue(raw: string, attrName: string): boolean {
  const decoded = decodeHtmlEntities(raw);
  // Strip ASCII whitespace and control characters that browsers ignore in schemes
  const normalized = decoded.replace(/[\u0000-\u0020\u007f]+/g, "").toLowerCase();

  if (!normalized) return true;
  if (normalized.startsWith("#")) return true;
  if (normalized.startsWith("/") && !normalized.startsWith("//")) return true;
  if (normalized.startsWith("./") || normalized.startsWith("../")) return true;

  if (normalized.startsWith("https://") || normalized.startsWith("http://")) {
    return true;
  }

  if (attrName === "href" || attrName === "xlink:href") {
    if (normalized.startsWith("mailto:") || normalized.startsWith("tel:")) {
      return true;
    }
  }

  // Allow strictly safe raster data URIs on src attributes (block svg+xml / html)
  if (attrName === "src") {
    if (/^data:image\/(?:png|jpe?g|webp|gif);base64,[a-z0-9+/=]+$/i.test(normalized)) {
      return true;
    }
  }

  // Block javascript:, vbscript:, data:, file:, protocol-relative //, etc.
  return false;
}

function sanitizeStyleValue(raw: string): string | null {
  const decoded = decodeHtmlEntities(raw).toLowerCase();
  if (
    decoded.includes("expression(") ||
    decoded.includes("javascript:") ||
    decoded.includes("vbscript:") ||
    decoded.includes("@import") ||
    decoded.includes("behavior:") ||
    decoded.includes("-moz-binding")
  ) {
    return null;
  }

  // Block any url(...) unless it is a local SVG fragment like url(#grad-1)
  const urlCalls = decoded.match(/url\s*\([^)]*\)/g);
  if (urlCalls) {
    for (const call of urlCalls) {
      const inner = call
        .replace(/^url\s*\(\s*/i, "")
        .replace(/\s*\)$/, "")
        .replace(/^["']|["']$/g, "")
        .trim();
      if (!inner.startsWith("#")) {
        return null;
      }
    }
  }

  return raw;
}

/**
 * Sanitizes a tutorial chapter HTML string before rendering with
 * `dangerouslySetInnerHTML` or persisting admin-authored rich HTML.
 */
export function sanitizeBookHtml(input: string): string {
  if (!input) return "";

  let html = input;

  // 1. Strip dangerous tags along with their inner content (loop handles nesting)
  for (const tag of BLOCK_STRIP_TAGS) {
    const pairedRe = new RegExp(`<${tag}\\b[^>]*>[\\s\\S]*?<\\/${tag}\\s*>`, "gi");
    let prev: string;
    do {
      prev = html;
      html = html.replace(pairedRe, "");
    } while (html !== prev);

    // Also strip any unclosed or self-closing variants
    html = html.replace(new RegExp(`<${tag}\\b[^>]*\\/?>`, "gi"), "");
    html = html.replace(new RegExp(`<\\/${tag}\\s*>`, "gi"), "");
  }

  // 2. Strip dangerous void/embedding/form tags (open and close)
  for (const tag of VOID_OR_INTERACTIVE_STRIP_TAGS) {
    html = html.replace(new RegExp(`<\\/?${tag}\\b[^>]*\\/?>`, "gi"), "");
  }

  // 3. Process opening tags to scrub event handlers, dangerous URLs, and unsafe styles
  html = html.replace(/<([a-z][a-z0-9:-]*)(\s+[^>]*)?>/gi, (full, tagName: string, rawAttrs?: string) => {
    if (!rawAttrs) return full;

    // Leave Mermaid source text alone inside tags; pre.mermaid has no risky attrs
    let attrs = rawAttrs.replace(EVENT_OR_DANGEROUS_ATTR_RE, "");

    attrs = attrs.replace(
      URL_ATTR_RE,
      (match, ws: string, attr: string, eq: string, dq?: string, sq?: string, uq?: string) => {
        const value = dq ?? sq ?? uq ?? "";
        if (!isSafeUrlValue(value, attr.toLowerCase())) {
          return "";
        }
        return match.startsWith(ws) ? match : `${ws}${attr}${eq}"${value}"`;
      },
    );

    attrs = attrs.replace(STYLE_ATTR_RE, (match, prefix: string, dq?: string, sq?: string) => {
      const value = dq ?? sq ?? "";
      const safe = sanitizeStyleValue(value);
      return safe === null ? "" : match;
    });

    return `<${tagName}${attrs}>`;
  });

  return html;
}
