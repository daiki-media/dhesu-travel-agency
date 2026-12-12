import type { Metadata } from "next";
import JsonLd from "@/src/components/JsonLd";
import MuslimFriendlyContent, { type MuslimFriendlyPackage } from "./MuslimFriendlyContent";
import { linkedFaqsAsText, type LinkedFaq } from "@/src/data/linkedFaq";
import { getTourPage } from "@/src/data/tourPages";
import type { TourPackage } from "@/src/data/tourPages/types";
import {
  blogPosting,
  breadcrumbList,
  faqQuestions,
  graph,
  packageItemList,
  webPage,
} from "@/src/data/structuredData";

// Holiday Idea sheet, row 28. Title, meta description and H1 are the DHS-T2
// SEO sheet's, verbatim (it wins over the DHS-T4 copy for these three).
// Per-country versions already exist at /tours/nepal/muslim-friendly and
// /tours/sri-lanka/muslim-friendly; this is the page above them.
const PATH = "/muslim-friendly-holiday-travel-guide";
const TITLE = "Muslim Travel Packages from Malaysia from RM398";
const DESCRIPTION =
  "Muslim travel from Malaysia to Bali, Sabah, Sri Lanka, Nepal, Kashmir and India, with halal dining and prayer-friendly plans. From RM398 per person.";

// datePublished is when this page was first committed; dateModified is the
// DHS-T4 copy going live.
// The H1 as rendered by the hero.
const HEADLINE = "Muslim-Friendly Tour Packages from Malaysia";
const HERO_IMAGE = "/images/tour-types/mosque-night-istanbul.jpg";

const DATE_PUBLISHED = "2026-09-03T14:46:05+07:00";
const DATE_MODIFIED = "2026-12-12T00:00:00+08:00";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: "muslim tour package malaysia",
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    images: [{ url: HERO_IMAGE }],
    type: "website",
  },
};

// The card photo and tag of a row come from what its "Direct Package Link"
// points at: the package's own entry in the hub JSON, or, for a link to a hub
// (Bali, Kashmir), that hub's card on its country page. Same photo and tag as
// the hubs show, so the card here is the one visitors already know.
function cardArt(packageHref: string): Pick<TourPackage, "image" | "tag" | "tagColor"> {
  const [destination, ...rest] = packageHref.replace(/^\/tours\/|\/$/g, "").split("/");
  const hub = getTourPage(destination);
  const slug = rest.join("/");
  const pkg = hub?.packages.items.find((p) => p.slug === slug);
  if (pkg) return { image: pkg.image, tag: pkg.tag, tagColor: pkg.tagColor };
  const zone = hub?.zones.areas.find((z) => z.href === `/tours/${destination}/${slug}`);
  if (zone) return { image: zone.image, tag: zone.tag, tagColor: zone.tagColor };
  throw new Error(`No package or hub card for ${packageHref}`);
}

// The package table of the copy, rendered as the standard package cards. Owned
// by the page for the same reason as the FAQs below; it also drives the
// ItemList markup. nameHref is where the name column links; packageHref is the
// "Direct Package Link" column. Name, duration, price and inclusions are the
// copy's, as written.
const packageRows: Omit<MuslimFriendlyPackage, "image" | "tag" | "tagColor">[] = [
  {
    name: "5D Golden Triangle (Muslim-Friendly)",
    nameHref: "/tours/india/",
    duration: "5 Days",
    price: "From RM1,388",
    inclusions:
      "Delhi, Agra and Jaipur with halal meals, Old Delhi and Jama Masjid, Taj Mahal at sunrise, hotel, breakfast, private vehicle and airport transfers",
    packageHref: "/tours/india/north-india/5-day-golden-triangle-muslim/",
  },
  {
    name: "Sabah Getaways",
    nameHref: "/tours/malaysia/",
    duration: "3 Days",
    price: "From RM498",
    inclusions:
      "Bongawan River cruise, fireflies and Sky Mirror Beach from Kota Kinabalu, private driver guide, entrance fees, park permits and boat transfers",
    packageHref: "/tours/malaysia/sabah/",
  },
  {
    name: "4D Kashmir Super Saver",
    nameHref: "/tours/india/kashmir/",
    duration: "4 Days",
    price: "From RM1,088",
    inclusions:
      "Srinagar, Mughal Gardens and a shikara ride, Dal Lake houseboat night, hotel, breakfast, private vehicle and airport transfers",
    packageHref: "/tours/india/kashmir/4-day-super-saver/",
  },
  {
    name: "Nepal Muslim-Friendly Tour",
    nameHref: "/tours/nepal/",
    duration: "6 Days",
    price: "From RM2,088",
    inclusions:
      "Kathmandu, Bhaktapur, Nagarkot and Pokhara, Himalayan sunrise, Phewa Lake boat ride, Muslim-aware guide and halal restaurant list",
    packageHref: "/tours/nepal/kathmandu-pokhara/6-day-muslim-friendly/",
  },
  {
    name: "Sri Lanka Muslim-Friendly Tour",
    nameHref: "/tours/sri-lanka/",
    duration: "4 Days",
    price: "From RM1,288",
    inclusions:
      "Colombo, Pinnawala, Kandy and the tea country, halal lunches on Days 2 and 3, private tour and airport transfers",
    packageHref: "/tours/sri-lanka/nuwara-eliya/4-day-muslim-friendly/",
  },
  {
    name: "Bali Muslim-Friendly Retreat",
    nameHref: "/tours/indonesia/",
    duration: "3 Days",
    price: "From RM398",
    inclusions:
      "Uluwatu, Kecak dance, Jimbaran seafood and Tegalalang rice terraces, private driver guide, entrance fees and transfers",
    packageHref: "/tours/indonesia/bali/",
  },
];

