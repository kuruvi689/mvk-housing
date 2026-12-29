"use client";

import { useEffect } from "react";

/**
 * Logs every WhatsApp button press (page, button, pre-filled message) to the
 * enquiries Google Sheet, so the client can see which projects and pages bring
 * chats. Uses sendBeacon so it never delays opening WhatsApp.
 */
export default function WhatsAppTracker() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      const link = target?.closest?.("a[href^='https://wa.me/']") as HTMLAnchorElement | null;
      if (!link) return;
      let message = "";
      try {
        message = new URL(link.href).searchParams.get("text") ?? "";
      } catch {
        // ignore malformed link
      }
      const payload = JSON.stringify({
        page: window.location.pathname,
        button: (link.dataset.waLabel || link.getAttribute("aria-label") || link.textContent || "")
          .trim()
          .slice(0, 80),
        message: message.slice(0, 300),
        lang: document.documentElement.lang || "en",
      });
      try {
        const blob = new Blob([payload], { type: "application/json" });
        if (!navigator.sendBeacon?.("/api/track", blob)) {
          void fetch("/api/track", { method: "POST", body: payload, keepalive: true, headers: { "Content-Type": "application/json" } });
        }
      } catch {
        // tracking must never block the visitor
      }
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
