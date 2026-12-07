import Image from "next/image";
import Link from "next/link";

import { Faq } from "@/components/sections/Faq";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SEO } from "@/lib/content";
import { GUIDES, guideProducts, type Guide } from "@/lib/guides";
import { PRODUCTS } from "@/lib/products";

/**
 * A product guide: /aluminium-windows-malaysia and its three siblings.
 *
 * Built from parts the site already has rather than a new design: PageHero to
 * open (it carries the h1), the product page's card for the range, the home
 * page's FAQ to close. What is new is the prose in between, which is the reason
 * the page exists: see lib/guides.ts.
 *
 * A server component. Every word, and every link to a product page, is in the
 * HTML a crawler fetches, not added after hydration.
 */
export function GuideBody({ guide }: { guide: Guide }) {
  const products = guideProducts(guide.range.products);
  const others = GUIDES.filter((g) => g.key !== guide.key);
  const productHref = (slug: string) => `${SEO.products.path}/${slug}`;
  const productName = (slug: string) =>
    PRODUCTS.find((p) => p.slug === slug)!.title;

  return (
    <main className="flex-1">
      <PageHero
        eyebrow={guide.hero.eyebrow}
        headline={guide.hero.headline}
        body={guide.hero.body}
        cta={{ label: guide.hero.cta, href: "#systems" }}
        image={guide.hero.image}
      />

      <section className="px-6 pt-10 pb-16 md:px-8 md:pt-12 md:pb-24 lg:px-10">
        <div className="mx-auto w-full max-w-[1440px]">
          {/* Matches the BreadcrumbList in the page's JSON-LD. */}
          <nav
            aria-label="Breadcrumb"
            className="font-mono text-xs tracking-tight text-ink-3 uppercase"
          >
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href={SEO.products.path} className="hover:text-ink">
                  Our Products
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-ink-2">
                {guide.hero.eyebrow}
              </li>
            </ol>
          </nav>

          {/* The intro: heading left, prose right, the grid the FAQ uses. */}
          <div className="mt-10 grid gap-6 md:mt-14 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-4">
              <h2 className="text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.05] font-medium tracking-tighter text-balance text-ink">
                {guide.intro.heading}
              </h2>
            </Reveal>
            <Reveal delay={0.06} className="lg:col-span-8">
              <div className="grid max-w-[68ch] gap-4 text-base leading-relaxed text-ink-2 md:text-lg">
                {guide.intro.paragraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* The types, each with links to the products that are that type. The
          hero's button lands here; scroll-mt clears the header island. */}
      <section
        id="types"
        className="scroll-mt-28 px-6 pb-16 md:px-8 md:pb-24 lg:px-10"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          <h2 className="text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.05] font-medium tracking-tighter text-balance text-ink">
            {guide.types.heading}
          </h2>
          <ul className="mt-8 border-t border-line">
            {guide.types.items.map((item) => (
              <li
                key={item.name}
                className="grid gap-3 border-b border-line py-6 md:py-8 lg:grid-cols-12 lg:gap-10"
              >
                <h3 className="text-xl font-medium tracking-tight text-ink lg:col-span-4 md:text-2xl">
                  {item.name}
                </h3>
                <div className="lg:col-span-8">
                  <p className="max-w-[68ch] text-base leading-relaxed text-ink-2">
                    {item.body}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                    {item.products.map((slug) => (
                      <li key={slug}>
                        <Link
                          href={productHref(slug)}
                          className="text-base font-medium tracking-tight text-ink underline decoration-[rgb(126_133_140/0.5)] decoration-1 underline-offset-[6px] hover:decoration-ink"
                        >
                          {productName(slug)} →
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The range, as the product page's "More in" cards, then the way into
          the full catalogue, which stays the place to browse everything. */}
      <section
        id="systems"
        className="scroll-mt-28 px-6 pb-16 md:px-8 md:pb-24 lg:px-10"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          <h2 className="text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.05] font-medium tracking-tighter text-balance text-ink">
            {guide.range.heading}
          </h2>
          <ul className="mt-8 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
            {products.map((product) => (
              <li key={product.slug}>
                <Link
                  href={productHref(product.slug)}
                  className="glass glass-flat glass-rim block overflow-hidden rounded-[8px] transition-transform duration-[160ms] ease-[var(--ease-out)] hover:-translate-y-0.5"
                >
                  <span className="relative block aspect-[4/3] w-full bg-surface-2">
                    <Image
                      src={product.images[0].src}
                      alt={product.images[0].alt}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      quality={60}
                      className="object-cover"
                    />
                  </span>
                  <span className="block p-4">
                    <span className="block font-mono text-xs tracking-tight text-ink-3 uppercase">
                      {product.category}
                    </span>
                    <span className="mt-1 block text-base leading-snug tracking-tight text-ink">
                      {product.title}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              href={`${SEO.products.path}#${guide.system}`}
              className="text-base font-medium tracking-tight text-ink underline decoration-[rgb(126_133_140/0.5)] decoration-1 underline-offset-[6px] hover:decoration-ink"
            >
              Browse every product in the catalogue →
            </Link>
            <Link
              href={SEO.contact.path}
              className="inline-flex items-center rounded-full bg-ink px-5 py-2.5 text-base font-medium tracking-tight text-bg transition-transform duration-[160ms] ease-[var(--ease-out)] hover:-translate-y-0.5 active:translate-y-0"
            >
              Get a quotation
            </Link>
          </div>
        </div>
      </section>

      <Faq content={guide.faq} />

      {/* The other three guides, so each is a link away from every other. */}
      <nav
        aria-label="More product guides"
        className="px-6 pb-20 md:px-8 md:pb-28 lg:px-10"
      >
        <div className="mx-auto w-full max-w-[1440px] border-t border-line pt-6">
          <h2 className="font-mono text-xs tracking-tight text-ink-3 uppercase">
            More product guides
          </h2>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
            {others.map((other) => (
              <li key={other.key}>
                <Link
                  href={other.seo.path}
                  className="text-base text-ink-2 hover:text-ink"
                >
                  {other.hero.headline.join(" ")} →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </main>
  );
}
