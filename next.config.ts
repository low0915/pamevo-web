import type { NextConfig } from "next";

import { PRODUCT_IMAGE_RENAMES } from "./lib/image-renames";
import { LEGACY_REDIRECTS } from "./lib/legacy-urls";

/** React's dev overlay compiles with `eval` and Turbopack hot-reloads over a
    websocket. Neither exists in the production bundle, so both allowances are
    scoped to dev rather than shipped. */
const isDev = process.env.NODE_ENV === "development";

/** Where the Google tag loads from and sends hits to (Google's documented CSP
    hosts for GA4). */
const GA_HOSTS = {
  script: "https://*.googletagmanager.com",
  beacon:
    "https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
};

/**
 * The site is static and same-origin apart from Google Analytics (started only
 * after analytics consent, see components/site/CookieConsent.tsx) and the
 * footer's map embed. Every directive is `'self'` unless a comment says why not.
 */
const CSP = [
  "default-src 'self'",
  // Next inlines the hydration payload (`self.__next_f.push(...)`) directly in
  // the HTML. Removing 'unsafe-inline' means nonces, and nonces mean rendering
  // every request dynamically.
  //
  // The site does now take user input, at /contact. That input is never
  // rendered back to any page — it is validated in app/api/contact/route.ts and
  // sent as the plain-text body of an email — so there is still no injection
  // sink here for 'unsafe-inline' to widen. If a submission ever becomes
  // visible on the site, this trade needs revisiting.
  //
  // Google Analytics is allowlisted here and on connect-src and img-src. Note
  // that allowlisting is not the gate: the gate is the cookie plugin's opt-in
  // mode, which starts the tag only after analytics consent. CSP only decides
  // whether the script may load once consent has let it off the leash.
  `script-src 'self' 'unsafe-inline' ${GA_HOSTS.script}${isDev ? " 'unsafe-eval'" : ""}`,
  // 15 `style={{}}` props render as style attributes, which style-src-attr
  // rejects without this.
  "style-src 'self' 'unsafe-inline'",
  // `.grain` paints an inline data: SVG — see app/globals.css.
  `img-src 'self' data: blob: ${GA_HOSTS.beacon}`,
  // next/font self-hosts Geist; nothing is fetched from fonts.googleapis.com.
  "font-src 'self'",
  // public/hero-video.mp4, played by the hero.
  "media-src 'self'",
  `connect-src 'self' ${GA_HOSTS.beacon}${isDev ? " ws:" : ""}`,
  // The footer's Google Maps embed (FOOTER.mapEmbed). Frames only; no Google
  // script runs on the page itself.
  "frame-src https://www.google.com https://maps.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  images: {
    /**
     * Required as of Next 16, and it defaults to `[75]` ALONE.
     *
     * This is not a tuning knob, it is a bug fix. The codebase already passes
     * `quality` per image — 78 on the catalogue hero, 60 on the row thumbnails,
     * 50 on the variant strip — and without this list every one of them was
     * being silently coerced to the nearest allowed value, which is 75. The
     * per-image tuning had been doing nothing at all.
     *
     * Every value here is one an Image in this repo actually asks for. Adding a
     * new `quality` prop means adding it here too, or it snaps to a neighbour.
     */
    qualities: [50, 60, 70, 75, 78, 80],

    /**
     * AVIF first, WebP behind it. The default in this version is WebP alone.
     * AVIF is roughly 20% smaller and roughly 50% slower to encode; on a
     * catalogue of stills that are encoded once and then cached, that trade is
     * obviously worth taking. Order matters — the first entry matching the
     * request's Accept header wins.
     */
    formats: ["image/avif", "image/webp"],

    /**
     * 31 days, where the default is 4 hours.
     *
     * Nothing in public/ changes between deploys and the filenames are stable,
     * so re-deriving them six times a day buys nothing. It costs something,
     * too: several sources are multi-megabyte (stats-extrusion.png is 8.3 MB of
     * photographic content in a PNG container), and the first request at each
     * size pays for sharp to decode the original. Caching for a month means
     * that is paid once rather than on a loop.
     */
    minimumCacheTTL: 2678400,

    /**
     * Show optimised images in the browser rather than download them.
     *
     * Next 15+ defaults to `attachment`, so "Open image in new tab" on any
     * photo downloaded an .avif file instead of displaying it. That default
     * exists to stop scripts embedded in SVGs from running; it only matters
     * with `dangerouslyAllowSVG`, which this config does not set, so `inline`
     * costs nothing here. Turn SVG on and this has to go back to `attachment`.
     */
    contentDispositionType: "inline",
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: CSP },
          // frame-ancestors already covers this for modern browsers; kept for
          // the ones that only understand the legacy header.
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },

  /** The WordPress URLs this build inherits (lib/legacy-urls.ts), and the
      product photos' old numbered file names (lib/image-renames.ts). */
  async redirects() {
    return [
      ...LEGACY_REDIRECTS,
      ...Object.entries(PRODUCT_IMAGE_RENAMES).map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
