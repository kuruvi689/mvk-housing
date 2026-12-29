"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { whatsappHref } from "@/lib/whatsapp";
import { useLanguage } from "@/i18n/LanguageProvider";
import { generalMessage, WhatsAppIcon } from "./WhatsAppButton";

/** Phones and tablets: the desktop header always shows the WhatsApp link. Steps aside while a gold button is on screen. */
export default function WhatsAppFloat() {
  const { t } = useLanguage();
  const path = usePathname();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target)));
      setShown(onScreen.size === 0);
    });
    document.querySelectorAll(".main-action").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [path]);

  // On these two pages the form is the way to WhatsApp, and the button would cover its fields.
  if (path === "/buy" || path === "/sell") return null;

  return (
    <aside aria-label="WhatsApp">
    <a
      href={whatsappHref(generalMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("whatsappUs")}
      data-wa-label="floating-button"
      data-testid="whatsapp-float"
      className={`fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 transition-opacity duration-200 lg:hidden ${
        shown ? "" : "invisible opacity-0"
      }`}
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
    </aside>
  );
}
