import type { Metadata } from "next";
import Link from "next/link";
import { whatsappHref } from "@/lib/whatsapp";
import { contact } from "@/lib/schema";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact MVK Housing on WhatsApp, phone or email. Serving home buyers and sellers across Chennai, Kanchipuram, Chengalpattu and Thiruvallur.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact Us | MVK Housing", url: "/contact" },
};

export default function ContactPage() {
  const cards = [
    {
      label: "WhatsApp",
      value: "Chat with Mahendran",
      href: whatsappHref("Hi MVK Housing, I'd like to get in touch."),
      external: true,
      wa: "contact:whatsapp",
    },
    { label: "Phone", value: contact.phoneDisplay, href: `tel:${contact.phoneE164}` },
    { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { label: "Working hours", value: contact.hours },
  ];

  return (
    <div>
      <section className="bg-ink text-cream py-14 md:py-20">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ]}
          />
          <p className="mt-8 text-xs uppercase tracking-[0.3em] text-gold">Contact Us</p>
          <h1 className="mt-3 font-display text-4xl md:text-5xl font-semibold">
            Talk to MVK Housing
          </h1>
          <p className="mt-3 max-w-xl text-cream/60">
            Every enquiry goes straight to our founder, Mahendran, and gets a reply the same day.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 md:px-8 py-14 md:py-20">
        <div className="grid gap-5 sm:grid-cols-2">
          {cards.map((c) => {
            const inner = (
              <>
                <p className="text-xs uppercase tracking-widest text-gold-dark">{c.label}</p>
                <p className="mt-2 font-display text-xl break-words">{c.value}</p>
              </>
            );
            return c.href ? (
              <a
                key={c.label}
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                {...(c.wa ? { "data-wa-label": c.wa } : {})}
                className="rounded-2xl border border-ink/10 bg-cream-card p-6 hover:border-gold/50 transition-colors"
              >
                {inner}
              </a>
            ) : (
              <div key={c.label} className="rounded-2xl border border-ink/10 bg-cream-card p-6">
                {inner}
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl border border-ink/10 bg-cream-soft p-6">
          <p className="text-xs uppercase tracking-widest text-gold-dark">Areas we serve</p>
          <p className="mt-2 font-display text-xl">{contact.areas.join(" · ")}</p>
          <div className="mt-5 flex flex-wrap gap-3 text-sm">
            <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="rounded-full border border-ink/15 px-4 py-2 hover:border-gold">
              Instagram
            </a>
            <a href={contact.facebook} target="_blank" rel="noopener noreferrer" className="rounded-full border border-ink/15 px-4 py-2 hover:border-gold">
              Facebook
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          <Link href="/buy" className="rounded-2xl border border-ink/10 bg-cream-card p-6 hover:border-gold/50">
            <p className="text-xs uppercase tracking-widest text-gold-dark">Buying?</p>
            <p className="mt-2 font-display text-xl">Browse our projects &rarr;</p>
          </Link>
          <Link href="/sell" className="rounded-2xl border border-ink/10 bg-cream-card p-6 hover:border-gold/50">
            <p className="text-xs uppercase tracking-widest text-gold-dark">Selling?</p>
            <p className="mt-2 font-display text-xl">Share your property details &rarr;</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
