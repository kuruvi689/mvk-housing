import Image from "next/image";

/**
 * The logo on the client's digital card, redrawn sharp and in the right order: the card says
 * "VMK" by mistake (owner, 2026-12-30). `stacked` is the card's own layout.
 */
export default function Logo({ stacked = false }: { stacked?: boolean }) {
  return stacked ? (
    <Image src="/images/brand/logo.svg" alt="MVK Housing" width={642} height={564} className="h-32 w-auto" />
  ) : (
    <Image priority src="/images/brand/logo-wide.svg" alt="MVK Housing" width={1700} height={470} className="h-11 w-auto" />
  );
}
