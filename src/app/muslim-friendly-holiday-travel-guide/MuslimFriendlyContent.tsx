"use client";

import Image from "next/image";
import { whatsappHref } from "@/src/lib/whatsapp";
import Link from "next/link";
import { motion } from "framer-motion";
import { SectionLabel } from "@/src/components/tours/TourDestinationTemplate";
import AllPagesHero from "@/src/components/AllPagesHero";
import Button from "@/src/components/Button";
import CtaSection from "@/src/components/CtaSection";
import LinkedFaqSection from "@/src/components/LinkedFaqSection";
import LinkedText from "@/src/components/LinkedText";
import { DataTable } from "@/src/data/guides/primitives";
import type { FaqPart, LinkedFaq } from "@/src/data/linkedFaq";

/** One row of the DHE-102 package table. */
export type MuslimFriendlyPackage = {
  /** The "Package" column; the name links to `packageHref`. */
  name: string;
  packageHref: string;
  days: string;
  /** The "From (RM per person)" column, as written. */
  price: string;
  /** The "What makes it Muslim-friendly" column. */
  muslimFriendly: string;
};

const PHOTO = {
  hero: "/images/tour-types/mosque-night-istanbul.jpg",
  heroAlt: "A large mosque lit up at dusk above the water in Istanbul",
  prayer: "/images/tour-types/abu-dhabi-grand-mosque.jpg",
  prayerAlt: "The white domes of Sheikh Zayed Grand Mosque in Abu Dhabi",
};

// The copy's own WhatsApp link and message, as written.
const QUOTE_WHATSAPP_HREF =
  "https://wa.me/60193202877?text=Hi%20Dhesu%20Travel%2C%20I%20would%20like%20a%20quote%20for%20a%20Muslim-friendly%20tour%20package.";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const BODY = "text-gray-600 text-[15px] leading-relaxed";

const INLINE_LINK =
  "font-semibold text-teal-navy underline decoration-primary/40 underline-offset-4 hover:decoration-primary transition-colors";

// Links inside the dark hero, as on the year-end and Raya pages.
const HERO_LINK =
  "font-semibold text-white underline decoration-primary decoration-2 underline-offset-4 hover:text-primary transition-colors";

// ─── Copy ──────────────────────────────────────────────────────────────────────

const TABLE_HEADERS = ["Package", "Days", "From (RM per person)", "What makes it Muslim-friendly"];

// The DHE-102 bullets, verbatim, with the handover's links.
const travellerGroups: { lead: string; text: FaqPart[] }[] = [
  {
    lead: "Couples and honeymooners:",
    text: [
      "Couples often start from ",
      {
        text: "honeymoon destination ideas for Malaysian couples",
        href: "/honeymoon-holiday-guide-2026/",
      },
      " and then narrow down to a Dal Lake houseboat night or the ",
      {
        text: "4-day Bali romantic escape with a private pool villa",
        href: "/tours/indonesia/bali/4-day-romantic-escape-pool-villa/",
      },
      ", since both leave room for Maghrib and dinner.",
    ],
  },
  {
    lead: "Families:",
    text: [
      "Private air-conditioned vehicles, rest stops whenever someone needs one, and meals the kids will actually eat.",
    ],
  },
  {
    lead: "Groups of 6 to 30+:",
    text: [
      "A tour leader, Jumu’ah stops worked into the route, and meal budgets set around Malaysian tastes. ",
      { text: "Group and incentive trips", href: "/group-incentive-travel-packages/" },
      " can use the same routes.",
    ],
  },
];

