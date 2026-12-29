/**
 * Redraw of the house mark on the client's business card, with "VMK" corrected
 * to "MVK" on the client's instruction.
 */
export default function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="9 9 22 19" className="h-7 w-auto" aria-hidden="true">
        <path d="M20 10 30 18.500H27L20 12.800 13 18.500H10Z" className="fill-gold" />
        <path d="M20 12.800 27 18.500V27H13V18.500Z" className="fill-none stroke-gold" strokeWidth="1.4" />
        {[16.5, 19.5, 22.5].map((x) => (
          <rect key={x} x={x} y={21} width={1.4} height={4} className="fill-gold" />
        ))}
      </svg>
      <span className="whitespace-nowrap font-display text-xl leading-none">MVK Housing</span>
    </span>
  );
}
