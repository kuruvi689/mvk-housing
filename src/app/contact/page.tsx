import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import WhatsAppButton from "@/components/WhatsAppButton";
import { contact } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact MVK Housing on WhatsApp, phone or email. Serving home buyers and sellers across Chennai, Kanchipuram, Chengalpattu and Thiruvallur.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact Us | MVK Housing", url: "/contact" },
};

export default function ContactPage() {
  const rows = [
    { label: "Phone", value: contact.phoneDisplay, href: `tel:${contact.phoneE164}` },
    { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { label: "Working hours", value: contact.hours },
    { label: "Areas", value: contact.areas.join(", ") },
  ];

  return (
    <div className="pb-20 md:pb-28">
      <PageHeader
        crumbs={[{ name: "Contact", path: "/contact" }]}
        title="Message Mahendran, get a reply the same day"
        lead="Every enquiry goes straight to him. WhatsApp is the quickest way."
      />

      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <WhatsAppButton label="WhatsApp Mahendran" track="contact:whatsapp" className="btn-large mt-8 w-full sm:w-auto" />

        <dl className="mt-14 border-t border-ink/10">
          {rows.map((r) => (
            <div key={r.label} className="grid gap-1 border-b border-ink/10 py-5 sm:grid-cols-4">
              <dt className="text-ink/75">{r.label}</dt>
              <dd className="figures break-words text-lg sm:col-span-3">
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

        <p className="mt-10 text-lg">
          Looking for a home?{" "}
          <Link href="/buy" className="link">
            See our homes
          </Link>
          . Selling one?{" "}
          <Link href="/sell" className="link">
            Share the details
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
