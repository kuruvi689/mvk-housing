"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MobileNav } from "@astryxdesign/core/MobileNav";
import { useLanguage } from "@/i18n/LanguageProvider";
import LanguageToggle from "./LanguageToggle";
import Logo from "./Logo";
import WhatsAppButton from "./WhatsAppButton";

export const links = [
  { href: "/buy", label: "navBuy" },
  { href: "/sell", label: "navSell" },
  { href: "/#services", label: "navServices" },
  { href: "/projects", label: "navProjects" },
  { href: "/about", label: "navAbout" },
  { href: "/contact", label: "navContact" },
];

export default function Header() {
  const { t } = useLanguage();
  const path = usePathname();
  const [open, setOpen] = useState(false);

  const nav = (className: string) =>
    links.map((link) => (
      <Link
        key={link.href}
        href={link.href}
        onClick={() => setOpen(false)}
        aria-current={path === link.href ? "page" : undefined}
        className={`decoration-gold decoration-1 underline-offset-8 transition-colors hover:text-white aria-[current=page]:underline ${className}`}
      >
        {t(link.label)}
      </Link>
    ));

  return (
    <header className="night sticky top-0 z-50 border-b border-cream/10">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-10">
        <Link href="/" className="flex min-h-11 shrink-0 items-center">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex xl:gap-8">{nav("py-3 text-[0.9375rem] text-cream/85")}</nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageToggle />
          <WhatsAppButton quiet track="header" className="!min-h-11 text-sm" />
        </div>

        <button
          type="button"
          aria-label={t("menu")}
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="-mr-3 min-h-11 p-3 lg:hidden"
        >
          <span className="mb-2 block h-px w-6 bg-current" />
          <span className="block h-px w-6 bg-current" />
        </button>
      </div>

      <MobileNav isOpen={open} onOpenChange={setOpen} side="end" label={t("menu")} header={<span className="py-3 pl-1"><Logo /></span>}>
        <nav className="flex flex-col px-3 pt-4">{nav("border-b border-cream/10 py-4 font-display text-2xl")}</nav>
        <div className="flex flex-col items-start gap-4 px-3 py-8">
          <LanguageToggle />
          <WhatsAppButton quiet track="header-mobile" />
        </div>
      </MobileNav>
    </header>
  );
}
