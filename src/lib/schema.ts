import { business, serviceArea, services, audiences, seo, cityNames } from "../config/site";

const day = (d: string) => `https://schema.org/${d}`;
export const businessId = `${business.url}/#business`;
const areaServed = () =>
  cityNames.map((name) => ({ "@type": "City", name: `${name}, ${serviceArea.stateCode}` }));

/** HomeAndConstructionBusiness JSON-LD, on every page. */
export function businessSchema() {
  const sameAs = [business.google.profileUrl, ...business.socialLinks.map((s) => s.url)].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": seo.schemaType,
    "@id": businessId,
    name: business.name,
    description: business.summary,
    url: business.url,
    telephone: business.phoneE164,
    email: business.email,
    logo: `${business.url}/icon-512.png`,
    image: `${business.url}${seo.ogImage}`,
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
    geo: { "@type": "GeoCoordinates", latitude: business.geo.latitude, longitude: business.geo.longitude },
    areaServed: areaServed(),
    openingHoursSpecification: business.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days.map(day),
      opens: h.opens,
      closes: h.closes,
    })),
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "license",
      name: `${business.license.label} ${business.license.number}`,
      recognizedBy: { "@type": "GovernmentOrganization", name: "Texas Commission on Environmental Quality" },
    },
    knowsAbout: audiences.map((a) => a.name),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Irrigation repair and servicing",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, url: `${business.url}/services/${s.slug}/` },
      })),
    },
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function serviceSchema(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: name,
    description,
    url: `${business.url}${path}`,
    provider: { "@id": businessId },
    areaServed: areaServed(),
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
