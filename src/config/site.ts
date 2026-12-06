/**
 * ============================================================================
 *  SITE CONFIG: the only file you need to edit for a new client.
 * ============================================================================
 *
 *  Everything business-specific lives here: name, phone, service area,
 *  services, copy, colors, and SEO defaults. Layouts and pages read from this
 *  file and contain no business details of their own.
 *
 *  New client checklist:
 *    1. Fill in every value marked [BRACKETS] or "TODO:" below.
 *    2. Swap the photos in src/assets/photos/ (keep the same file names, or
 *       update the `image` fields below).
 *    3. Replace the logo SVGs in public/logo/, the icons in public/
 *       (favicon.svg, favicon.ico, apple-touch-icon.png, icon-512.png) and
 *       public/og-image.png (1200x630). Keep the original package in brand/.
 *    4. Run `npm run launch-check` to list anything still left as a placeholder.
 *
 *  "TODO:" comments mark claims the owner must confirm before launch
 *  (years of experience, warranties, response times, etc.). Do not publish a
 *  claim you can't back up.
 */

// Photos are referenced by file name inside src/assets/photos/. Astro resizes
// them and serves modern formats (WebP) automatically. To swap a photo, drop a
// new file in that folder with the same name, or change the name here.
// This file is also imported by the quote-form Worker, so keep it free of
// image or other non-TypeScript imports.

// ---------------------------------------------------------------------------
// Business basics
// ---------------------------------------------------------------------------

export const business = {
  /** Public business name, as it appears on the Google Business Profile. */
  name: "Merkh Irrigation",
  /** Short name for tight spots (mobile header, email subjects). */
  shortName: "Merkh",
  owner: "[Owner Name]",
  /** Owner's first name, used in friendly copy ("Call Mike directly"). */
  ownerFirstName: "[Owner]",
  /** Display format. 555 numbers are reserved for fiction, so this can't ring anyone. */
  phone: "(281) 555-0100",
  /** E.164 format for tel: links and schema. Must match `phone`. */
  phoneE164: "+12815550100",
  /** Shown on the site and used as the default destination for quote emails. */
  email: "info@example.com",
  /**
   * Production URL with no trailing slash. Used for canonical URLs, the
   * sitemap, and Open Graph tags. Set this as soon as the domain is bought.
   */
  url: "https://example.com",
  license: {
    /** e.g. "TCEQ Licensed Irrigator" */
    label: "TCEQ Licensed Irrigator",
    /** Texas irrigator licenses look like "LI0012345". */
    number: "LI[0000000]",
    /** Public lookup so customers can verify the license. */
    verifyUrl: "https://www.tceq.texas.gov/licensing",
  },
  /**
   * Backflow testing needs its own TCEQ license (Backflow Prevention Assembly
   * Tester). Leave `number` empty to hide it.
   * TODO: confirm the owner (or a sub) holds a BPAT license before offering backflow testing.
   */
  backflowLicense: {
    label: "TCEQ Backflow Prevention Assembly Tester",
    number: "",
  },
  /** TODO: confirm general liability coverage before claiming "insured". */
  insured: true,
  /** TODO: confirm the year the business started. Used for schema only. */
  foundingYear: 2026,
  /** Business hours, used on the site and in schema. 24-hour "HH:MM". */
  hours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:00", closes: "18:00" },
    { days: ["Saturday"], opens: "08:00", closes: "14:00" },
  ],
  /** Human-readable hours line for the footer. Keep in sync with `hours`. */
  hoursText: "Mon–Fri 7am–6pm · Sat 8am–2pm",
  /**
   * Google Business Profile links. Leave empty to hide.
   * reviewsUrl: the "Read reviews" link from the profile.
   * profileUrl: the Maps link to the profile itself (used in schema `sameAs`).
   */
  google: {
    reviewsUrl: "",
    profileUrl: "",
  },
  /** Other profiles (Facebook, Nextdoor, Yelp). Used in schema `sameAs`. */
  socialLinks: [] as { label: string; url: string }[],
  /**
   * Street address. Most irrigation companies are service-area businesses
   * and hide their address on Google. Leave `street` empty to keep it off the
   * site; city/region/postalCode are still used in schema.
   */
  address: {
    street: "",
    city: "Katy",
    region: "TX",
    postalCode: "[77494]",
    country: "US",
  },
  /** Rough center of the service area, for schema `geo`. */
  geo: { latitude: 29.7858, longitude: -95.8245 },
};

