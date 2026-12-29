/** The brass plate on a Chennai gate: how every MVK home is labelled. */
export default function Nameplate({ name, place, className = "" }: { name: string; place: string; className?: string }) {
  return (
    <span className={`inline-block rounded-md border border-gold-antique/60 bg-obsidian px-3 py-2 text-cream ${className}`}>
      <span className="block font-display text-lg font-medium leading-tight">{name}</span>
      <span className="block text-xs text-cream/75">{place}</span>
    </span>
  );
}