const destinationCards: {
  title: string;
  itinerary: string;
  included: string;
  halal: string;
  /** Closing sentence with a link (DHE-601). */
  more?: FaqPart[];
}[] = [
  {
    title: "Nepal: 6 days, from RM2,088",
    itinerary: "This Muslim-friendly Nepal tour covers Kathmandu, Bhaktapur, Nagarkot and Pokhara, with a Himalayan sunrise and a boat ride on Phewa Lake.",
    included: "5 hotel nights, breakfast, private vehicle, Muslim-aware guide, airport transfers and a halal restaurant list.",
    halal: "Thamel and Lazimpat have halal kitchens, and you receive prayer times and the nearest masjid for each stay.",
  },
  {
    title: "Sri Lanka: 4 days, from RM1,288",
    itinerary: "Families get Colombo, Pinnawala, Kandy and the tea country in one 4 day Sri Lanka holiday.",
    included: "3 hotel nights, breakfast, halal lunches on Days 2 and 3, private tour and airport transfers.",
    halal: "Halal food is easy to find in Colombo and Kandy, and your guide plans around prayer times.",
  },
  {
    title: "India Golden Triangle: 5 days, from RM1,388",
    itinerary: "The Delhi, Agra and Jaipur route with halal meals takes in Old Delhi, the Taj Mahal at sunrise and the Pink City.",
    included: "Hotel, private vehicle with driver guide and airport transfers. Daily halal breakfast and halal meals arranged at each stop.",
    halal: "Old Delhi around Jama Masjid has many halal eateries.",
    more: [
      "The same route is also sold as the standard ",
      { text: "5 Days Golden Triangle", href: "/tours/india/north-india/5-day-golden-triangle/" },
      " from RM1,388 for travellers who do not need the Muslim-friendly arrangements.",
    ],
  },
  {
    title: "Kashmir: 4 days, from RM1,088",
    itinerary: "Enjoy Srinagar, the Mughal Gardens and a shikara ride during a Kashmir break with a Dal Lake houseboat night.",
    included: "Hotel and houseboat stay, breakfast, private vehicle and airport transfers.",
    halal: "Kashmir is a Muslim-majority region, so halal food and prayer spaces are easy to find.",
    more: [
      "Kashmir is also a snow destination from December to February, and the longer ",
      { text: "Kashmir tour packages from Malaysia", href: "/tours/india/kashmir/" },
      " add overnight stays in Gulmarg and Pahalgam.",
    ],
  },
  {
    title: "Bali: from RM398",
    itinerary: "The 3-day option among our private Bali packages covers Uluwatu, a Kecak dance, Jimbaran seafood and the Tegalalang rice terraces.",
    included: "Private driver guide, vehicle, entrance fees and transfers.",
    halal: "Halal meals can be arranged on request, with flexible stops for solat.",
  },
  {
    title: "Sabah: from RM498",
    itinerary: "Our shortest Sabah holiday from Kota Kinabalu includes the Bongawan River cruise, fireflies and Sky Mirror Beach.",
    included: "Private driver guide, vehicle, entrance fees, park permits and boat transfers in the itinerary.",
    halal: "Halal meals are standard, and mosques are easy to reach.",
  },
];

// DHE-601: what each package covers for halal food and prayer.
const halalSupport: { name: string; href: string; meals: string; prayer: string }[] = [
  {
    name: "6 Days Best of Nepal (Muslim Friendly)",
    href: "/tours/nepal/kathmandu-pokhara/6-day-muslim-friendly/",
    meals:
      "Daily breakfast, plus a list of verified halal restaurants for lunch and dinner at every stop",
    prayer:
      "Prayer times and qiblat guidance for your dates, prayer breaks built into each day, nearest masjid listed for each hotel",
  },
  {
    name: "4 Days Beautiful Sri Lanka (Muslim Friendly)",
    href: "/tours/sri-lanka/nuwara-eliya/4-day-muslim-friendly/",
    meals: "Halal lunches included on Days 2 and 3, halal dinner options near the Colombo hotel",
    prayer: "Prayer times in the daily schedule, a stop near Colombo’s Jami Ul-Alfar Mosque",
  },
  {
    name: "5 Days Golden Triangle (Muslim Friendly)",
    href: "/tours/india/north-india/5-day-golden-triangle-muslim/",
    meals:
      "Daily halal breakfast and halal meals arranged at each stop in Delhi, Agra and Jaipur, with other lunches and dinners paid separately unless stated",
    prayer:
      "Schedule respects prayer times, Jama Masjid in Delhi and the great mosque at Fatehpur Sikri on the route",
  },
  {
    name: "4 Days Kashmir Super Saver",
    href: "/tours/india/kashmir/4-day-super-saver/",
    meals:
      "Daily breakfast, with halal food easy to find in a Muslim-majority region and other meals paid separately",
    prayer: "Prayer facilities easy to find, Jamia Masjid visit in Srinagar’s old city",
  },
  {
    name: "3 Days Bali Super Saver",
    href: "/tours/indonesia/bali/3-day-super-saver/",
    meals: "Halal meals arranged on request",
    prayer: "Flexible stops for solat with your private driver guide",
  },
  {
    name: "Sabah Getaways",
    href: "/tours/malaysia/sabah/",
    meals: "Halal meals standard",
    prayer: "Mosques easy to reach",
  },
];