// ---------------------------------------------------------------------------
// Service area
// ---------------------------------------------------------------------------

export const serviceArea = {
  /** How the region is described in copy, e.g. "west Houston". */
  regionName: "the west side of Houston",
  state: "Texas",
  stateCode: "TX",
  cities: [
    {
      name: "Katy",
      note: "Cinco Ranch, Cross Creek Ranch, Elyson, Firethorne, Grand Lakes, and older Katy neighborhoods.",
    },
    {
      name: "Cypress",
      note: "Bridgeland, Towne Lake, Fairfield, Coles Crossing, and the 290 corridor.",
    },
    {
      name: "Fulshear",
      note: "Fulbrook, Weston Lakes, Jordan Ranch, and the newer builds off FM 1093 and FM 359.",
    },
    {
      name: "Richmond",
      note: "Aliana, Harvest Green, Long Meadow Farms, Pecan Grove, and the rest of central Fort Bend.",
    },
  ],
  /** Shown under the city list. */
  outsideAreaNote:
    "Just outside these areas? Call anyway. If we can't get to you, we'll tell you straight and point you to someone who can.",
};

// ---------------------------------------------------------------------------
// Services
// ---------------------------------------------------------------------------
// Each service gets a card on /services and its own page at /services/<slug>/.
// Add, remove, or reorder freely. `slug` must be URL-safe and unique.

export type Service = {
  slug: string;
  name: string;
  /** One-line summary for cards. */
  summary: string;
  /** Meta description for the service page (aim for 140–160 characters). */
  metaDescription: string;
  /** Paragraphs for the service page. */
  body: string[];
  /** "What's included" checklist. */
  includes: string[];
  /** File name in src/assets/photos/. */
  image: string;
  imageAlt: string;
};

