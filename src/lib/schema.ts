import { budgetRangeLabel, whatsappNumber } from "@/data/config";
import { projects, type Project } from "@/data/projects";
import { dictionary } from "@/i18n/dictionary";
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
        priceRange: budgetRangeLabel,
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

/** A finished home shown as past work, so there is no offer, price or availability. */
export function projectSchema(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": project.units === 1 ? "SingleFamilyResidence" : "ApartmentComplex",
    name: project.name,
    url: `${siteUrl}/projects/${project.slug}`,
    description: dictionary.en[project.about],
    ...(project.image && { image: `${siteUrl}${project.image}` }),
    address: {
      "@type": "PostalAddress",
      streetAddress: project.location,
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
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