const packages: MuslimFriendlyPackage[] = packageRows.map((row) => ({
  ...row,
  ...cardArt(row.packageHref),
}));

// Owned by the page, not the component: the accordion is a client component, and
// exporting an array from one hands the server a client reference rather than
// the array. The same list drives the rendered FAQ and the FAQPage markup.
const faqs: LinkedFaq[] = [
  {
    question: "How much does a Muslim-friendly tour package from Malaysia cost?",
    answer: [
      "Prices start from RM398 per person for Bali, RM498 for Sabah, RM1,088 for Kashmir, RM1,288 for Sri Lanka, RM1,388 for the India Golden Triangle and RM2,088 for Nepal.",
    ],
  },
  {
    question: "Which are the best Muslim-friendly destinations from Malaysia?",
    answer: [
      "Sabah, Bali, Sri Lanka, Kashmir, India and Nepal are all good choices. Sabah suits a holiday within Malaysia, while Kashmir is a favourite for mountain scenery and houseboat stays.",
    ],
  },
  {
    question: "Are halal meals available on these tours?",
    answer: [
      "Halal dining is planned around each destination, but the meals included in the price differ by package. Check the inclusions and tell us your dietary needs before booking.",
    ],
  },
  {
    question: "How are prayer times managed during the trip?",
    answer: [
      "Your driver or guide plans suitable stops for solat around the day's route. On packages such as Nepal and Sri Lanka, you also receive prayer times and qiblat guidance.",
    ],
  },
  {
    question: "Can men attend Friday prayers while travelling?",
    answer: [
      "Where your itinerary includes a Friday, the route can be adjusted so you can attend Jumu'ah at an accessible mosque.",
    ],
  },
  {
    question: "Which Muslim travel destination is best for families?",
    answer: [
      "Sabah and Sri Lanka are comfortable choices, with short travel times and halal food that is easy to find.",
    ],
  },
  {
    question: "Are Muslim-friendly packages suitable for honeymooners?",
    answer: [
      "Yes. Couples can choose a Dal Lake houseboat stay in Kashmir or a private pool villa in Bali.",
    ],
  },
  {
    question: "Are international flights included?",
    answer: [
      "No. Package prices cover land arrangements, and flights from Kuala Lumpur can be quoted separately.",
    ],
  },
  {
    question: "Can we customise a private Muslim-friendly tour?",
    answer: [
      "Yes. Hotel category, trip length, activities and pace can be changed for families, couples and groups.",
    ],
  },
  {
    question: "When should we book a Muslim-friendly holiday?",
    answer: [
      "Book 6 to 8 weeks ahead where possible, especially for school holidays and Hari Raya, when flights and hotels fill early.",
    ],
  },
];

const muslimFriendlyJsonLd = graph([
  webPage({
    path: PATH,
    name: TITLE,
    description: DESCRIPTION,
    type: ["WebPage", "FAQPage"],
    image: HERO_IMAGE,
    hasBreadcrumb: true,
    mainEntity: faqQuestions(linkedFaqsAsText(faqs)),
  }),
  breadcrumbList(PATH, [
    { name: "Home", url: "/" },
    { name: "Muslim-Friendly Tour Packages" },
  ]),
  // The six package cards, each pointing at its direct package link.
  packageItemList(
    PATH,
    packages.map((pkg) => ({
      name: pkg.name,
      url: pkg.packageHref,
      price: pkg.price,
      duration: pkg.duration,
    })),
  ),
  // No byline in the copy, so the helper credits the agency as author.
  blogPosting({
    path: PATH,
    headline: HEADLINE,
    description: DESCRIPTION,
    image: HERO_IMAGE,
    datePublished: DATE_PUBLISHED,
    dateModified: DATE_MODIFIED,
  }),
]);

export default function MuslimFriendlyPage() {
  return (
    <main className="bg-white overflow-x-hidden">
      <JsonLd data={muslimFriendlyJsonLd} />
      <MuslimFriendlyContent faqs={faqs} packages={packages} />
    </main>
  );
}
