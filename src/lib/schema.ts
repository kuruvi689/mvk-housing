import { projects, whatsappNumber, type Project } from "@/data/projects";
import { siteDescription, siteName, siteUrl } from "@/lib/site";

export const contact = {
  phoneDisplay: "+91 98400 55269",
  phoneE164: `+${whatsappNumber}`,
  email: "jawmahaae@gmail.com",
  hours: "9:00 AM – 5:00 PM",
  areas: ["Chennai", "Kanchipuram", "Chengalpattu", "Thiruvallur"],
  instagram: "https://instagram.com/vmk_housing",
  facebook: "https://facebook.com/profile.php?id=61573140956804",
};

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["RealEstateAgent", "HomeAndConstructionBusiness"],
        "@id": `${siteUrl}/#business`,
        name: siteName,
        legalName: "MVK Housing LLP",
        url: siteUrl,
        logo: `${siteUrl}/icon.svg`,
        image: `${siteUrl}/opengraph-image.png`,
        description: siteDescription,
        telephone: contact.phoneE164,
        email: contact.email,
        founder: { "@type": "Person", name: "Mahendran M.A", jobTitle: "Founder" },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Chennai",
          addressRegion: "Tamil Nadu",
          addressCountry: "IN",
        },
        areaServed: contact.areas.map((name) => ({ "@type": "City", name })),
        sameAs: [contact.instagram, contact.facebook],
        priceRange: "₹50 Lakhs – ₹2 Crore+",
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: siteName,
        publisher: { "@id": `${siteUrl}/#business` },
        inLanguage: ["en-IN", "ta-IN"],
      },
    ],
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
      item: `${siteUrl}${item.path}`,
    })),
  };
}

function priceInRupees(price: string): number | undefined {
  const match = price.match(/[\d.]+/);
  if (!match) return undefined;
  const value = parseFloat(match[0]);
  if (/crore/i.test(price)) return Math.round(value * 10_000_000);
  if (/lakh/i.test(price)) return Math.round(value * 100_000);
  return undefined;
}

export function projectSchema(project: Project) {
  const rupees = priceInRupees(project.price);
  const rooms = parseInt(project.bhk, 10);
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: `${project.name}, ${project.location}`,
    url: `${siteUrl}/projects/${project.slug}`,
    description: project.description,
    ...(project.image && { image: `${siteUrl}${project.image}` }),
    provider: { "@id": `${siteUrl}/#business` },
    about: {
      "@type": project.bhk === "4BHK" ? "SingleFamilyResidence" : "House",
      name: project.name,
      numberOfBedrooms: Number.isFinite(rooms) ? rooms : undefined,
      floorSize: { "@type": "QuantitativeValue", value: project.areaSqft, unitCode: "FTK" },
      address: {
        "@type": "PostalAddress",
        streetAddress: project.location,
        addressLocality: "Chennai",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
    },
    offers: rupees
      ? {
          "@type": "Offer",
          price: rupees,
          priceCurrency: "INR",
          availability:
            project.status === "completed"
              ? "https://schema.org/SoldOut"
              : "https://schema.org/InStock",
        }
      : undefined,
  };
}

export function projectListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${siteUrl}/projects/${p.slug}`,
      name: p.name,
    })),
  };
}
