import { business, serviceArea, services, seo, cityNames } from "../config/site";

const dayMap: Record<string, string> = {
  Monday: "https://schema.org/Monday",
  Tuesday: "https://schema.org/Tuesday",
  Wednesday: "https://schema.org/Wednesday",
  Thursday: "https://schema.org/Thursday",
  Friday: "https://schema.org/Friday",
  Saturday: "https://schema.org/Saturday",
  Sunday: "https://schema.org/Sunday",
};

export const businessId = `${business.url}/#business`;

/** LocalBusiness / HomeAndConstructionBusiness JSON-LD for every page. */
export function businessSchema() {
  const sameAs = [business.google.profileUrl, ...business.socialLinks.map((s) => s.url)].filter(
    Boolean,
  );
  return {
    "@context": "https://schema.org",
    "@type": seo.schemaType,
    "@id": businessId,
    name: business.name,
    url: business.url,
    telephone: business.phoneE164,
    email: business.email,
    image: `${business.url}${seo.ogImage}`,
    logo: `${business.url}/icon-512.png`,
    description: seo.defaultDescription,
    foundingDate: String(business.foundingYear),
    founder: { "@type": "Person", name: business.owner },
    address: {
      "@type": "PostalAddress",
      ...(business.address.street ? { streetAddress: business.address.street } : {}),
      addressLocality: business.address.city,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.geo.latitude,
      longitude: business.geo.longitude,
    },
    areaServed: cityNames.map((name) => ({
      "@type": "City",
      name: `${name}, ${serviceArea.stateCode}`,
    })),
    openingHoursSpecification: business.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days.map((d) => dayMap[d]),
      opens: h.opens,
      closes: h.closes,
    })),
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "license",
      name: `${business.license.label} ${business.license.number}`,
      recognizedBy: {
        "@type": "GovernmentOrganization",
        name: "Texas Commission on Environmental Quality",
      },
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Irrigation services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.name,
          url: `${business.url}/services/${s.slug}/`,
        },
      })),
    },
    ...(sameAs.length ? { sameAs } : {}),
  };
}

/** Service JSON-LD for an individual service page. */
export function serviceSchema(slug: string) {
  const s = services.find((x) => x.slug === slug)!;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.name,
    description: s.metaDescription,
    url: `${business.url}/services/${s.slug}/`,
    provider: { "@id": businessId },
    areaServed: cityNames.map((name) => ({
      "@type": "City",
      name: `${name}, ${serviceArea.stateCode}`,
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${business.url}${item.path}`,
    })),
  };
}
