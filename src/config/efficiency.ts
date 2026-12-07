// ---------------------------------------------------------------------------
// System Efficiency Service page copy, shown at /services/sprinkler-audit/.
// ---------------------------------------------------------------------------
// The card, footer link, and request-form option come from the
// "sprinkler-audit" entry in `services` (site.ts). The price comes from the
// "System efficiency" group in pricing.ts, so it only has to be set once.

export const efficiency = {
  label: "Sprinkler audit · Katy and west Houston",
  headline: "System Efficiency Service",
  subhead:
    "We measure how much water each sprinkler zone puts down and how evenly it lands, then give you a one-page report and a watering schedule built on those numbers.",
  title: "Sprinkler Audit & Irrigation Efficiency in Katy & West Houston",
  metaDescription:
    "Water bill too high? Our sprinkler audit uses catch-can tests to measure every zone's precipitation rate and distribution uniformity, then gives you a scored report and custom watering schedule. Katy and west Houston, TX.",

  whoHeading: "Is this for you?",
  who: [
    { icon: "drop", title: "Your water bill is too high", text: "Most systems run long enough to keep the driest spot green, so the rest of the yard gets far more than it needs." },
    { icon: "sprout", title: "Brown spots and soggy spots", text: "Dry patches next to puddles usually mean water is landing unevenly, not that you need more of it." },
    { icon: "pin", title: "You just bought the house", text: "Find out what you inherited: how every zone performs and what it should run, before the first summer bill." },
    { icon: "shield", title: "Your HOA or MUD wants water saved", text: "Local MUDs and HOAs encourage conservation. A measured schedule cuts waste without letting the lawn go." },
  ],

  testedHeading: "What we test, in plain language",
  testedIntro:
    "Looking at a sprinkler running tells you very little. Measuring does. On every zone where it applies, we set out a grid of catch cans, run the zone for a set time, and measure what lands in each one.",
  tested: [
    {
      title: "Catch-can test",
      text: "Cups spread evenly across the zone collect the water as it falls. Each cup shows how much one spot in the yard actually got.",
    },
    {
      title: "Precipitation rate",
      text: "How fast the zone puts water down, in inches per hour. Spray heads and rotors can differ by several times, which is why one run time for every zone doesn't work.",
    },
    {
      title: "Distribution uniformity (DU)",
      text: "The industry-standard score for how evenly water lands. It compares the driest quarter of the cups to the average. The closer to 100%, the more even the coverage. We aim for 70% or better.",
    },
  ],

  whyHeading: "Why it matters",
  why: [
    { title: "Lower water use", text: "When water lands evenly, every zone can run shorter. You stop paying to overwater most of the yard just to reach one dry corner." },
    { title: "A healthier lawn", text: "Even watering at the right rate soaks in instead of running off, which grows deeper roots that hold up better in a Katy summer." },
    { title: "Fewer dry and soggy spots", text: "Fixing coverage gaps and overspray takes care of the brown patches and the spots that never dry out." },
  ],

  reportHeading: "What you get: a one-page report",
  reportIntro:
    "You keep a single page that shows how each zone scored, where the problems are, and exactly how long to run each zone.",
  /** Sample numbers for the illustration on the page. Not a real customer. */
  sampleReport: {
    zones: [
      { zone: "Zone 1", area: "Front lawn", type: "Rotor", rate: "0.6 in/hr", du: 74 },
      { zone: "Zone 2", area: "Side yard", type: "Spray", rate: "1.6 in/hr", du: 68 },
      { zone: "Zone 3", area: "Backyard, east", type: "Spray", rate: "1.8 in/hr", du: 52 },
      { zone: "Zone 4", area: "Backyard, west", type: "Rotor", rate: "0.5 in/hr", du: 71 },
    ],
    target: 70,
    problems: [
      "Zone 3: two heads blocked by shrubs, one misting from high pressure",
      "Zone 2: one head tilted, overspraying the driveway",
    ],
    schedule: [
      { zone: "Zone 1", minutes: "25 min", cycles: "2 cycles" },
      { zone: "Zone 2", minutes: "9 min", cycles: "2 cycles" },
      { zone: "Zone 3", minutes: "8 min", cycles: "2 cycles" },
      { zone: "Zone 4", minutes: "28 min", cycles: "2 cycles" },
    ],
    note: "Summer schedule, 2 days a week. Split into cycles so water soaks in.",
  },
  reportIncludes: [
    "Each zone's distribution uniformity score against a 70%+ target",
    "Each zone's measured precipitation rate",
    "The problem spots we found and what's causing them",
    "A recommended watering schedule based on the measured rates",
    "Recommended fixes, with prices, for you to approve or skip",
  ],

  fixHeading: "Fixing what we find",
  fixIntro:
    "The report tells you what's wrong. If you want it fixed, we can often do the work on the same visit, or schedule it for another day. You see the price before anything is done.",
  fixes: [
    { title: "Pressure-regulating spray bodies", text: "High pressure turns spray into mist that drifts away. Regulated heads keep the droplets the right size." },
    { title: "Matched-precipitation or MP Rotator nozzles", text: "Nozzles that put water down at the same rate, so a zone waters evenly and slowly enough to soak in." },
    { title: "Moving or adding heads", text: "Closing gaps in coverage where heads are blocked, spaced too far apart, or missing." },
    { title: "Smart controller upgrade", text: "A weather-based controller that runs the new schedule and skips rainy days.", href: "/services/smart-controllers/" },
  ],

  priceHeading: "Pricing",

  faqHeading: "Questions about sprinkler audits",
  faqs: [
    {
      q: "What is a sprinkler audit?",
      a: "It's a measured check of how your irrigation system performs. Instead of guessing, we catch and measure the water from each zone to find out how much it puts down and how evenly, then set your schedule from those numbers.",
    },
    {
      q: "What's a good distribution uniformity score?",
      a: "We target 70% or better for each zone. Lower scores mean some parts of the zone get much less water than others, so the whole zone has to run longer to keep the dry spots alive.",
    },
    {
      q: "My water bill is too high. Will this help?",
      a: "If the cause is your sprinklers, the audit shows you where the water is going: zones that run too long, uneven coverage, overspray, or high pressure. It also catches leaks and broken heads along the way. We'll tell you plainly if the problem looks like it's somewhere else.",
    },
    {
      q: "Do I have to buy the recommended fixes?",
      a: "No. You get the report and schedule either way. Every recommended fix comes with a price, and you decide what, if anything, gets done.",
    },
  ],

  ctaTitle: "Find out where your water is going",
  ctaText: "Book a System Efficiency Service and get every zone measured, scored, and scheduled.",
};