export const services: Service[] = [
  {
    slug: "sprinkler-installation",
    name: "Sprinkler Installation",
    summary:
      "New systems designed around your yard, your soil, and your water bill, not a one-size-fits-all layout.",
    metaDescription:
      "Sprinkler system installation in Katy, Cypress, Fulshear and Richmond by a TCEQ licensed irrigator. Designed for Gulf Coast clay and summer heat.",
    body: [
      "A good sprinkler system starts with a walk around your yard. We look at where the sun hits, where water pools after a storm, and which beds need a different setup than the turf. Then we lay out zones so the St. Augustine in full sun isn't sharing a schedule with the shady side of the house.",
      "Our soil here is mostly heavy clay. It takes water slowly and sheds the rest down the curb. We design for that with matched-precipitation heads and zone run times that let water soak in instead of running off.",
      "Every install includes a rain/freeze sensor, a permit where your city requires one, and a walkthrough at the end so you know how to run the controller. TODO: confirm which cities in the service area require an irrigation permit and who pulls it.",
    ],
    includes: [
      "On-site design and written quote",
      "Zones split by sun, shade, turf, and beds",
      "Rain/freeze sensor on every system",
      "Backflow preventer installed to code",
      "Controller setup and a walkthrough when we're done",
      "TODO: warranty terms on parts and labor",
    ],
    image: "sprinkler-installation.jpg",
    imageAlt: "Pop-up sprinkler heads watering a green lawn in front of a brick house",
  },
  {
    slug: "sprinkler-repair",
    name: "Sprinkler Repair",
    summary:
      "Broken heads, leaking valves, dead zones, and controllers that won't cooperate. We find the problem and fix it.",
    metaDescription:
      "Sprinkler repair in Katy, Cypress, Fulshear and Richmond. Broken heads, leaks, dead zones, wiring and valve problems fixed by a licensed irrigator.",
    body: [
      "Most repair calls come down to a handful of things: a head that got run over by the mower, a valve that won't shut off, a wire that got cut when someone put in a fence post, or a controller that lost its program after a power outage.",
      "We troubleshoot the whole system, not just the spot you noticed. If one zone is dead, we check the wiring and the valve before we start digging. You'll get a clear explanation of what's wrong and what it costs before we fix anything.",
      "Soggy spot in the yard or a water bill that jumped for no reason? That's often a slow leak in a lateral line or a valve that weeps. Those are worth catching early. TODO: confirm whether you offer same-day or next-day repair and say so here if you do.",
    ],
    includes: [
      "Full system check, not just the obvious problem",
      "Head, nozzle, and valve replacement",
      "Leak detection and line repair",
      "Wire tracing and repair",
      "Controller reprogramming",
      "Upfront price before the work starts",
    ],
    image: "sprinkler-repair.jpg",
    imageAlt: "Close-up of a technician's hands replacing a sprinkler head in the grass",
  },
  {
    slug: "drip-irrigation",
    name: "Drip Irrigation",
    summary:
      "Water that goes straight to the roots of your beds, shrubs, and trees, with less waste and fewer weeds.",
    metaDescription:
      "Drip irrigation for flower beds, shrubs, trees and gardens in Katy, Cypress, Fulshear and Richmond. Less water waste, healthier plants.",
    body: [
      "Spray heads are made for grass. Flower beds, foundation shrubs, and vegetable gardens do better with drip: low-flow emitters or tubing that put water right at the roots. Less water hits the sidewalk, less evaporates in August, and fewer weeds sprout between plants.",
      "We can convert existing spray zones to drip or add new drip zones to your system. Drip also keeps water off your foundation and siding when it's set up right.",
    ],
    includes: [
      "Spray-to-drip zone conversions",
      "New drip zones for beds, trees, and gardens",
      "Pressure regulation and filtration",
      "Emitter layout matched to each plant",
    ],
    image: "drip-irrigation.jpg",
    imageAlt: "Drip irrigation tubing running along the base of plants in a mulched garden bed",
  },
  {
    slug: "smart-controllers",
    name: "Smart Controller Installs",
    summary:
      "Wi-Fi controllers that adjust for weather and let you run your sprinklers from your phone.",
    metaDescription:
      "Smart sprinkler controller installation in Katy, Cypress, Fulshear and Richmond. Weather-based scheduling and phone control. Ask about utility rebates.",
    body: [
      "A smart controller checks the local forecast and skips watering when rain is coming. It can also adjust run times as the weather heats up or cools down, so you're not watering in December like it's July.",
      "We'll install it, connect it to your Wi-Fi, set up every zone with the right run times, and show you the app. If your city or water district has watering-day restrictions, we'll program those in.",
      "Some water utilities in the area offer rebates on smart controllers. TODO: list current rebate programs (e.g. from your city or MUD) and confirm they're still running.",
    ],
    includes: [
      "Controller supply and install",
      "Wi-Fi and app setup",
      "Zone-by-zone scheduling",
      "Watering restriction schedules programmed in",
    ],
    image: "smart-controller.jpg",
    imageAlt: "Smart irrigation controller mounted on a garage wall next to a phone showing its app",
  },
  {
    slug: "seasonal-checkups",
    name: "Winterization & Seasonal Checkups",
    summary:
      "Spring start-up, a summer tune-up, and freeze prep before the cold snaps hit.",
    metaDescription:
      "Sprinkler winterization, freeze protection and seasonal checkups in Katy, Cypress, Fulshear and Richmond. Catch leaks and protect your backflow preventer.",
    body: [
      "We don't get long winters, but we get hard freezes, and an exposed backflow preventer can crack in one night. A fall visit covers insulating above-ground pipes and the backflow device, setting the rain/freeze sensor, and cutting run times for the cooler months.",
      "In spring we turn everything back on, walk each zone, fix heads that got knocked out of line, and set a summer schedule. A mid-summer checkup catches the leaks and clogged nozzles that cause brown patches when it's 100 degrees out.",
    ],
    includes: [
      "Zone-by-zone inspection",
      "Head adjustment and nozzle cleaning",
      "Freeze protection for backflow and exposed pipe",
      "Seasonal schedule changes",
      "TODO: maintenance plan pricing, if offered",
    ],
    image: "seasonal-checkup.jpg",
    imageAlt: "Insulated cover wrapped around a backflow preventer next to a house",
  },
  {
    slug: "backflow-testing",
    name: "Backflow Testing",
    summary:
      "Testing that keeps irrigation water out of your drinking water, with the paperwork filed for you.",
    metaDescription:
      "Backflow prevention assembly testing in Katy, Cypress, Fulshear and Richmond. Tests done and results filed with your water utility.",
    body: [
      "Your sprinkler system has a backflow preventer that stops yard water from getting pulled back into the drinking water supply. Many cities and MUDs around Houston require it to be tested when it's installed and on a regular schedule after that.",
      "We test the device, make repairs if it fails, and send the results to your water provider so you don't get a letter about it. TODO: confirm the testing schedule your local utilities require and who files the report.",
    ],
    includes: [
      "Backflow assembly test",
      "Repair or replacement if it fails",
      "Test report filed with your water utility",
    ],
    image: "backflow-testing.jpg",
    imageAlt: "Brass backflow prevention assembly with test gauges attached",
  },
];

