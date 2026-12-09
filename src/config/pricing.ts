// ---------------------------------------------------------------------------
// Price sheet, shown at /pricing/.
// ---------------------------------------------------------------------------
// Prices were set at or just under what other Katy and west Houston irrigation
// companies advertised in December 2026 (comparison and sources in PR #9).
// Re-check them each season. `price` is free text, so "$95", "From $45" or
// "Free quote" all work. Leave `pricing.groups` empty to hide the page.

export type PriceItem = {
  name: string;
  price: string;
  /** Optional unit or detail, e.g. "per head" or "up to 8 zones". */
  unit?: string;
  /** Optional one-line note shown under the item. */
  note?: string;
};

export type PriceGroup = {
  title: string;
  /** Service page this group links to (slug from `services` in site.ts). */
  serviceSlug?: string;
  items: PriceItem[];
};

export const pricing = {
  headline: "Service pricing",
  intro:
    "Flat prices for the work we do most. You'll always get the exact price and approve it before any work starts.",
  groups: [
    {
      title: "Service call",
      serviceSlug: "sprinkler-repair",
      items: [
        { name: "Service call and diagnosis", price: "$85", note: "Credited toward the repair if you go ahead on the same visit." },
        { name: "Wire troubleshooting and other repairs", price: "$85", unit: "per hour" },
      ],
    },
    {
      title: "Sprinkler heads",
      serviceSlug: "sprinkler-repair",
      items: [
        { name: "Replace pop-up spray head (4\")", price: "$22", unit: "per head" },
        { name: "Replace pop-up spray head (6\")", price: "$32", unit: "per head" },
        { name: "Replace pop-up spray head (12\")", price: "$38", unit: "per head" },
        { name: "Replace rotor head", price: "$38", unit: "per head" },
        { name: "Replace nozzle", price: "$8", unit: "per nozzle" },
        { name: "Raise or lower a head", price: "From $17", unit: "per head" },
        { name: "Add a head (1–5 ft from the line)", price: "From $115" },
        { name: "Move a head (1–5 ft)", price: "From $85" },
      ],
    },
    {
      title: "Valves",
      serviceSlug: "sprinkler-repair",
      items: [
        { name: "Replace solenoid", price: "$110" },
        { name: "Replace diaphragm and solenoid", price: "$165" },
        { name: "Replace valve", price: "From $225" },
        { name: "Locate a buried valve", price: "$45" },
      ],
    },
    {
      title: "Leaks and lines",
      serviceSlug: "sprinkler-repair",
      items: [
        { name: "Flex line leak repair", price: "$40" },
        { name: "Lateral line leak repair (PVC)", price: "From $115" },
        { name: "Main line leak repair (PVC)", price: "From $180" },
      ],
    },
    {
      title: "Seasonal servicing",
      serviceSlug: "seasonal-servicing",
      items: [
        { name: "Seasonal checkup", price: "$95", unit: "up to 8 zones", note: "Every zone inspected, controller adjusted for the season, written estimate for any repairs." },
        { name: "Freeze prep", price: "$50", unit: "up to 8 zones", note: "Winter schedule, freeze sensor check, and exposed parts drained where needed." },
        { name: "Freeze prep plus spring checkup", price: "$125", unit: "up to 8 zones" },
        { name: "Insulated cover for exposed pipe, installed", price: "$85" },
        { name: "Each zone over 8", price: "$10", unit: "per zone", note: "For seasonal checkups and freeze prep." },
      ],
    },
    {
      title: "System efficiency",
      serviceSlug: "sprinkler-audit",
      items: [
        // The service page reads these two lines too.
        { name: "System Efficiency Service", price: "$175", unit: "up to 8 zones", note: "Catch-can test on every applicable zone, one-page report and a custom watering schedule." },
        { name: "Each zone over 8", price: "$15", unit: "per zone" },
      ],
    },
    {
      title: "Controllers",
      serviceSlug: "smart-controllers",
      items: [
        { name: "Standard controller, 6 zones", price: "$285", unit: "installed" },
        { name: "Standard controller, 8 zones", price: "$335", unit: "installed" },
        { name: "Smart Wi-Fi controller, 8 zones", price: "$399", unit: "installed", note: "Set up and connected to your phone." },
        { name: "Smart Wi-Fi controller, 16 zones", price: "$499", unit: "installed" },
        { name: "Rain/freeze sensor", price: "From $125", unit: "installed" },
      ],
    },
    {
      title: "Drip, new zones and installs",
      serviceSlug: "new-zones-and-installs",
      items: [
        { name: "Add a zone to an existing system", price: "From $550", unit: "per zone", note: "Includes the valve, wiring and up to 6 heads. Exact price after a site visit." },
        { name: "Spray-to-drip zone conversion", price: "Free quote" },
        { name: "New irrigation system", price: "Free quote", note: "Priced after a site visit." },
      ],
    },
  ] as PriceGroup[],
  notes: [
    "Prices include standard parts and labor.",
    "Commercial properties and HOAs are quoted per site.",
    "You approve the price before we start. No surprise charges.",
  ],
};