// DHE-601: visa needs by destination. The Sri Lanka cost follows eta.gov.lk
// (checked 19 Dec 2026): Malaysians pay no ETA fee since 25 May 2026.
const VISA_ROWS = [
  [
    "Nepal",
    "Visa on arrival at Kathmandu airport",
    "USD 30 for 15 days, as listed on the package page, so confirm before you fly",
  ],
  [
    "Sri Lanka",
    "Electronic Travel Authorisation (ETA), applied for online at eta.gov.lk before travel",
    "The 30-day tourist ETA is currently free for Malaysians and is applied for online at eta.gov.lk",
  ],
  [
    "India (Golden Triangle and Kashmir)",
    "e-Visa applied for online before departure",
    "Free 30-day double-entry e-Tourist visa, currently confirmed until 31 December 2026, so check the fee for travel from 1 January 2027",
  ],
];

const whyReasons: { lead: string; text: string }[] = [
  {
    lead: "Licensed Malaysian Tour Operator (MOTAC KKKP 1439):",
    text: "Established in Kuala Lumpur since 1988 and accredited by IATA, PATA, and MATTA, giving Malaysian families full regulatory protection and local support.",
  },
  {
    lead: "Halal Meals Arranged & Vetted:",
    text: "We coordinate meals at recognized halal eateries, Muslim-owned kitchens, or dedicated seafood and vegetarian restaurants with zero alcohol served at group tables.",
  },
  {
    lead: "Prayer Times Planned Into Daily Routes:",
    text: "Daily driving legs are timed around Subuh, Zohor, Asar, Maghrib, and Isyak so your guide can stop at local mosques, Islamic centres, or clean prayer rooms with wudhu access.",
  },
  {
    lead: "Friday Jumu'ah Coordination:",
    text: "When your itinerary spans a Friday, routes are adjusted so male travellers can attend Jumu'ah congregational prayers at accessible city or regional masjids.",
  },
];

// ─── Building blocks ───────────────────────────────────────────────────────────

