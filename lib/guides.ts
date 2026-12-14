import type { Faq } from "./content";
import { PRODUCTS, type Product, type System } from "./products";

/**
 * The four product guides: /aluminium-windows-malaysia,
 * /aluminium-doors-malaysia, /entrance-doors-malaysia and /sunroom-malaysia.
 *
 * WHY THEY EXIST. The catalogue at /our-products is one URL holding all twenty
 * products, and its categories are fragments (#window, #door), which a crawler
 * never sees as separate pages. So the site had nothing to rank for "aluminium
 * windows Malaysia" except the home page, which is already trying to rank for
 * everything else. Each guide is one URL about one product family, with the
 * search phrase in its URL, title and h1.
 *
 * WHAT THEY ARE NOT. They do not replace the catalogue. The header menu still
 * opens /our-products, which stays the place to browse every product; each
 * guide sends its reader there ("Browse all ... in the catalogue") and to the
 * product pages. They are reached from the product pages' breadcrumbs, each
 * other and the sitemap.
 *
 * THE COPY. Every product claim is taken from that product's specification
 * bullets in lib/products.ts, and every company claim from copy the site
 * already prints (warranty, installers, showroom). Nothing here may say more
 * than those do. PA Projects is the subject throughout; MEVO is named only as
 * the system partner. English only: there are no /bm or /zh guides yet, so
 * these get no hreflang (see `languages` in lib/seo.ts).
 */

export type GuideKey = "windows" | "doors" | "entrance" | "sunroom";

export type Guide = {
  key: GuideKey;
  /** The catalogue filter this guide's "browse all" link opens. */
  system: Exclude<System, "all">;
  seo: { path: string; title: string; description: string };
  hero: {
    eyebrow: string;
    /** Set one to a line, as PageHero expects. Together they are the h1. */
    headline: string[];
    body: string;
    cta: string;
    image: { src: string; alt: string };
  };
  intro: { heading: string; paragraphs: string[] };
  types: {
    heading: string;
    items: { name: string; body: string; products: string[] }[];
  };
  /** Product slugs, in the order the cards print. */
  range: { heading: string; products: string[] };
  faq: { eyebrow: string; heading: string; items: Faq[] };
};

/** The company paragraph, shared by the three guides whose reader is buying a
    product rather than a structure. */
const SERVICE =
  "PA Projects handles the whole job from our showroom in Shah Alam: helping you choose the right system for each opening, assessing the site, supplying, installing with Certified MEVO Installers, and after-sales service once everything is in.";

const QUOTE =
  "Send us your drawings or photos of the openings, call us, or visit the showroom in Shah Alam, and our team will prepare a quotation for your project.";

const WARRANTY: Faq = {
  q: "Do they come with a warranty?",
  a: "Yes. Eligible window and door systems carry a 15-year product warranty, subject to the warranty terms and conditions.",
};

