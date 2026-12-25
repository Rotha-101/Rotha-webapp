import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    root: path.resolve(__dirname),
  },
  // images.qualities stays at the v16 default [75]. Every image on this site is a
  // flat UI screenshot; 75 is ample, and a `quality` prop outside the allow-list
  // coerces silently rather than erroring, so widening it only hides mistakes.
  //
  // reactCompiler: OFF. This page is RSC-heavy and effectively static — there is
  // no re-render pressure to optimise, and the Babel pass costs real build time.
  //
  // experimental.viewTransition: OFF. Still experimental in 16.2.12, and a
  // single-page site has no route navigations to animate.
  //
  // cssChunking: left at its default (true).
  //
  // experimental.inlineCss: measured OFF-vs-ON in Phase 13 (rule: keep only if
  // mobile FCP and LCP both improve >=50 ms with no category regression).
  // Verdict pending final comparison; numbers recorded in PHASE-13 file.

  // The OG route reads the TTF through join(process.cwd(), …), which output file
  // tracing cannot follow statically. Without this the route 500s on a
  // serverless or standalone host while working perfectly in `next start`.
  outputFileTracingIncludes: {
    "/opengraph-image": ["./src/assets/fonts/BricolageGrotesque-Bold.ttf"],
  },
  // CMS images: production uploads live on Vercel Blob's public host, which
  // next/image will only optimise once it is allow-listed. Local uploads are
  // same-origin (/uploads/…) and need no entry.
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
    ],
  },
  experimental: {
    // Admin image uploads go through a Server Action. Uploads are capped at
    // 4 MB in src/lib/media/process.ts because Vercel rejects request bodies
    // over 4.5 MB; the default 1 MB action limit would reject them first.
    serverActions: { bodySizeLimit: "4.5mb" },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-DNS-Prefetch-Control", value: "off" },
          { key: "X-Download-Options", value: "noopen" },
          { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Cross-Origin-Resource-Policy", value: "same-site" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
          // Deliberately NO script-src: a nonce CSP would force dynamic
          // rendering (per the Next CSP guide), and with no script-src the
          // JSON-LD blocks, gtag and hydration scripts can never be blocked.
          {
            key: "Content-Security-Policy",
            value:
              "base-uri 'self'; form-action 'self'; frame-ancestors 'none'; object-src 'none'",
          },
        ],
      },
      {
        source: "/api/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
};

export default nextConfig;
