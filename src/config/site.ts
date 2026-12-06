/**
 * ============================================================================
 *  SITE CONFIG: the one file to edit for a new client.
 * ============================================================================
 *
 *  Every business detail, every line of page copy, the brand palette, and SEO
 *  defaults live here. Layouts and pages only read from this file.
 *
 *  New client checklist (full version in README.md):
 *    1. Fill in everything marked [BRACKETS] or "TODO:".
 *    2. Drop the client's brand package in brand/ and copy the logo SVGs and
 *       icons into public/ (see README "Onboarding a new client").
 *    3. Swap the photos in src/assets/photos/ (same file names, or change the
 *       `image` fields below).
 *    4. Run `npm run launch-check` and fix what it lists.
 *
 *  "TODO:" marks a claim the owner has to confirm before launch. Don't
 *  publish anything that can't be backed up.
 *
 *  This file is also imported by the quote-form Worker (worker/index.ts), so
 *  keep it plain TypeScript with no image or Astro imports. Photos are
 *  referenced by file name.
 */

// ---------------------------------------------------------------------------
// Business
// ---------------------------------------------------------------------------

export const business = {
  name: "Merkh Irrigation",
  /** Used in tight spots such as email sender names. */
  shortName: "Merkh",
  /** One line that says what the company does (from the brand guidelines). */
  summary: "Irrigation repair and servicing for homes and commercial properties.",
  owner: "[Owner Name]",
  ownerFirstName: "[Owner]",
  /** Display format. 555-01xx numbers are reserved for fiction and never ring. */
  phone: "(281) 555-0100",
  /** E.164 format for tel: links and schema. Must match `phone`. */
  phoneE164: "+12815550100",
  /** Public email. Also the default inbox for service requests. */
  email: "info@example.com",
  /** Production URL, no trailing slash. Used for canonical URLs and the sitemap. */
  url: "https://example.com",
  license: {
    label: "TCEQ Licensed Irrigator",
    /** Texas irrigator licenses look like "LI0012345". */
    number: "LI[0000000]",
    verifyUrl: "https://www.tceq.texas.gov/licensing",
  },
  /**
   * Backflow testing needs a separate TCEQ Backflow Prevention Assembly
   * Tester license. Leave `number` empty to hide it.
   * TODO: confirm who holds the BPAT license before offering backflow testing.
   */
  backflowLicense: { label: "TCEQ Backflow Prevention Assembly Tester", number: "" },
  /** TODO: confirm liability coverage before showing "Licensed and insured". */
  insured: true,
  /** TODO: confirm the year the business started (used in schema only). */
  foundingYear: 2026,
  hours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:00", closes: "18:00" },
    { days: ["Saturday"], opens: "08:00", closes: "13:00" },
  ],
  /** Short hours line for the footer. Keep in sync with `hours`. TODO: confirm hours. */
  hoursText: "Mon–Fri 7 am–6 pm, Sat 8 am–1 pm",
  /** Google Business Profile. Leave a value empty to hide its link. */
  google: { reviewsUrl: "", profileUrl: "" },
  socialLinks: [] as { label: string; url: string }[],
  /**
   * Service-area businesses usually hide the street address. Leave `street`
   * empty to keep it off the site; the rest still goes into schema.
   */
  address: { street: "", city: "Katy", region: "TX", postalCode: "[77494]", country: "US" },
  geo: { latitude: 29.7858, longitude: -95.8245 },
};

// ---------------------------------------------------------------------------
// Brand (from brand/Merkh-Irrigation-Brand-Guidelines.pdf)
// ---------------------------------------------------------------------------