export const GUIDES: Guide[] = [
  {
    key: "windows",
    system: "window",
    seo: {
      path: "/aluminium-windows-malaysia",
      title: "Aluminium Windows in Malaysia: Types & Systems",
      description:
        "Aluminium windows in Malaysia: casement, sliding, awning, fixed and slimline panoramic windows, supplied and installed by PA Projects, Shah Alam.",
    },
    hero: {
      eyebrow: "Aluminium Windows",
      headline: ["Aluminium Windows", "in Malaysia"],
      body: "Casement, sliding, awning, fixed and slimline panoramic windows, built for heavy rain, strong sun and city noise, and supplied and installed by PA Projects.",
      cta: "See the window systems",
      image: {
        src: "/products/dm15-slimline-aluminium-panoramic-window-malaysia.jpg",
        alt: "Open bathroom with a freestanding tub beside a slimline panoramic sliding window looking over a coastal town",
      },
    },
    intro: {
      heading: "Choosing aluminium windows for Malaysia's climate",
      paragraphs: [
        "Windows in Malaysia work hard: heavy afternoon rain, strong sun most of the year and, in the cities, traffic noise. A well-made aluminium window deals with all three. The frame stays straight and does not rot or swell in the humidity, the seals and drainage keep driving rain out, and insulated glass cuts down both heat and noise.",
        "What separates one aluminium window from another is mostly what you cannot see: how thick the profile walls are, whether the frame has a thermal break, how many layers of sealing it uses and whose hardware opens it. Our window systems use profiles up to 3.0mm thick, thermal break insulation, multi-layer sealing and hardware from ROTO, HOPPE and Wehag.",
        SERVICE,
      ],
    },
    types: {
      heading: "Types of aluminium windows",
      items: [
        {
          name: "Casement windows",
          body: "Hinged at the side and opening like a door. A casement closes against its seals all round, which usually makes it tighter against wind, rain and noise than a sliding window, and it opens fully for ventilation. A good choice for bedrooms and rooms facing a busy road.",
          products: ["dm106-casement-window"],
        },
        {
          name: "Sliding windows",
          body: "The sashes slide past each other on a track, so nothing swings into the room or out over a corridor or balcony. Practical for kitchens, service yards and wide openings. DM132 has a concealed track, a double-hook lock with child lock and a foldable clothes drying rack; DM122/132 adds a double thermal break and opens floor to ceiling.",
          products: [
            "dm132-sliding-window",
            "dm122-132-side-pressure-sliding-window",
          ],
        },
        {
          name: "Awning windows",
          body: "An awning window tilts outwards to ventilate rather than swinging wide open. Both of ours have a 30° micro-ventilation position, so a room can air while the sash stays nearly closed: useful for bathrooms, kitchens and stairwells.",
          products: ["dm122-awning-window", "dm105-awning-window"],
        },
        {
          name: "Fixed windows",
          body: "A fixed window does not open, so it gives the most glass for the least frame, and it can be built big: DM1288 supports window types up to 6 metres high on a curtain-wall-grade reinforced mullion. Often combined with opening sashes beside or below it.",
          products: ["dm1288-fixed-window"],
        },
        {
          name: "Slimline panoramic windows",
          body: "A sliding window with the frame cut to a minimum, for a view that is almost all glass. DM15 has a 15mm interlock, stainless steel rollers and a concealed track that can be recessed into the surrounding structure on all sides.",
          products: ["dm15-slimline-panoramic-window"],
        },
      ],
    },
    range: {
      heading: "Our aluminium window systems",
      products: [
        "dm106-casement-window",
        "dm132-sliding-window",
        "dm122-132-side-pressure-sliding-window",
        "dm122-awning-window",
        "dm105-awning-window",
        "dm1288-fixed-window",
        "dm15-slimline-panoramic-window",
      ],
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Aluminium windows: common questions",
      items: [
        {
          q: "Aluminium or uPVC windows: which is better in Malaysia?",
          a: "Both are used here. Aluminium is stronger, so it can carry larger panes in slimmer frames, and it stands up well to long exposure to strong sun. uPVC insulates well but needs thicker frames for the same size of opening. With a thermal break and insulated glass, an aluminium window closes most of that insulation gap, which is why it suits large openings and modern facades.",
        },
        {
          q: "How much do aluminium windows cost in Malaysia?",
          a: `It depends on the size of each opening, the window type, the glass and the hardware, so we quote per project. ${QUOTE}`,
        },
        {
          q: "Which type of window is best for a bedroom?",
          a: "Usually a casement. It seals all round when closed, which helps keep out noise and rain, and it opens fully for fresh air. Where there is no room for a sash to swing, a sliding window is the practical alternative.",
        },
        {
          q: "Do aluminium windows help with heat and noise?",
          a: "Yes, when the system is built for it. Insulated glass, a thermal break in the frame and seals all round reduce the heat that comes through and the noise from outside. Actual results depend on the glass specification and the installation.",
        },
        {
          q: "Can you replace the windows in an existing house?",
          a: "Yes. Our window systems are used in renovation and replacement as well as in new builds, subject to a site assessment of the existing openings.",
        },
        WARRANTY,
      ],
    },
  },

  {
    key: "doors",
    system: "door",
    seo: {
      path: "/aluminium-doors-malaysia",
      title: "Aluminium Doors Malaysia: Sliding & Bifold Doors",
      description:
        "Aluminium sliding, lift-and-slide, bifold and slimline panoramic doors in Malaysia, supplied and installed by PA Projects from our Shah Alam showroom.",
    },
    hero: {
      eyebrow: "Aluminium Doors",
      headline: ["Aluminium Doors", "in Malaysia"],
      body: "Sliding, lift-and-slide, bifold and slimline panoramic doors that open a home to the garden, the pool or the balcony, supplied and installed by PA Projects.",
      cta: "See the door systems",
      image: {
        src: "/products/dm27-slimline-aluminium-panoramic-door-malaysia.jpg",
        alt: "Minimal lounge with a full-height two-panel panoramic door opening onto a lake ringed by mountains",
      },
    },
    intro: {
      heading: "Choosing aluminium doors for a Malaysian home",
      paragraphs: [
        "The big glass doors at the back of a house take more punishment than any window: monsoon rain against the threshold, daily use, and the full weight of large glass panels on the rollers. Aluminium suits the job because it is strong enough to carry wide, heavy panels in slim frames without warping in the heat and humidity.",
        "When you compare doors, look at the track and rollers, the locks and the drainage. Our door systems use German ROTO, KESENBERG and Hörmann hardware, multi-point hook locks, concealed drainage and up to six layers of sealing.",
        SERVICE,
      ],
    },
    types: {
      heading: "Types of aluminium doors",
      items: [
        {
          name: "Sliding and lift-and-slide doors",
          body: "The panels slide along a track, so the door takes up no room when open: the everyday choice for living rooms, balconies and patios. DM30/75 uses the German ROTO lift-and-slide system, so even a heavy panel moves easily, with six layers of sealing, dual locking points with four hook locks, and concealed drainage.",
          products: ["dm30-75-sliding-door"],
        },
        {
          name: "Slimline panoramic doors",
          body: "Sliding doors with the frame reduced to a thin line, so the opening reads as one sheet of glass. DM27 has a 27mm reinforced interlock, insulated glass, a Hörmann anti-theft hook lock and a HYUNDAI motorised system.",
          products: ["dm27-slimline-panoramic-door"],
        },
        {
          name: "Bifold doors",
          body: "The panels fold against each other and stack at one side, opening almost the whole width of the wall: ideal where a living room should open fully onto a garden or terrace. DM80 runs on high-load-bearing double-row rollers, with German KESENBERG hardware and a double-sided handle with an anti-theft key lock.",
          products: ["dm80-bifold-door"],
        },
        {
          name: "Window and door combinations",
          body: "A door set with windows alongside it, so a whole facade is built as one system. DM112 adds an opening safety guardrail with child lock and VBH and Mtuosi handles.",
          products: ["dm112-windowdoor-system"],
        },
      ],
    },
    range: {
      heading: "Our aluminium door systems",
      products: [
        "dm30-75-sliding-door",
        "dm27-slimline-panoramic-door",
        "dm80-bifold-door",
        "dm112-windowdoor-system",
      ],
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Aluminium doors: common questions",
      items: [
        {
          q: "Sliding or bifold: which door should I choose?",
          a: "A sliding door keeps its panels in the opening, so it never sticks out into the room or the garden, but part of the width always stays covered. A bifold folds its panels to one side and opens almost the full width, but the stacked panels need space when open. For daily use on a balcony or living room, sliding is simpler; to open a room completely to a terrace, choose bifold.",
        },
        {
          q: "Are large aluminium sliding doors secure?",
          a: "Ours lock at more than one point. DM30/75 has dual locking points with four hook locks, DM27 a Hörmann anti-theft hook lock, and DM80 a double-sided handle with an anti-theft key lock.",
        },
        {
          q: "Will rain come in under a sliding door?",
          a: "Drainage is the part to check. DM30/75 has concealed drainage and six layers of sealing to keep monsoon rain at the threshold. Correct installation, with the right sill detail, matters as much as the door itself.",
        },
        {
          q: "How much do aluminium doors cost in Malaysia?",
          a: `It depends on the size of the opening, the door type, the glass and the hardware, so we quote per project. ${QUOTE}`,
        },
        {
          q: "Can a sliding door be motorised?",
          a: "Yes. The DM27 Slimline Panoramic Door uses a HYUNDAI motorised system.",
        },
        WARRANTY,
      ],
    },
  },

  {
    key: "entrance",
    system: "entrance",
    seo: {
      path: "/entrance-doors-malaysia",
      title: "Aluminium Main Entrance Doors in Malaysia",
      description:
        "Aluminium main entrance doors in Malaysia: carved aluminium panels, flame-retardant cores and weather-resistant finishes, supplied and installed by PA Projects.",
    },
    hero: {
      eyebrow: "Entrance Doors",
      headline: ["Aluminium Entrance", "Doors in Malaysia"],
      body: "Main doors in carved and textured aluminium, with flame-retardant cores and weather-resistant finishes, supplied and installed by PA Projects.",
      cta: "See the entrance doors",
      image: {
        src: "/products/chasing-light-aluminium-entry-door-malaysia.jpg",
        alt: "Modern white house entrance with a ribbed charcoal entry door, a slim sidelight and a lit wall sconce",
      },
    },
    intro: {
      heading: "Why an aluminium main door",
      paragraphs: [
        "The main door is the first thing visitors see and the one door that has to keep everyone else out. In Malaysia it also stands in sun and rain all day, often without a deep porch to shelter it. Timber can swell, crack and fade under that; aluminium holds its shape and its finish.",
        "Our entrance doors are built around aluminium: precision-carved aluminium plates up to 6mm thick on the face, flame-retardant board or aluminium foil inside, weather-resistant coatings outside and sealing strips around the frame.",
        SERVICE,
      ],
    },
    types: {
      heading: "Our entrance door designs",
      items: [
        {
          name: "Fortune Deer",
          body: "Raw aluminium with a faux-copper spliced finish, a European-standard motorised integrated lock body, a flame-retardant core and a thermal break insulation system.",
          products: ["fortune-deer-entry-door"],
        },
        {
          name: "Chasing Light",
          body: "A built-in ambient light strip in the handle, automotive-grade sealing strips on all sides and a flame-retardant core. It can be combined with glass panels alongside the door.",
          products: ["chasing-light-entry-door"],
        },
        {
          name: "Bamboo Rhyme",
          body: "A 4.0mm precision-carved aluminium plate in seamless armoured construction, filled with aerospace-grade aluminium foil, with a Phantom Grey sliding-cover handle.",
          products: ["bamboo-rhyme-entry-door"],
        },
        {
          name: "RUYUDESHUI",
          body: "A 6mm raw-textured carved aluminium plate with an ultra-weather-resistant fluorocarbon coating, a flame-retardant core and industrial-grade hinges that open to 180°.",
          products: ["ruyudeshui-entry-door"],
        },
      ],
    },
    range: {
      heading: "Our aluminium entrance doors",
      products: [
        "fortune-deer-entry-door",
        "chasing-light-entry-door",
        "bamboo-rhyme-entry-door",
        "ruyudeshui-entry-door",
      ],
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Entrance doors: common questions",
      items: [
        {
          q: "Aluminium or timber main door: which lasts longer in Malaysia?",
          a: "Aluminium does not swell, warp or rot in the humidity, and termites have nothing to eat. A timber door needs regular re-finishing to keep its looks, while our aluminium doors use finishes such as fluorocarbon coating that are made to stand in the weather.",
        },
        {
          q: "Are aluminium entrance doors fire-resistant?",
          a: "Fortune Deer, Chasing Light and RUYUDESHUI are filled with flame-retardant board. If you need a door for a specific fire rating, ask our team for the technical data on that door before you order.",
        },
        {
          q: "Can I have a motorised or smart lock?",
          a: "Fortune Deer comes with a European-standard motorised integrated lock body. For the other designs, ask our team which lock options are available.",
        },
        {
          q: "Can the door be made to fit my opening?",
          a: "Yes. Entrance doors are made to suit the size of your opening, and Chasing Light can be combined with glass panels alongside the door.",
        },
        {
          q: "How much does an aluminium main door cost in Malaysia?",
          a: `It depends on the design, the size and the lock, so we quote per door. ${QUOTE}`,
        },
        WARRANTY,
      ],
    },
  },

  {
    key: "sunroom",
    system: "special",
    seo: {
      path: "/sunroom-malaysia",
      title: "Aluminium Sunrooms & Glass Extensions Malaysia",
      description:
        "Aluminium sunrooms and glass extensions in Malaysia, on a 3.0mm aluminium frame. Planned, supplied and installed by PA Projects, Shah Alam.",
    },
    hero: {
      eyebrow: "Sunrooms",
      headline: ["Aluminium Sunrooms", "in Malaysia"],
      body: "Glass rooms and extensions on a 3.0mm aluminium frame, planned, supplied and installed by PA Projects.",
      cta: "See the sunroom systems",
      image: {
        src: "/products/dm126-aluminium-sunroom-malaysia.jpg",
        alt: "Freestanding glass sunroom with a dark aluminium gable frame, standing on lit stone steps in an evening garden",
      },
    },
    intro: {
      heading: "A sunroom built for Malaysian weather",
      paragraphs: [
        "A sunroom turns a patio, a back yard or a rooftop into a room you can use in any weather: sheltered from the afternoon downpour, open to the light. In Malaysia the structure has to cope with heavy rain on the roof, strong sun and high humidity all year round, which is why the frame matters more than anything else.",
        "Our DM126 sunroom is built on a main beam with 3.0mm wall thickness and can be shaped to suit the house and the space, with 150 × 150mm Noble Roman columns where the design calls for them.",
        "The walls are glazed with the same systems we use elsewhere in the house: large fixed panes, opening windows for ventilation, and sliding or bifold doors to open the room to the garden. PA Projects plans the structure and the glazing as one job, and installs it with Certified MEVO Installers.",
      ],
    },
    types: {
      heading: "What goes into a sunroom",
      items: [
        {
          name: "The structure",
          body: "The frame and roof: DM126, with a 3.0mm main beam and profiles up to 3.0mm thick, in flexible shapes, with 150 × 150mm Noble Roman columns as an option for the design.",
          products: ["dm126-sunroom"],
        },
        {
          name: "Glass walls",
          body: "Fixed glazing gives the most light for the least frame. DM1288 supports window types up to 6 metres high on a curtain-wall-grade reinforced mullion.",
          products: ["dm1288-fixed-window"],
        },
        {
          name: "Ventilation",
          body: "Opening windows let warm air out on still days. A sliding window suits a long wall; an awning window with a 30° micro-ventilation position can stay open in more weather.",
          products: ["dm132-sliding-window", "dm122-awning-window"],
        },
        {
          name: "Doors to the garden",
          body: "A lift-and-slide door for everyday access, or a bifold door to open the whole side of the room.",
          products: ["dm30-75-sliding-door", "dm80-bifold-door"],
        },
      ],
    },
    range: {
      heading: "Systems for a sunroom",
      products: [
        "dm126-sunroom",
        "dm1288-fixed-window",
        "dm132-sliding-window",
        "dm122-awning-window",
        "dm30-75-sliding-door",
        "dm80-bifold-door",
      ],
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Sunrooms: common questions",
      items: [
        {
          q: "Will a sunroom get too hot in Malaysia?",
          a: "It can, if it is glazed with plain glass and has no way to let air out. The roof glazing, opening windows for cross-ventilation and which way the room faces make most of the difference, and our team will go through them with you when planning.",
        },
        {
          q: "Do I need approval to build a sunroom?",
          a: "Often, yes. Extensions usually need approval from the local council, and the rules differ between councils and between landed and strata properties. Check with your council or your architect before work starts.",
        },
        {
          q: "Can you add a sunroom to an existing house?",
          a: "Yes, subject to a site assessment of the existing structure and the space where the sunroom will stand.",
        },
        {
          q: "How much does a sunroom cost in Malaysia?",
          a: `It depends on the size, the shape, the roof and the glazing, so we quote per project. ${QUOTE}`,
        },
        WARRANTY,
      ],
    },
  },
];

/** The products a guide lists, resolved, in its order. A slug that names no
    product is a typo, and fails the build rather than printing an empty card. */
export function guideProducts(slugs: string[]): Product[] {
  return slugs.map((slug) => {
    const product = PRODUCTS.find((p) => p.slug === slug);
    if (!product) throw new Error(`lib/guides.ts: no product "${slug}"`);
    return product;
  });
}

export function guide(key: GuideKey): Guide {
  return GUIDES.find((g) => g.key === key)!;
}

/**
 * The guide a product belongs under, for its breadcrumb: the first guide that
 * lists it. GUIDES is ordered so that is the right one: the sunroom guide comes
 * last and also lists windows and doors as parts of a sunroom, but each of those
 * is already claimed by the windows or doors guide before it. Interior doors and
 * the aluminium-clad wood range have no guide and get none.
 */
export function guideFor(product: Product): Guide | undefined {
  return GUIDES.find((g) => g.range.products.includes(product.slug));
}
