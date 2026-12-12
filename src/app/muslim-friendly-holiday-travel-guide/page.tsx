import type { Metadata } from "next";
import JsonLd from "@/src/components/JsonLd";
import MuslimFriendlyContent, { type MuslimFriendlyPackage } from "./MuslimFriendlyContent";
import { linkedFaqsAsText, type LinkedFaq } from "@/src/data/linkedFaq";
import {
  blogPosting,
  breadcrumbList,
  faqQuestions,
  graph,
  nodeId,
  offer,
  orgRef,
  parsePrice,
  webPage,
} from "@/src/data/structuredData";

// DHE-501 replaces title, description, table rows and FAQs. Keep the main
// branch's H1, table structure and Product/TouristTrip Offer markup.
// Per-country versions already exist at /tours/nepal/muslim-friendly and
// /tours/sri-lanka/muslim-friendly; this is the page above them.
const PATH = "/muslim-friendly-holiday-travel-guide";
const TITLE = "Muslim Travel Packages from Malaysia from RM398";
const DESCRIPTION =
  "Muslim travel from Malaysia to Bali, Sabah, Sri Lanka, Nepal, Kashmir and India, with halal dining and prayer-friendly plans. From RM398 per person.";

// The H1 as rendered by the hero.
const HEADLINE =
  "Muslim-Friendly Tour Packages from Malaysia: Halal Dining & Prayer-Planned Itineraries (2026/27)";
const HERO_IMAGE = "/images/tour-types/mosque-night-istanbul.jpg";

// datePublished is when this page was first committed; dateModified is the
// DHE-501 copy going live.
const DATE_PUBLISHED = "2026-09-03T14:46:05+07:00";
const DATE_MODIFIED = "2026-12-12T00:00:00+08:00";

// The handover asks for the same title and description on og: and twitter:.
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
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [HERO_IMAGE],
  },
};

// The DHE-102 package table, row for row. Owned by the page for the same reason
// as the FAQs below; it also drives the ItemList markup. The link sits on the
// package name, to the URL the handover gives for each row.
const packages: MuslimFriendlyPackage[] = [
  {
    name: "6 Days Best of Nepal (Muslim Friendly)",
    packageHref: "/tours/nepal/kathmandu-pokhara/6-day-muslim-friendly/",
    days: "6D/5N",
    price: "2,088",
    muslimFriendly:
      "Halal restaurant list for every stop, prayer breaks built into each day, prayer times and qiblat guidance for your dates",
  },
  {
    name: "4 Days Beautiful Sri Lanka (Muslim Friendly)",
    packageHref: "/tours/sri-lanka/nuwara-eliya/4-day-muslim-friendly/",
    days: "4D/3N",
    price: "1,288",
    muslimFriendly:
      "Halal lunches on Days 2 and 3, prayer times in the daily schedule, a stop near Colombo’s Jami Ul-Alfar Mosque",
  },
  {
    name: "5D Golden Triangle (Muslim-Friendly)",
    packageHref: "/tours/india/north-india/5-day-golden-triangle-muslim/",
    days: "5D/4N",
    price: "1,388",
    muslimFriendly: "Halal meals included, Taj Mahal sunrise, Old Delhi near Jama Masjid",
  },
  {
    name: "4D Kashmir Super Saver",
    packageHref: "/tours/india/kashmir/4-day-super-saver/",
    days: "4D/3N",
    price: "1,088",
    muslimFriendly:
      "Dal Lake houseboat night, breakfast and dinner included, halal food and prayer facilities easy to find in a Muslim-majority region",
  },
  {
    name: "3 Days Bali Super Saver",
    packageHref: "/tours/indonesia/bali/3-day-super-saver/",
    days: "3D/2N",
    price: "398",
    muslimFriendly: "Private driver-guide, halal meals arranged on request",
  },
  {
    name: "Sabah Getaways",
    packageHref: "/tours/malaysia/sabah/",
    days: "3D/2N",
    price: "498",
    muslimFriendly: "Halal meals standard, private driver-guide, no flight out of the country",
  },
];

// Owned by the page, not the component: the accordion is a client component, and
// exporting an array from one hands the server a client reference rather than
// the array. The same list drives the rendered FAQ and the FAQPage markup.
// Questions and answers follow the newer DHE-501 handover.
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

/**
 * The six table rows as an ItemList whose entries are the packages themselves:
 * each a Product/TouristTrip (the repo's tour type) with an Offer carrying the
 * row's From price, as on the year-end page. Every value is one the row
 * displays; the Offer's url is the package page the row's name links to.
 */
function muslimFriendlyItemList(items: MuslimFriendlyPackage[]) {
  return {
    "@type": "ItemList",
    "@id": nodeId(PATH, "packages"),
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: items.length,
    itemListElement: items.map((pkg, i) => {
      const base = offer({ url: pkg.packageHref, price: pkg.price });
      return {
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": ["Product", "TouristTrip"],
          name: pkg.name,
          description: pkg.muslimFriendly,
          url: pkg.packageHref,
          brand: orgRef,
          provider: orgRef,
          additionalProperty: [
            { "@type": "PropertyValue", name: "Duration", value: pkg.days },
          ],
          ...(base ? { offers: { ...base, price: Number(parsePrice(pkg.price)) } } : {}),
        },
      };
    }),
  };
}

// The organisation (TravelAgency) node is emitted site-wide by the root layout,
// so the nodes here reference it by @id rather than declaring a second one.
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
  muslimFriendlyItemList(packages),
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
