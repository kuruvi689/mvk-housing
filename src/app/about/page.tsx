import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Stats from "@/components/Stats";
import WhatsAppButton from "@/components/WhatsAppButton";
import { brandCopy } from "@/data/config";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Mahendran M.A, founder of MVK Housing, a Chennai builder delivering homes across Chennai, Kanchipuram, Chengalpattu and Thiruvallur.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About Us | MVK Housing", url: "/about" },
};

export default function AboutPage() {
  return (
    <div className="pb-20 md:pb-28">
      <PageHeader
        crumbs={[{ name: "About", path: "/about" }]}
        title="Meet Mahendran, the builder behind MVK Housing"
        lead="Buyers and sellers deal with the founder directly, from the first message."
      />

      <div className="mx-auto mt-12 grid max-w-6xl gap-10 px-5 md:mt-16 md:grid-cols-2 md:gap-16 md:px-8">
        <div className="relative aspect-square overflow-hidden rounded-2xl">
          <Image
            src="/images/founder/mahendran.webp"
            alt="Mahendran M.A, founder of MVK Housing"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover object-top"
            priority
          />
        </div>

        <div className="flex flex-col items-start justify-center">
          <h2 className="font-display text-3xl font-medium">Mahendran M.A</h2>
          <p className="mt-1 text-ink/75">Founder, MVK Housing. BNI member</p>
          <blockquote className="mb-10 mt-6 text-lg text-ink/80 md:text-xl">&ldquo;{brandCopy.quote}&rdquo;</blockquote>
          <Stats />
          <div className="mt-10 flex w-full flex-col gap-x-6 gap-y-2 sm:flex-row sm:items-center">
            <WhatsAppButton label="WhatsApp Mahendran" track="about" />
            <Link href="/buy" className="link py-3 text-center">
              See our homes
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-20 max-w-6xl px-5 md:mt-28 md:px-8">
        <h2 className="font-display text-3xl font-medium">What MVK Housing does</h2>
        <ul className="mt-6 grid gap-x-16 md:grid-cols-2">
          {brandCopy.focus.map((f) => (
            <li key={f} className="border-t border-ink/10 py-5 font-display text-xl">
              {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