export const brand = {
  logo: {
    /** Full color, for white or Warm White backgrounds. */
    onLight: "/logo/merkh-logo-primary.svg",
    /** White and Soft Green, for Field Navy backgrounds. */
    onDark: "/logo/merkh-logo-reverse.svg",
    width: 658,
    height: 271,
    /** Guidelines: 220px on desktop, at least 180px in the mobile header. */
    headerWidthDesktop: 220,
    headerWidthMobile: 180,
    /** Accessible name for the logo link (guidelines). */
    homeLinkLabel: "Merkh Irrigation home",
  },
  colors: {
    navy: "#09284A", //   Field Navy: headings, hero, footer
    green: "#185832", //  Forest Green: labels, links, primary buttons
    white: "#F6F5EF", //  Warm White: page background
    soft: "#A9CC9B", //   Soft Green: call-to-action on navy
    /** Supporting shades derived from the palette (not in the guidelines). */
    softTint: "#E4EDDD",
    line: "#D8DCCF",
    body: "#24323F",
    muted: "#55606A",
  },
  fonts: {
    /** Guidelines: Georgia for headings. */
    heading: 'Georgia, "Times New Roman", Times, serif',
    /** Guidelines: system sans-serif for body text, navigation, and buttons. */
    body: 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
};

// ---------------------------------------------------------------------------
// Service area
// ---------------------------------------------------------------------------

export const serviceArea = {
  regionName: "west Houston",
  stateCode: "TX",
  cities: [
    { name: "Katy", areas: "Cinco Ranch, Cross Creek Ranch, Elyson, Firethorne, Grand Lakes, Old Katy" },
    { name: "Cypress", areas: "Bridgeland, Towne Lake, Fairfield, Coles Crossing, the 290 corridor" },
    { name: "Fulshear", areas: "Fulbrook, Weston Lakes, Jordan Ranch, Cross Creek West" },
    { name: "Richmond", areas: "Aliana, Harvest Green, Long Meadow Farms, Pecan Grove" },
  ],
  outsideNote:
    "Close to one of these but not in it? Call and ask. If it's too far for us, we'll say so.",
};

// ---------------------------------------------------------------------------
// Services
// ---------------------------------------------------------------------------
// Repair and servicing lead, per the guidelines. Each service gets a page at
// /services/<slug>/. `signs` are the problems customers notice themselves.

/** Icon names available in src/components/Icon.astro. */
export type IconKey =
  | "phone" | "check" | "arrow" | "menu" | "close"
  | "drop" | "wrench" | "calendar" | "gauge" | "shield" | "sprout" | "pin" | "star" | "clock";

export type Service = {
  slug: string;
  /** Icon shown in the round badge on service cards. */
  icon: IconKey;
  name: string;
  summary: string;
  metaDescription: string;
  signs: string[];
  body: string[];
  includes: string[];
  image: string;
  imageAlt: string;
  /** Who it's for: shown as a small label. */
  fit: "Homes" | "Commercial" | "Homes and commercial";
};

export const services: Service[] = [
  {
    slug: "sprinkler-repair",
    icon: "wrench",
    name: "Sprinkler Repair",
    summary: "Broken heads, leaks, zones that won't turn on or won't shut off.",
    metaDescription:
      "Sprinkler and irrigation repair in Katy, Cypress, Fulshear and Richmond, TX. Broken heads, leaks, valves, wiring and dead zones. Licensed irrigator.",
    signs: [
      "A head is broken, tilted, or spraying the street",
      "One zone won't come on, or won't shut off",
      "Soggy ground or a puddle that never dries",
      "Water bill jumped and you don't know why",
    ],
    body: [
      "Most repairs come down to a few things: a head that got hit by a mower, a valve that sticks, a wire cut by a fence post or a new flower bed, or a line cracked by roots or settling soil.",
      "We start by running each zone and finding the actual cause. Then we tell you what's wrong and what it costs to fix before we start. If something else is about to fail, we'll point it out, but you decide what gets done.",
    ],
    includes: [
      "Zone-by-zone check of the whole system",
      "Head, nozzle, and riser replacement",
      "Valve repair and replacement",
      "Leak location and line repair",
      "Wire tracing and repair",
      "Price agreed before work starts",
    ],
    image: "sprinkler-repair.jpg",
    imageAlt: "Technician replacing a broken sprinkler head",
    fit: "Homes and commercial",
  },
  {
    slug: "seasonal-servicing",
    icon: "calendar",
    name: "Seasonal Servicing",
    summary: "Spring start-up, summer tune-ups, and freeze prep before a cold snap.",
    metaDescription:
      "Seasonal irrigation servicing in Katy, Cypress, Fulshear and Richmond, TX: spring start-up, summer checkups, winterization and freeze protection.",
    signs: [
      "Brown patches showing up in summer",
      "Heads spraying the driveway or the house",
      "The schedule hasn't changed since you moved in",
      "A freeze is in the forecast and the backflow is exposed",
    ],
    body: [
      "A system can run for years without anyone looking at it, and that's usually when small problems turn into big water bills. A seasonal visit catches clogged nozzles, misaligned heads, and slow leaks while they're cheap to fix.",
      "Before a hard freeze we insulate the backflow preventer and exposed pipe, check the freeze sensor, and cut run times back for the cooler months. In spring we turn everything back on and set a summer schedule.",
    ],
    includes: [
      "Run and inspect every zone",
      "Adjust heads and clean or replace nozzles",
      "Freeze protection for backflow and exposed pipe",
      "Seasonal schedule changes on the controller",
      "Written notes on anything that needs attention",
      "TODO: maintenance plan pricing for homes and commercial sites, if offered",
    ],
    image: "seasonal-checkup.jpg",
    imageAlt: "Technician adjusting a sprinkler head during a zone check",
    fit: "Homes and commercial",
  },
  {
    slug: "smart-controllers",
    icon: "clock",
    name: "Controller Upgrades",
    summary: "Weather-based controllers you can run from your phone.",
    metaDescription:
      "Smart irrigation controller upgrades in Katy, Cypress, Fulshear and Richmond, TX. Weather-based schedules, phone control, watering-day rules set up for you.",
    signs: [
      "The controller lost its program after a power outage",
      "Sprinklers run in the rain",
      "You can't tell which zone is which",
      "Your city or MUD changed its watering days",
    ],
    body: [
      "A weather-based controller skips watering when rain is coming and adjusts run times as the season changes. You can check it or run a zone from your phone.",
      "We install it, connect it to Wi-Fi, label every zone, set run times for each one, and program your water provider's watering days. Commercial sites can manage several controllers from one account.",
      "TODO: check whether local utilities currently offer smart controller rebates and mention them here.",
    ],
    includes: [
      "Controller supply and installation",
      "Wi-Fi and app setup",
      "Zone labeling and run times",
      "Watering-day restrictions programmed in",
    ],
    image: "smart-controller.jpg",
    imageAlt: "Irrigation controller mounted on a garage wall",
    fit: "Homes and commercial",
  },
  {
    slug: "drip-irrigation",
    icon: "drop",
    name: "Drip Irrigation",
    summary: "Low-flow watering for beds, shrubs, and trees.",
    metaDescription:
      "Drip irrigation repair and installation in Katy, Cypress, Fulshear and Richmond, TX. Spray-to-drip conversions for beds, shrubs and trees.",
    signs: [
      "Shrubs dying while the lawn looks fine",
      "Spray heads soaking the siding or foundation",
      "Mulch washing out of the beds",
      "Drip line that's chewed, kinked, or popped loose",
    ],
    body: [
      "Spray heads are made for grass. Beds, foundation plantings, and trees do better with drip, which puts water at the roots instead of on the sidewalk and the siding.",
      "We repair existing drip zones, convert spray zones to drip, and add drip to new beds.",
    ],
    includes: [
      "Drip line repair",
      "Spray-to-drip zone conversions",
      "Pressure regulation and filtration",
      "Emitter layout matched to the plants",
    ],
    image: "drip-irrigation.jpg",
    imageAlt: "Drip line running through a mulched landscape bed",
    fit: "Homes and commercial",
  },
  {
    slug: "backflow-testing",
    icon: "shield",
    name: "Backflow Testing",
    summary: "Testing and repair, with results sent to your water provider.",
    metaDescription:
      "Backflow prevention assembly testing and repair in Katy, Cypress, Fulshear and Richmond, TX. Results filed with your water provider.",
    signs: [
      "Your water provider sent a testing notice",
      "The backflow device is leaking or dripping",
      "It cracked in a freeze",
      "You're selling or buying a property",
    ],
    body: [
      "The backflow preventer keeps irrigation water from being pulled back into the drinking water supply. Many water providers around Houston require it to be tested when it's installed and on a regular schedule after that.",
      "We test the assembly, repair or replace it if it fails, and send the results to your water provider. TODO: confirm testing schedules for local providers and who files the report.",
    ],
    includes: [
      "Backflow assembly test",
      "Repair or replacement if it fails",
      "Report sent to your water provider",
    ],
    image: "backflow-testing.jpg",
    imageAlt: "Test gauges connected to a backflow prevention assembly",
    fit: "Homes and commercial",
  },
  {
    slug: "new-zones-and-installs",
    icon: "sprout",
    name: "New Zones and Installs",
    summary: "Extending a system for new beds, or a new system done right.",
    metaDescription:
      "Irrigation installation and new zones in Katy, Cypress, Fulshear and Richmond, TX. Designed for Gulf Coast clay soil by a licensed irrigator.",
    signs: [
      "New landscaping that the current system doesn't reach",
      "A pool, patio, or addition cut through existing zones",
      "An old system that costs more to patch than to replace",
    ],
    body: [
      "Most of our work is repair and servicing, but when a yard changes, the system has to change with it. We add zones for new beds, reroute around pools and patios, and install complete systems when that makes more sense than patching an old one.",
      "Every new system gets a rain/freeze sensor and backflow protection to state code, and we split zones by sun, shade, turf, and beds. TODO: confirm which cities in the area require an irrigation permit and who pulls it.",
    ],
    includes: [
      "On-site layout and written quote",
      "Zones split by sun, shade, turf, and beds",
      "Rain/freeze sensor and backflow protection",
      "Walkthrough of the controller when we finish",
      "TODO: warranty terms on parts and labor",
    ],
    image: "sprinkler-installation.jpg",
    imageAlt: "New irrigation line and heads being installed",
    fit: "Homes and commercial",
  },
];

// ---------------------------------------------------------------------------
// Customer types ("Home Irrigation" and "Commercial Irrigation" pages)
// ---------------------------------------------------------------------------

export type Audience = {
  slug: string;
  name: string;
  /** One-line description for cards. */
  summary: string;
  metaDescription: string;
  intro: string[];
  /** Problems this customer recognizes. */
  problems: string[];
  /** How we work with this type of customer. */
  approach: { title: string; text: string }[];
  /** Service slugs to feature on the page. */
  serviceSlugs: string[];
  image: string;
  imageAlt: string;
};

export const audiences: Audience[] = [
  {
    slug: "home-irrigation",
    name: "Home Irrigation",
    summary: "Repairs, tune-ups, and controller help for houses and small properties.",
    metaDescription:
      "Home sprinkler repair and servicing in Katy, Cypress, Fulshear and Richmond, TX. Broken heads, leaks, controllers and seasonal checkups.",
    intro: [
      "Most homeowners call us because something obvious is wrong: a geyser where a head used to be, a zone that's gone quiet, or a corner of the yard turning brown while the rest stays green.",
      "We find the cause, explain it in plain terms, and give you a price before we fix it.",
    ],
    problems: [
      "Broken or buried heads",
      "Zones that won't turn on or won't shut off",
      "Dry spots and brown patches",
      "Puddles, soggy ground, or a high water bill",
      "A controller you can't figure out",
      "Freeze damage to the backflow preventer",
    ],
    approach: [
      { title: "You know the price first", text: "We explain what's wrong and what it costs before any work starts." },
      { title: "We check the whole system", text: "Not just the spot you noticed. You get a short list of anything else worth knowing." },
      { title: "We set it up to run right", text: "Run times by zone and your water provider's watering days programmed in." },
    ],
    serviceSlugs: ["sprinkler-repair", "seasonal-servicing", "smart-controllers", "drip-irrigation"],
    image: "home-irrigation.jpg",
    imageAlt: "Sprinklers watering the front lawn of a house",
  },
  {
    slug: "commercial-irrigation",
    name: "Commercial Irrigation",
    summary: "Repair and scheduled servicing for HOAs, offices, retail, and churches.",
    metaDescription:
      "Commercial irrigation repair and maintenance in Katy, Cypress, Fulshear and Richmond, TX for HOAs, office parks, retail centers and churches.",
    intro: [
      "On a commercial property, an irrigation problem usually shows up as a complaint: dead turf at the entrance, water running across a parking lot, or a utility bill nobody expected.",
      "We handle repairs and scheduled servicing for property managers, HOAs, and business owners, and we keep you informed with clear notes on what we found and what we did. TODO: confirm the size of commercial job the business can take on.",
    ],
    problems: [
      "Dead or patchy turf at entrances and common areas",
      "Water running onto sidewalks and parking lots",
      "Broken heads from mowers and traffic",
      "Controllers nobody on site knows how to run",
      "Backflow testing notices from the water provider",
      "Water bills that don't match the season",
    ],
    approach: [
      { title: "Scheduled servicing", text: "Regular inspections so problems get caught before tenants or residents notice." },
      { title: "Written notes after each visit", text: "What we checked, what we fixed, and what needs approval." }, // TODO: confirm reporting format.
      { title: "One point of contact", text: "Call or email the same person who knows your site." },
    ],
    serviceSlugs: ["sprinkler-repair", "seasonal-servicing", "backflow-testing", "smart-controllers"],
    image: "commercial-irrigation.jpg",
    imageAlt: "Irrigated landscaping at the entrance of a commercial property",
  },
];

// ---------------------------------------------------------------------------
// Page copy
// ---------------------------------------------------------------------------

export const cta = {
  /** Primary action label, from the guidelines' sample hero. */
  primary: "Request Service",
  primaryHref: "/request-service/",
};

export const home = {
  /** Guidelines' sample homepage hero. */
  headline: "Irrigation repair and servicing",
  subhead: "Sprinkler and irrigation system service for homeowners and commercial properties.",
  /** Hero photo (src/assets/photos/) and the small note card that sits on it. */
  heroImage: "hero.jpg",
  heroImageAlt: "Merkh Irrigation technician adjusting a sprinkler head",
  heroNote: { title: "Repairs, usually same week", text: "TODO: confirm the turnaround you can keep" },
  /** Short reassurance tags shown above the headline. */
  badges: ["TCEQ licensed", "Insured", "Price before work"],
  problemsHeading: "What we fix",
  problemsIntro: "If you've noticed one of these, it's worth a call.",
  problems: [
    { icon: "wrench" as IconKey, title: "Broken heads", text: "Snapped, tilted, buried, or spraying the street." },
    { icon: "drop" as IconKey, title: "Leaks", text: "Soggy spots, puddles, or a water bill that jumped." },
    { icon: "gauge" as IconKey, title: "Dead zones", text: "A zone that won't come on, or won't shut off." },
    { icon: "sprout" as IconKey, title: "Dry patches", text: "Brown spots while the rest of the yard is green." },
    { icon: "clock" as IconKey, title: "Controller trouble", text: "Lost programs, wrong days, or no idea which zone is which." },
    { icon: "shield" as IconKey, title: "Freeze damage", text: "A cracked backflow preventer or split pipe after a cold snap." },
  ],
  steps: [
    { title: "Tell us what's going on", text: "Call, or send a service request with a few details." },
    { title: "We find the cause", text: "We run the system and track down the actual problem." },
    { title: "You approve the price", text: "Nothing gets fixed until you've agreed to the cost." },
  ],
};

/**
 * Customer reviews for the home page. Paste real Google reviews here (with the
 * customer's permission). Leave the array empty to hide the section.
 */
export const reviews: { quote: string; name: string; city: string }[] = [
  { quote: "TODO: paste a real customer review.", name: "[Customer name]", city: "Katy" },
  { quote: "TODO: paste a real customer review.", name: "[Customer name]", city: "Cypress" },
  { quote: "TODO: paste a real customer review.", name: "[Customer name]", city: "Fulshear" },
];

/** Service area section image (a simple map works well). */
export const serviceAreaImage = { name: "service-area-map.jpg", alt: "Map of the Merkh Irrigation service area west of Houston" };

export const about = {
  headline: "About Merkh Irrigation",
  intro: "A local irrigation company focused on repair and servicing.",
  story: [
    "TODO: replace with the owner's real story. Where he learned the trade, how many years he's worked on irrigation systems, and why he started Merkh Irrigation.",
    "We work on homes and commercial properties across Katy, Cypress, Fulshear, and Richmond. The way we work is simple: show up when we say we will, explain the problem in everyday terms, agree on the price first, and do repairs that hold up.",
    "We're licensed by the Texas Commission on Environmental Quality (TCEQ), so the work meets state irrigation rules, including backflow protection and rain/freeze sensors on new systems.",
  ],
  image: "owner.jpg",
  imageAlt: "[Owner Name], owner of Merkh Irrigation",
};

export const request = {
  headline: "Request service",
  intro:
    "Tell us what's going on and we'll get back to you within one business day with next steps. TODO: confirm the response time you can keep. For water running that won't stop, call.",
  success:
    "Thanks. We got your request and will be in touch within one business day. TODO: match the response time above.",
  /** Options for "Property type" on the form. */
  propertyTypes: ["Home", "Commercial property", "HOA or common area"],
};

// ---------------------------------------------------------------------------
// SEO and integrations
// ---------------------------------------------------------------------------

export const seo = {
  titleSuffix: "Merkh Irrigation",
  defaultTitle: "Merkh Irrigation | Irrigation Repair & Servicing in Katy, TX",
  defaultDescription:
    "Irrigation repair and servicing for homes and commercial properties in Katy, Cypress, Fulshear, and Richmond, TX. TCEQ licensed irrigator.",
  schemaType: "HomeAndConstructionBusiness",
  /** 1200x630 share image in public/ (from the brand package). */
  ogImage: "/og-image.png",
  locale: "en_US",
};

export const integrations = {
  /**
   * Cloudflare Turnstile site key (public). The default is Cloudflare's
   * always-pass TEST key: replace it before launch. The secret goes in
   * `npx wrangler secret put TURNSTILE_SECRET_KEY`.
   */
  turnstileSiteKey: "1x00000000000000000000AA",
  /** Cloudflare Web Analytics token. Leave empty for no analytics. */
  cloudflareAnalyticsToken: "",
};

// ---------------------------------------------------------------------------
// Derived helpers (no need to edit)
// ---------------------------------------------------------------------------

export const telHref = `tel:${business.phoneE164}`;
export const cityNames = serviceArea.cities.map((c) => c.name);
export const cityList =
  cityNames.length <= 2
    ? cityNames.join(" and ")
    : `${cityNames.slice(0, -1).join(", ")}, and ${cityNames[cityNames.length - 1]}`;
export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug)!;

export const nav = [
  ...audiences.map((a) => ({ href: `/${a.slug}/`, label: a.name })),
  { href: "/services/", label: "Services" },
  { href: "/service-area/", label: "Service Area" },
  { href: "/about/", label: "About" },
];