// ---------------------------------------------------------------------------
// Page copy
// ---------------------------------------------------------------------------

export const home = {
  heroHeadline: "Irrigation repair and servicing",
  heroSubhead:
    "Sprinkler and irrigation system service for homeowners and commercial properties in Katy, Cypress, Fulshear, and Richmond.",
  heroImage: "hero.jpg",
  heroImageAlt: "Healthy green lawn being watered by sprinklers in the early morning",
  /** Short trust points under the hero. */
  trustPoints: [
    "TCEQ licensed irrigator",
    "Upfront pricing before work starts",
    "Owner on every job", // TODO: confirm the owner is on every job; soften if crews will work without him.
  ],
  /** "Why us" section. Keep it specific and true. */
  whyUs: [
    {
      title: "You talk to the owner",
      text: "When you call, you get the person who'll actually be in your yard, not a call center.",
    },
    {
      title: "We explain before we dig",
      text: "You'll know what's wrong, what it costs, and what your options are before any work starts.",
    },
    {
      title: "Built for Gulf Coast yards",
      text: "Clay soil, 100-degree summers, surprise freezes, and watering restrictions. We design and service systems for the way things actually are here.",
    },
  ],
};

export const about = {
  headline: "A local irrigation company that picks up the phone",
  /** Owner story. Write it in plain first person or third person. */
  story: [
    "[Owner Name] started Merkh Irrigation after [TODO: X years] working on sprinkler systems around the west side of Houston. TODO: replace with the owner's real background: where he learned the trade, how long he's done it, and why he went out on his own.",
    "We work on homes and commercial properties alike. The idea is simple: show up when we say we will, explain the problem in plain English, charge a fair price, and do work that holds up. Most of our business comes from neighbors telling neighbors, and we'd like to keep it that way.",
    "We're licensed by the Texas Commission on Environmental Quality (TCEQ), which means every system we install or repair meets state irrigation rules, including backflow protection and rain/freeze sensors.",
  ],
  ownerImage: "owner.jpg",
  ownerImageAlt: "[Owner Name], owner of Merkh Irrigation, standing in a customer's front yard",
};

export const quote = {
  headline: "Get a free quote",
  intro:
    "Tell us what's going on and we'll get back to you within one business day. TODO: confirm the response time you can actually keep. If it's urgent, like a valve stuck on or water pouring out, just call.",
  successMessage:
    "Thanks! We got your request and will get back to you within one business day. TODO: match the response time above.",
};

