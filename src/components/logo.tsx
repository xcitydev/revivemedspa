import Link from "next/link";

/**
 * Text recreation of the Revive wordmark — bracketed REVIVE with the
 * "Primary Care and Med Spa" caption, as on their signage.
 */
export function Logo({ dark = false, compact = false }: { dark?: boolean; compact?: boolean }) {
  const ink = dark ? "text-cream" : "text-ink";
  const border = dark ? "border-cream" : "border-ink";
  return (
    <Link href="/" aria-label="Revive Primary Care and Med Spa — home" className="group inline-block">
      <span
        className={`block border-y-2 px-2 py-1 ${border} transition-colors duration-200 group-hover:border-gold`}
      >
        <span
          className={`font-sans text-xl font-semibold uppercase tracking-[0.35em] ${ink} transition-colors duration-200 group-hover:text-gold sm:text-2xl`}
        >
          Rev<span className="text-gold">i</span>ve
        </span>
      </span>
      {!compact && (
        <span
          className={`mt-1 block text-center text-[0.5rem] font-medium uppercase tracking-[0.28em] ${
            dark ? "text-cream/60" : "text-muted"
          }`}
        >
          Primary Care and Med Spa
        </span>
      )}
    </Link>
  );
}
