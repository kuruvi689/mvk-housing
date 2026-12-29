import type { Metadata } from "next";
import Image from "next/image";
import CtaBanner from "@/components/CtaBanner";
import PageHeader from "@/components/PageHeader";
import T from "@/components/T";
import TrustSection from "@/components/TrustSection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "MVK Housing helps people buy, sell and build homes across Chennai, Kanchipuram, Chengalpattu and Thiruvallur.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About Us | MVK Housing", url: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader crumbs={[{ name: "navAbout", path: "/about" }]} title="aboutTitle" lead="aboutText" />

      <section className="wrap grid gap-12 py-16 md:py-28 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-8">
          <h2 className="font-display text-3xl md:text-4xl">
            <T k="aboutDoTitle" />
          </h2>
          <ul className="mt-8 border-t border-ink/15">
            {["aboutDo1", "aboutDo2", "aboutDo3"].map((k) => (
              <li key={k} className="border-b border-ink/15 py-6 text-lg md:text-xl">
                <T k={k} />
              </li>
            ))}
          </ul>
        </div>

        {/* The only place on the site that names the founder: the brand comes first (owner, 2026-12-29). */}
        <figure className="flex items-center gap-5 self-start lg:col-span-4 lg:flex-col lg:items-start">
          <Image
            src="/images/founder/mahendran.webp"
            alt="Mahendran M.A"
            width={480}
            height={480}
            sizes="(min-width: 1024px) 30vw, 8rem"
            className="aspect-square w-32 rounded-lg object-cover object-top lg:w-full"
          />
          <figcaption>
            <span className="block font-display text-xl">Mahendran M.A</span>
            <span className="text-ink/75">
              <T k="aboutFounder" />
            </span>
          </figcaption>
        </figure>
      </section>

      <TrustSection />
      <CtaBanner />
    </>
  );
}