// ---------------------------------------------------------------------------
// Brand
// ---------------------------------------------------------------------------
// Colors are injected as CSS variables, so changing them here re-themes the
// whole site. Keep text-on-color contrast at 4.5:1 or better (check at
// https://webaim.org/resources/contrastchecker/).

export const brand = {
  /**
   * Logo files in public/logo/. Use the supplied artwork as-is.
   * `light` sits on light backgrounds (header); `dark` on navy (footer).
   * Width and height are the SVG's intrinsic size, used to reserve space.
   */
  logo: {
    light: "/logo/merkh-logo-primary.svg",
    dark: "/logo/merkh-logo-reverse.svg",
    width: 658,
    height: 271,
    /** Accessible name for the logo link in the header. */
    homeLinkLabel: "Merkh Irrigation home",
  },
  /** Merkh brand palette: Field Navy, Forest Green, Warm White, Soft Green. */
  colors: {
    /** Main brand color: buttons, links, accents. White text sits on it. */
    primary: "#185832", // Forest Green
    /** Darker shade for hover states. */
    primaryDark: "#0f3d22",
    /** Light tint for section backgrounds. */
    primaryLight: "#e9f1e5",
    /** Secondary color for bands. White text sits on it. */
    accent: "#09284A", // Field Navy
    accentLight: "#e7ecf2",
    /** Call-to-action color for the click-to-call button. Dark text sits on it. */
    cta: "#A9CC9B", // Soft Green
    ctaDark: "#93bb83",
    /** Body text, footer, and dark surfaces. */
    ink: "#09284A", // Field Navy
    /** Page background. */
    paper: "#F6F5EF", // Warm White
  },
  /** Brand type: Georgia headings, system sans-serif for everything else. */
  fonts: {
    heading: 'Georgia, "Times New Roman", serif',
    body: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  /** Used for the browser UI color on mobile. */
  themeColor: "#09284A",
};

// ---------------------------------------------------------------------------
// SEO, integrations
// ---------------------------------------------------------------------------

export const seo = {
  /** Appended to page titles: "Sprinkler Repair | <titleSuffix>". */
  titleSuffix: "Merkh Irrigation · Katy, TX",
  defaultDescription:
    "Irrigation repair and servicing for homes and commercial properties in Katy, Cypress, Fulshear, and Richmond, TX. TCEQ licensed irrigator. Free quotes.",
  /** schema.org type. HomeAndConstructionBusiness fits most trades. */
  schemaType: "HomeAndConstructionBusiness",
  /** Default social share image in public/ (1200x630). */
  ogImage: "/og-image.png",
  locale: "en_US",
};

export const integrations = {
  /**
   * Cloudflare Turnstile site key (public, safe to commit). The matching
   * secret goes in `wrangler secret put TURNSTILE_SECRET_KEY`.
   * The default is Cloudflare's always-pass TEST key: replace before launch.
   */
  turnstileSiteKey: "1x00000000000000000000AA",
  /**
   * Cloudflare Web Analytics token (optional). Leave empty for no analytics.
   * If the site is proxied through Cloudflare you can instead turn on Web
   * Analytics in the dashboard and leave this empty.
   */
  cloudflareAnalyticsToken: "",
};

// ---------------------------------------------------------------------------
// Derived helpers (no need to edit)
// ---------------------------------------------------------------------------

export const telHref = `tel:${business.phoneE164}`;
export const cityNames = serviceArea.cities.map((c) => c.name);
/** "Katy, Cypress, Fulshear, and Richmond" */
export const cityList =
  cityNames.length <= 2
    ? cityNames.join(" and ")
    : `${cityNames.slice(0, -1).join(", ")}, and ${cityNames[cityNames.length - 1]}`;

const site = { business, serviceArea, services, home, about, quote, brand, seo, integrations };
export default site;