function Section({
  label,
  heading,
  children,
  className = "",
}: {
  label?: string;
  heading: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`py-12 lg:py-16 ${className}`}>
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={fadeUp}
        >
          {label && <SectionLabel text={label} />}
          <h2 className="font-primary font-bold text-[#1a1a1a] text-2xl md:text-3xl leading-tight mb-6 max-w-3xl">
            {heading}
          </h2>
          {children}
        </motion.div>
      </div>
    </section>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-4">
      <span className="mt-[0.7rem] h-px w-5 shrink-0 bg-primary" aria-hidden />
      <span className={BODY}>{children}</span>
    </li>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function MuslimFriendlyContent({
  faqs,
  packages,
}: {
  faqs: LinkedFaq[];
  packages: MuslimFriendlyPackage[];
}) {
  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <AllPagesHero
        image={PHOTO.hero}
        imageAlt={PHOTO.heroAlt}
        eyebrow="Tour Types"
        title="Muslim-Friendly Tour Packages from Malaysia: Halal Dining & Prayer-Planned Itineraries (2026/27)"
        intro={
          <>
            Looking for a Muslim travel package that doesn’t leave you hunting for halal food and a
            prayer space at every stop? Dhesu Travel has been planning trips from Kuala Lumpur since
            1988 (MOTAC licence KKKP 1439), and every Muslim holiday package from Malaysia has the
            halal meals and Solat breaks sorted before you fly. The range runs from a{" "}
            <Link href="/tours/nepal/kathmandu-pokhara/6-day-muslim-friendly/" className={HERO_LINK}>
              Muslim-friendly Nepal tour
            </Link>{" "}
            and a{" "}
            <Link href="/tours/sri-lanka/nuwara-eliya/4-day-muslim-friendly/" className={HERO_LINK}>
              4-day Sri Lanka trip
            </Link>{" "}
            to the{" "}
            <Link href="/tours/india/north-india/5-day-golden-triangle-muslim/" className={HERO_LINK}>
              Golden Triangle with daily halal breakfast and halal meals arranged at each stop
            </Link>
            , a{" "}
            <Link href="/tours/india/kashmir/4-day-super-saver/" className={HERO_LINK}>
              Kashmir houseboat stay
            </Link>
            ,{" "}
            <Link href="/tours/indonesia/bali/3-day-super-saver/" className={HERO_LINK}>
              private Bali tours
            </Link>{" "}
            and{" "}
            <Link href="/tours/malaysia/sabah/3-day-kk-bongawan-cruise-dream-beach/" className={HERO_LINK}>
              Sabah getaways closer to home
            </Link>
            . Each one comes with a private vehicle and a guide who knows where the mosques and
            wudhu spots are.
          </>
        }
      />

      {/* ── INTRO ─────────────────────────────────────────────────────────── */}
      <section className="pt-12 lg:pt-16 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <p className={`${BODY} max-w-3xl`}>
            Every package runs as a private tour, and the Golden Triangle, Kashmir and Sri Lanka
            packages depart daily with no minimum group, so you choose your own dates. Starting
            prices are valid for travel through 31 March 2027, excluding peak school holiday, Hari
            Raya and year-end surcharges. Flights and hotels for Hari Raya and the year-end school
            holidays fill up first, which is why the{" "}
            <Link href="/raya-holiday-travel-deals-2026/" className={INLINE_LINK}>
              Raya holiday packages from Malaysia
            </Link>{" "}
            and{" "}
            <Link href="/year-end-holiday-travel-deals-2026/" className={INLINE_LINK}>
              year-end holiday travel deals
            </Link>{" "}
            are best booked 6 to 8 weeks ahead.
          </p>
        </div>
      </section>

      {/* ── PACKAGES AND PRICES ───────────────────────────────────────────── */}
      <Section
        label="Packages"
        heading="Muslim Travel Malaysia: Packages and Prices 2026/27"
        className="bg-white"
      >
        <p className={`${BODY} max-w-3xl mb-8`}>
          Compare our 2026/27 Muslim-friendly tour packages departing from Malaysia below. All
          prices are land-arrangement starting rates per person based on twin sharing, excluding
          international flights unless stated otherwise.
        </p>
        {/* Wide table, so it scrolls inside its own container on a phone. */}
        <div className="overflow-x-auto -mx-6 px-6 lg:mx-0 lg:px-0">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-teal-navy">
                {TABLE_HEADERS.map((header) => (
                  <th
                    key={header}
                    className="py-3 pr-6 font-primary font-bold text-teal-navy text-xs uppercase tracking-widest align-bottom"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {packages.map((pkg) => (
                <tr key={pkg.name} className="border-b border-gray-200">
                  <td className="py-4 pr-6 font-primary text-[15px] leading-snug align-top">
                    <Link href={pkg.packageHref} className={INLINE_LINK}>
                      {pkg.name}
                    </Link>
                  </td>
                  <td className="py-4 pr-6 text-[15px] text-gray-600 align-top whitespace-nowrap">
                    {pkg.days}
                  </td>
                  <td className="py-4 pr-6 text-[15px] font-semibold text-teal-navy align-top whitespace-nowrap">
                    {pkg.price}
                  </td>
                  <td className="py-4 text-[15px] text-gray-600 leading-relaxed align-top">
                    {pkg.muslimFriendly}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={`${BODY} max-w-3xl mt-6`}>
          Prices are starting rates per person, land arrangements only, with flights not included.
          Each package page spells out the room basis (usually twin sharing). Starting prices are
          valid for travel through 31 March 2027, excluding peak school holiday, Hari Raya and
          year-end surcharges, and are subject to hotel availability. Contact Dhesu Travel for an
          exact quote based on your travel dates and group size.
        </p>
      </Section>

      {/* ── HALAL AND PRAYER SUPPORT (DHE-601) ────────────────────────────── */}
      <Section
        label="Halal and Prayer"
        heading="Halal Food and Prayer Support by Package"
        className="bg-white pt-0 lg:pt-0"
      >
        <DataTable
          headers={["Package", "Halal meals", "Prayer and mosques"]}
          widths={["w-1/4"]}
          rows={halalSupport.map((row) => [
            <Link key={row.href} href={row.href} className={INLINE_LINK}>
              {row.name}
            </Link>,
            row.meals,
            row.prayer,
          ])}
        />
      </Section>

      {/* ── FAMILIES, COUPLES AND GROUPS ──────────────────────────────────── */}
      <Section
        heading="Muslim Holiday Package for Families, Couples and Groups"
        className="bg-teal-light/40"
      >
        <p className={`${BODY} max-w-3xl mb-8`}>
          Whether you are comparing a multi-generational <strong>muslim holiday package</strong>{" "}
          or flexible <strong>muslim package holidays</strong> with private transport, Dhesu Travel
          tailors the pacing, rooming, and meal stops around who you are travelling with:
        </p>
        <ul className="space-y-4 max-w-3xl">
          {travellerGroups.map((group) => (
            <Bullet key={group.lead}>
              <strong>{group.lead}</strong> <LinkedText parts={group.text} />
            </Bullet>
          ))}
        </ul>
      </Section>

      {/* ── DESTINATIONS, ITINERARIES AND INCLUSIONS (DHE-501) ───────────── */}
      <Section
        label="Destinations"
        heading="Muslim-Friendly Destinations, Itineraries and Inclusions"
        className="bg-teal-light/40"
      >
        <div className="relative h-64 md:h-96 overflow-hidden rounded-2xl mb-10">
          <Image
            src="/images/guides/muslim-friendly-dal-lake.webp"
            alt="A Malaysian Muslim family enjoying a Dal Lake houseboat view in Kashmir"
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {destinationCards.map((dest) => (
            <div key={dest.title} className="rounded-2xl border border-gray-200 bg-white p-6">
              <h3 className="font-primary font-bold text-teal-navy text-lg leading-snug mb-3">
                {dest.title}
              </h3>
              <p className={`${BODY} mb-3`}><strong>Itinerary:</strong> {dest.itinerary}</p>
              <p className={`${BODY} mb-3`}><strong>Included:</strong> {dest.included}</p>
              <p className={BODY}><strong>Halal and prayer:</strong> {dest.halal}</p>
              {dest.more && (
                <p className={`${BODY} mt-3`}>
                  <LinkedText parts={dest.more} />
                </p>
              )}
            </div>
          ))}
        </div>
        <div className="mt-10">
          <a
            href={whatsappHref("tours", "Package: Muslim-friendly tour packages.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="light" showArrow size="lg">Plan My Muslim-Friendly Trip</Button>
          </a>
        </div>
      </Section>

      {/* ── WHY DHESU ─────────────────────────────────────────────────────── */}
      <Section
        label="Why Dhesu"
        heading="Why Malaysians Choose Dhesu for Muslim-Friendly Travel"
        className="bg-white"
      >
        <ul className="space-y-4 max-w-3xl">
          {whyReasons.map((reason) => (
            <Bullet key={reason.lead}>
              <strong>{reason.lead}</strong> {reason.text}
            </Bullet>
          ))}
        </ul>
        <div className="mt-10">
          <Link href="/contact-us/">
            <Button variant="light" showArrow>
              Contact Us
            </Button>
          </Link>
        </div>
      </Section>

      {/* ── PLATE BEFORE THE FAQ ──────────────────────────────────────────── */}
      <section className="pb-12 lg:pb-16 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
            className="relative h-64 md:h-96 overflow-hidden rounded-2xl"
          >
            <Image
              src={PHOTO.prayer}
              alt={PHOTO.prayerAlt}
              fill
              className="object-cover"
              sizes="100vw"
            />
          </motion.div>
        </div>
      </section>

      {/* ── VISAS (DHE-601) ───────────────────────────────────────────────── */}
      <Section
        label="Visas"
        heading="Visa Requirements for Muslim-Friendly Tours from Malaysia"
        className="bg-white pt-0 lg:pt-0"
      >
        <DataTable
          headers={["Destination", "What Malaysians need", "Cost"]}
          widths={["w-1/4"]}
          rows={VISA_ROWS}
        />
        <p className={`${BODY} max-w-3xl mt-6`}>
          Visa fees are not included in package prices, and the Dhesu team guides you through the
          documents with every booking.
        </p>
      </Section>

      {/* ── FAQ ───────────────────────────────────────────────────────────── */}
      <LinkedFaqSection faqs={faqs} heading="Frequently Asked Questions" />

      {/* ── CTA ───────────────────────────────────────────────────────────── */}
      {/* Heading, body, WhatsApp and office lines are the copy's. The office
          line replaces the band's default address line. */}
      <CtaSection
        heading="Request a Free Muslim-Friendly Tour Quote"
        body={
          <>
            Tell us your destination, travel dates, and number of adults and children. Our Kuala
            Lumpur team will send a tailored itinerary and itemized quotation within one working
            day.
            <br />
            <br />
            <strong className="text-white/90">Office:</strong>{" "}
            Level 2 &amp; 3, Wisma Dhesu, No. 5, Jalan Bangsar Utama 3, 59000 Kuala Lumpur (MOTAC
            Licence KKKP 1439)
          </>
        }
        actions={[{ label: "WhatsApp: +6019 320 2877", href: QUOTE_WHATSAPP_HREF }]}
        showAddress={false}
      />
    </>
  );
}
