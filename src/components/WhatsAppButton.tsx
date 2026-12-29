"use client";

import { Button } from "@astryxdesign/core/Button";
import { useLanguage } from "@/i18n/LanguageProvider";
import { whatsappHref } from "@/lib/whatsapp";

export function WhatsAppIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={`shrink-0 fill-current ${className}`}>
      <path d="M16.001 3C9.373 3 4 8.373 4 15c0 2.375.694 4.586 1.888 6.447L4 29l7.729-1.855A11.93 11.93 0 0 0 16 27c6.627 0 12-5.373 12-12S22.628 3 16.001 3zm0 21.75a9.7 9.7 0 0 1-4.95-1.354l-.355-.21-3.646.876.89-3.55-.232-.366A9.71 9.71 0 0 1 6.25 15c0-5.376 4.374-9.75 9.751-9.75S25.75 9.624 25.75 15 21.377 24.75 16.001 24.75zm5.36-7.302c-.294-.147-1.74-.858-2.01-.955-.27-.098-.467-.147-.663.147-.196.294-.76.955-.932 1.152-.171.196-.343.22-.637.073-.294-.147-1.24-.457-2.362-1.457-.873-.779-1.463-1.741-1.635-2.035-.171-.294-.018-.453.129-.6.132-.132.294-.343.44-.514.147-.171.196-.294.294-.49.098-.196.049-.367-.024-.514-.073-.147-.663-1.597-.908-2.187-.239-.575-.482-.497-.663-.506l-.564-.01a1.08 1.08 0 0 0-.784.367c-.27.294-1.03 1.006-1.03 2.456s1.055 2.848 1.202 3.045c.147.196 2.077 3.172 5.033 4.448.703.303 1.252.484 1.68.62.706.224 1.348.192 1.856.117.566-.085 1.74-.712 1.985-1.4.245-.688.245-1.278.171-1.4-.073-.122-.27-.196-.564-.343z" />
    </svg>
  );
}

export const generalMessage = "Hi MVK Housing, I'd like to get in touch.";

/** Opens WhatsApp with a message ready to send. Gold unless `quiet`. */
export default function WhatsAppButton({
  label = "whatsappUs",
  track,
  message = generalMessage,
  quiet = false,
  className = "",
}: {
  /** Dictionary key. */
  label?: string;
  track: string;
  message?: string;
  quiet?: boolean;
  className?: string;
}) {
  const { t } = useLanguage();
  return (
    <Button
      variant={quiet ? "secondary" : "primary"}
      label={t(label)}
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      data-wa-label={track}
      icon={<WhatsAppIcon className="h-5 w-5" />}
      className={`${quiet ? "" : "main-action big"} ${className}`}
    />
  );
}
