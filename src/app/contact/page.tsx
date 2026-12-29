import type { Metadata } from "next";
import Fork from "@/components/Fork";
import PageHeader from "@/components/PageHeader";
import T from "@/components/T";
import WhatsAppButton from "@/components/WhatsAppButton";
import { contact } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact MVK Housing on WhatsApp, phone or email. For home buyers and sellers across Chennai, Kanchipuram, Chengalpattu and Thiruvallur.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact Us | MVK Housing", url: "/contact" },
};

export default function ContactPage() {
  const rows = [
    { label: "contactPhone", value: contact.phoneDisplay, href: `tel:${contact.phoneE164}` },
    { label: "contactEmail", value: contact.email, href: `mailto:${contact.email}` },
    { label: "contactHours", value: contact.hours },
    { label: "contactAreas", value: <T k="areas" /> },
  ];

  return (
    <>
      <PageHeader crumbs={[{ name: "navContact", path: "/contact" }]} title="contactTitle" lead="contactText" />

      <section className="wrap grid gap-12 py-14 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <WhatsAppButton track="contact:whatsapp" className="w-full sm:w-auto" />
        </div>
        <dl className="border-t border-ink/15 lg:col-span-8">
          {rows.map((r) => (
            <div key={r.label} className="grid gap-1 border-b border-ink/15 py-5 sm:grid-cols-3">
              <dt className="text-ink/75">
                <T k={r.label} />
              </dt>
              <dd className="figures break-words text-lg sm:col-span-2">
                {r.href ? (
                  <a href={r.href} className="link -my-2.5 inline-block py-2.5">
                    {r.value}
                  </a>
                ) : (
                  r.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <Fork />
    </>
  );
}
