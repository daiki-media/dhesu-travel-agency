// ─── Shared schema for every /tours/{destination} hub page ──────────────────────
// One JSON file per destination implements this shape. The dynamic route at
// src/app/tours/[destination]/page.tsx loads the matching JSON and feeds it to
// the TourDestinationTemplate component.

import type { FaqAnswer, FaqPart } from "@/src/data/linkedFaq";

export interface TourStat {
  value: string;
  label: string;
}

export interface TourHighlight {
  icon: string;
  title: string;
  /** Plain text, or text with inline links ({ text, href } parts). */
  body: FaqAnswer;
  image: string;
  places: string[];
}

/** Inline copy: text, a { text, href } link, or { text, bold } emphasis. */
export type RichPart = FaqPart | { text: string; bold: true };

/** One block of a hub copy section. */
export type HubBlock =
  | { type: "paragraph"; parts: RichPart[] }
  | {
      type: "list";
      items: {
        parts: RichPart[];
        /** Paragraph under the item, as a line break in the copy puts it. */
        detail?: RichPart[];
        children?: RichPart[][];
      }[];
    }
  | { type: "table"; headers: string[]; rows: RichPart[][][] }
  | { type: "button"; label: string; href: string };

export interface HubSection {
  sectionLabel: string;
  heading: string;
  blocks: HubBlock[];
}

export interface TourZone {
  name: string;
  tag: string;
  tagColor: "red" | "green" | "orange" | "blue" | "purple" | "teal" | "pink";
  description: string;
  image: string;
  vibe: string;
  /** Optional link to a matching region/theme landing page. */
  href?: string;
}

export interface TourSeason {
  name: string;
  months: string;
  badge: string;
  badgeColor: "red" | "blue";
  description: string;
  icon: "sun" | "rain";
}

export interface TripOption {
  days: string;
  label: string;
  description: string;
  recommended?: boolean;
}

export interface TourPackage {
  id: string;
  /** Clean SEO slug, e.g. "4-day-best-of-bali" → /tours/{destination}/{slug} */
  slug?: string;
  name: string;
  /**
   * What this entry is. A "guide" is one of the Holiday Idea planning guides,
   * listed alongside the packages so a destination is never a dead end while
   * its itineraries are still being written. Guides have no duration, price or
   * highlights — the card shows the blurb and links to the article instead, so
   * nothing has to be invented to fill a package-shaped slot.
   */
  kind?: "package" | "guide";
  /** Blurb shown in place of price and highlights on a guide card. */
  blurb?: string;
  duration?: string;
  price?: string;
  /** Pre-discount price, shown struck through next to `price`, e.g. "RM478" */
  originalPrice?: string;
  priceNote?: string;
  /** Savings copy, e.g. "Save RM159 per couple" */
  saving?: string;
  tag: string;
  tagColor:
    | "red"
    | "green"
    | "orange"
    | "purple"
    | "pink"
    | "teal"
    | "blue"
    | "gray"
    | "gold"
    | "saffron";
  highlights?: string[];
  image: string;
  /** External booking/package ID from the source system */
  pkgid?: string;
  popular?: boolean;
}

export interface TourFaq {
  question: string;
  /** Plain text, or text with inline links ({ text, href } parts). */
  answer: FaqAnswer;
}

export interface TrustPoint {
  icon: "shield" | "clock" | "map" | "tag";
  title: string;
  description: string;
}

export interface TourPageData {
  meta: {
    /** Display name used in copy and buttons, e.g. "Bali" */
    name: string;
    title: string;
    description: string;
    slug: string;
    targetKeyword: string;
    /** Geographic region shown as a badge on the /tours hub card, e.g. "South Asia" */
    region?: string;
    /** Tailwind color key for the region badge on the /tours hub card */
    hubCardColor?: string;
  };
  hero: {
    badge: string;
    /**
     * The SEO h1, when the page has one (DHS-T3). With it set, `headline` +
     * `headlineAccent` stay on screen as a sub-heading paragraph under the h1;
     * without it they are the h1, as before. Leave both empty to show the h1
     * alone (DHE-601, Mauritius).
     */
    h1?: string;
    /**
     * Set to "h2" when the copy marks the sub-heading under the h1 as an H2
     * (DHE-06, Laos); it renders as a paragraph otherwise.
     */
    subheadingTag?: "h2";
    headline: string;
    headlineAccent: string;
    body: string;
    bgImage: string;
    stats: TourStat[];
  };
  why: {
    sectionLabel: string;
    heading: string;
    /** Plain text, or text with inline links ({ text, href } parts). */
    subheading: string | FaqPart[];
    highlights: TourHighlight[];
  };
  zones: {
    sectionLabel: string;
    heading: string;
    subheading: string;
    areas: TourZone[];
  };
  /**
   * Optional prose section rendered between the zones and the best-time
   * section. Each paragraph is a list of text and { text, href } link parts.
   */
  gettingThere?: {
    sectionLabel: string;
    heading: string;
    paragraphs: FaqPart[][];
  };
  /**
   * Optional copy sections rendered after `gettingThere`, in order, for hubs
   * whose approved copy carries lists, bold lead-ins, tables or a button
   * (DHE-06, Laos).
   */
  sections?: HubSection[];
  bestTime: {
    sectionLabel: string;
    heading: string;
    body: string;
    seasons: TourSeason[];
  };
  tripLength: {
    sectionLabel: string;
    heading: string;
    options: TripOption[];
  };
  packages: {
    sectionLabel: string;
    heading: string;
    subheading: string;
    /**
     * Optional comparison tables between the section intro and the cards, for a
     * hub that quotes on request instead of listing prices (DHE-601, Mauritius).
     */
    tables?: { heading: string; headers: string[]; rows: FaqAnswer[][] }[];
    /** Paragraph under those tables. */
    tablesNote?: FaqAnswer;
    ctaNote: string;
    items: TourPackage[];
    viewAllPackage?: {
      text: string;
      link: string;
    };
  };
  whyBook: {
    sectionLabel: string;
    heading: string;
    body: string;
    points: TrustPoint[];
  };
  /**
   * Optional. Rendered as the FAQ accordion after the packages, and emitted
   * as FAQPage markup by the route — so only add questions that should be
   * visible on the page. Absent on hubs whose FAQ copy has not been approved.
   */
  /**
   * Optional prose blocks rendered after the packages and before the FAQ:
   * itinerary lists, day-by-day tables, included/not-included lists. Copy
   * comes from the destination's content document (e.g. DHE-501).
   */
  extraSections?: {
    label: string;
    heading: string;
    intro?: string;
    image?: string;
    imageAlt?: string;
    items?: { title: string; body: string; href?: string }[];
    /** Rendered straight after the heading and intro. */
    table?: { headers: string[]; rows: FaqAnswer[][] };
    tableNote?: string;
    /** Heading directly above the included / not-included lists. */
    listsHeading?: string;
    included?: string[];
    notIncluded?: string[];
    note?: string;
    whatsappLabel?: string;
    /** Named in the button's prefilled message as "Package: …". */
    whatsappPackage?: string;
  }[];
  faq?: {
    sectionLabel?: string;
    heading?: string;
    items: TourFaq[];
  };
  cta: {
    heading: string;
    subheading: string;
    bgImage: string;
  };
}
