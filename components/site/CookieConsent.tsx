"use client";

import { useEffect, useRef } from "react";
import * as cc from "vanilla-cookieconsent";
import { CONSENT } from "@/lib/content";
import { holdAutoplay, releaseAutoplay } from "@/lib/autoplay";
import { Z } from "@/lib/z";

/**
 * Bump when what the categories actually cover changes — the day a tracker is
 * added, not when the wording is tidied. A change re-asks everyone who has
 * already answered, which is right for the first case and rude for the second.
 */
const REVISION = 1;

/** Google Analytics 4 measurement ID (the Google tag). */
const GA_ID = "G-1FN3QTM4Z4";

/**
 * The Google tag, started only once analytics consent is given.
 *
 * Injected from here rather than written into the layout as a gated
 * `<script type="text/plain">`: React 19 hoists and dedupes `<script async
 * src>` on its own terms, and a tag it had moved or preloaded would no longer
 * be one the plugin controls. Starting it from the consent callbacks keeps the
 * gate in one place. Client-side navigations are counted by GA4's enhanced
 * measurement (browser history events), which is on by default.
 */
function startAnalytics() {
  if (document.getElementById("ga-gtag")) return;
  const w = window as unknown as {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  };
  w.dataLayer = w.dataLayer || [];
  // gtag must push the `arguments` object itself, not an array copy of it.
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer.push(arguments);
  };
  w.gtag("js", new Date());
  w.gtag("config", GA_ID);
  const script = document.createElement("script");
  script.id = "ga-gtag";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

/** How long a choice stands before it is asked again. */
const CONSENT_DAYS = 182;

/**
 * The copy, in the shape vanilla-cookieconsent wants it.
 *
 * A preferences section becomes a toggle by carrying `linkedCategory`; the ones
 * without it are prose. Order here is the order on screen.
 */
const EN = {
  consentModal: {
    label: CONSENT.banner.label,
    title: CONSENT.banner.title,
    description: CONSENT.banner.description,
    acceptAllBtn: CONSENT.banner.acceptAll,
    acceptNecessaryBtn: CONSENT.banner.acceptNecessary,
    showPreferencesBtn: CONSENT.banner.showPreferences,
    closeIconLabel: CONSENT.banner.closeIconLabel,
    footer: CONSENT.banner.footer,
  },
  preferencesModal: {
    title: CONSENT.preferences.title,
    acceptAllBtn: CONSENT.preferences.acceptAll,
    acceptNecessaryBtn: CONSENT.preferences.acceptNecessary,
    savePreferencesBtn: CONSENT.preferences.save,
    closeIconLabel: CONSENT.preferences.closeIconLabel,
    serviceCounterLabel: CONSENT.preferences.serviceCounterLabel,
    sections: [
      {
        title: CONSENT.preferences.intro.title,
        description: CONSENT.preferences.intro.description,
      },
      {
        title: CONSENT.preferences.necessary.title,
        description: CONSENT.preferences.necessary.description,
        linkedCategory: "necessary",
      },
      {
        title: CONSENT.preferences.analytics.title,
        description: CONSENT.preferences.analytics.description,
        linkedCategory: "analytics",
      },
      {
        title: CONSENT.preferences.marketing.title,
        description: CONSENT.preferences.marketing.description,
        linkedCategory: "marketing",
      },
      {
        title: CONSENT.preferences.more.title,
        description: CONSENT.preferences.more.description,
      },
    ],
  },
};

/**
 * Cookie consent, on vanilla-cookieconsent.
 *
 * Google Analytics is the one tracker, and it sits behind this choice rather
 * than in front of it: `startAnalytics` runs from the consent callbacks only
 * once the analytics category is allowed. A further tracker can go the same
 * way, or ship as `<script type="text/plain" data-category="analytics">`, inert
 * until the category it names is allowed, which the plugin swaps for a live
 * script at that moment. Two things follow from how that second route works,
 * and both are easy to get wrong later:
 *
 *   - Gated scripts must live in app/layout.tsx. The plugin collects
 *     `script[data-category]` once, inside `run()`. One placed in a page would
 *     mount after that sweep and stay inert for good.
 *   - So must anything carrying `data-cc="show-preferencesModal"`, for the same
 *     reason — see the footer's button.
 *
 * Structure follows components/ui/SmoothScroll.tsx: a client component that
 * renders nothing and exists only to run an effect. The whole configuration
 * sits here beside the `run()` that consumes it; only the strings leave, into
 * lib/content.ts.
 *
 * The panels are dressed in the site's own material rather than the plugin's:
 * `onModalReady` puts `.glass` and `.glass-rim` on them, which is why the CSS
 * is imported into a cascade layer in app/globals.css — see the note there.
 */
export function CookieConsent() {
  const started = useRef(false);

  useEffect(() => {
    // The plugin guards itself with a `window._ccRun` flag, but leaning on an
    // undocumented global for StrictMode's second pass is not a thing to do.
    if (started.current) return;
    started.current = true;

    // The plugin reads its stacking order from a variable it defaults to
    // 2147483647. Handed the documented scale instead, so the one place z
    // values are decided stays the one place they are decided.
    document.documentElement.style.setProperty(
      "--cc-z-index",
      String(Z.consent),
    );

    cc.run({
      autoShow: true,
      mode: "opt-in",
      revision: REVISION,
      // Must stay false. True puts `overflow: hidden !important` on the page
      // while the notice is up, which would strand Lenis mid-scroll and lurch
      // when it cleared. The notice interrupts the reader, not the page.
      disablePageInteraction: false,

      cookie: {
        name: "cc_cookie",
        expiresAfterDays: CONSENT_DAYS,
        sameSite: "Lax",
        path: "/",
      },

      guiOptions: {
        // A box, not a bar. The header is a floating island inside the page's
        // gutters; an edge-to-edge bar would read as a widget bolted under it.
        // This sits diagonally opposite, as the answer to it.
        consentModal: {
          layout: "box wide",
          position: "bottom left",
          equalWeightButtons: true,
          flipButtons: false,
        },
        preferencesModal: {
          layout: "box",
          position: "right",
          equalWeightButtons: true,
          flipButtons: false,
        },
      },

      categories: {
        necessary: { enabled: true, readOnly: true },
        // Google Analytics. Withdrawing consent deletes its `_ga*` cookies and
        // reloads, so the tag already running is unloaded rather than merely
        // left without its cookies.
        analytics: {
          autoClear: {
            cookies: [{ name: /^_ga/ }],
            reloadPage: true,
          },
        },
        marketing: {},
      },

      language: { default: "en", translations: { en: EN } },

      onModalReady: ({ modalName, modal }) => {
        modal.classList.add("glass", "glass-rim");
        // The notice does not freeze the page, so telling assistive tech the
        // rest of the document is inert would be untrue. The preferences panel
        // keeps its `aria-modal`, because that one genuinely is modal.
        if (modalName === "consentModal") modal.removeAttribute("aria-modal");
      },

      // The autoplay reads a wheel or a swipe as "the reader has taken over".
      // A dialog opening is neither, so it is said in words instead.
      // onConsent fires on every page load once a choice exists, and on the
      // first choice; onChange covers a later switch from "no" to "yes".
      onConsent: () => {
        if (cc.acceptedCategory("analytics")) startAnalytics();
      },
      onChange: () => {
        if (cc.acceptedCategory("analytics")) startAnalytics();
      },

      onModalShow: holdAutoplay,
      onModalHide: releaseAutoplay,
    });
  }, []);

  return null;
}
