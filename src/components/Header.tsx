"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { whatsappHref } from "@/lib/whatsapp";
import LanguageToggle from "./LanguageToggle";
import Logo from "./Logo";
import { generalMessage, WhatsAppIcon } from "./WhatsAppButton";

export default function Header() {
  const { t } = useLanguage();
  const path = usePathname();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/buy", label: t("navProjects") },
    { href: "/sell", label: t("navSeller") },
    { href: "/about", label: t("navAbout") },
    { href: "/contact", label: t("navContact") },
  ];

  const nav = links.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      onClick={() => setOpen(false)}
      aria-current={path === link.href ? "page" : undefined}
      className="py-3 text-ink/75 underline-offset-8 transition-colors hover:text-ink aria-[current=page]:text-ink aria-[current=page]:underline lg:py-2 lg:text-sm"
    >
      {link.label}
    </Link>
  ));

  // Outlined on purpose: the gold button belongs to the page itself.
  const whatsapp = (label: string, className: string) => (
    <a
      href={whatsappHref(generalMessage)}
      target="_blank"
      rel="noopener noreferrer"
      data-wa-label={label}
      className={`btn btn-secondary ${className}`}
    >
      <WhatsAppIcon className="h-4 w-4" />
      {t("getInTouch")}
    </a>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-cream text-ink">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <Link href="/" className="flex min-h-11 shrink-0 items-center">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-8">{nav}</nav>

        <div className="hidden items-center gap-4 lg:flex">
          <LanguageToggle />
          {whatsapp("header", "min-h-10 px-4 py-1.5 text-sm")}
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 min-h-11 p-3 text-ink lg:hidden"
        >
          <span className="mb-1.5 block h-0.5 w-6 bg-current" />
          <span className="mb-1.5 block h-0.5 w-6 bg-current" />
          <span className="block h-0.5 w-6 bg-current" />
        </button>
      </div>

      {open && (
        <div className="flex flex-col border-t border-ink/10 bg-cream px-5 pb-5 pt-2 lg:hidden">
          {nav}
          <div className="mt-3 flex items-center justify-between gap-4 border-t border-ink/10 pt-4">
            <LanguageToggle />
            {whatsapp("header-mobile", "text-sm")}
          </div>
        </div>
      )}
    </header>
  );
}
