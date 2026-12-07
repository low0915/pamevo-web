"use client";

import { useState } from "react";
import { MinusIcon, PlusIcon } from "@phosphor-icons/react";
import {
  FAQ,
  FAQ_ZH,
  FAQ_BM,
  FAQ_GROUPS,
  type Faq as FaqItem,
} from "@/lib/content";
import { useCopy, useLocale } from "@/lib/locale";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Frequently asked questions, closing the home page after the testimonials,
 * and each product guide with its own (`content`).
 *
 * The home page's sixteen are split into tabs (FAQ_GROUPS in lib/content.ts),
 * so the list is four or five rows long rather than sixteen. A guide's five or
 * six are short enough already and print as one list.
 *
 * Every question is rendered whichever tab is selected; the others are only
 * `hidden`. So all the answers are in the server-rendered HTML, which is what
 * the FAQPage node in lib/schema.ts describes, and search engines read every
 * one. Native <details>/<summary>: keyboard and screen-reader support for free.
 * The first question in each list starts open.
 */
export function Faq({
  content,
}: {
  /** A page's own questions, in place of the home page's. The product guides
      pass theirs, which are English only like the guides themselves. */
  content?: { eyebrow: string; heading: string; items: FaqItem[] };
} = {}) {
  const translated = useCopy(FAQ, { ZH: FAQ_ZH, BM: FAQ_BM });
  const { locale } = useLocale();
  const copy = content ?? translated;
  const [tab, setTab] = useState(0);

  /* The home page's groups, or one untitled group of everything. */
  const groups = content
    ? [{ label: null, items: copy.items.map((_, i) => i) }]
    : FAQ_GROUPS.map((group) => ({
        label:
          locale === "ZH"
            ? group.label.zh
            : locale === "BM"
              ? group.label.ms
              : group.label.en,
        items: group.items,
      }));
  const tabbed = groups.length > 1;

  return (
    <section aria-labelledby="faq-heading" className="relative bg-bg pb-16 md:pb-20">
      {/* Same full-width gutters as the testimonials above. On desktop the
          heading takes a left column and stays pinned while the list scrolls
          past it. */}
      <div className="grid gap-8 px-6 md:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="text-xs font-medium tracking-[0.2em] text-ink-2 uppercase md:text-sm">
              {copy.eyebrow}
            </p>
            <h2
              id="faq-heading"
              className="mt-4 text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.05] font-medium tracking-tighter text-balance text-ink"
            >
              {copy.heading}
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.06} className="min-w-0 lg:col-span-8">
          {tabbed && (
            /* Scrolls sideways on a narrow phone rather than wrapping, so the
               tabs stay one row. The negative margin lets them run to the
               screen edge while the first one still lines up with the list. */
            <div
              role="tablist"
              aria-label={copy.heading}
              className="-mx-6 mb-6 flex gap-2 overflow-x-auto px-6 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0 [&::-webkit-scrollbar]:hidden"
            >
              {groups.map((group, g) => {
                const active = g === tab;
                return (
                  <button
                    key={g}
                    type="button"
                    role="tab"
                    id={`faq-tab-${g}`}
                    aria-selected={active}
                    aria-controls={`faq-panel-${g}`}
                    onClick={() => setTab(g)}
                    className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium tracking-tight whitespace-nowrap transition-[background-color,color,border-color] duration-200 ease-[var(--ease-out)] ${
                      active
                        ? "border-ink bg-ink text-bg"
                        : "border-line text-ink-2 hover:border-ink-3 hover:text-ink"
                    }`}
                  >
                    {group.label}
                  </button>
                );
              })}
            </div>
          )}

          {groups.map((group, g) => (
            <ul
              key={g}
              {...(tabbed
                ? {
                    role: "tabpanel",
                    id: `faq-panel-${g}`,
                    "aria-labelledby": `faq-tab-${g}`,
                  }
                : {})}
              hidden={g !== tab}
              className="border-t border-line"
            >
              {group.items.map((index, i) => {
                const item = copy.items[index];
                return (
                  <li key={index} className="border-b border-line">
                    <details open={i === 0} className="group">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-3.5 text-left md:py-4 [&::-webkit-details-marker]:hidden">
                        <h3 className="text-[15px] font-medium tracking-tight text-ink md:text-base">
                          {item.q}
                        </h3>
                        <PlusIcon aria-hidden size={16} weight="bold" className="shrink-0 text-ink-2 group-open:hidden" />
                        <MinusIcon aria-hidden size={16} weight="bold" className="hidden shrink-0 text-ink-2 group-open:block" />
                      </summary>
                      <p className="-mt-1 pb-4 text-[15px] leading-relaxed text-ink-2 md:pr-12">
                        {item.a}
                      </p>
                    </details>
                  </li>
                );
              })}
            </ul>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
