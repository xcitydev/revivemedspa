import Link from "next/link";
import { Star } from "lucide-react";
import { Reveal } from "@/components/motion";

/* ---------- Buttons ---------- */

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-all duration-200 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

const buttonVariants = {
  gold: "bg-gold text-white hover:bg-[#9a7a49] shadow-[0_4px_16px_-4px_rgba(176,141,87,0.5)]",
  ink: "bg-ink text-cream hover:bg-ink-soft",
  outline: "border border-ink/20 text-ink hover:border-gold hover:text-gold bg-transparent",
  ghost: "text-ink hover:text-gold",
  light: "bg-cream text-ink hover:bg-white",
} as const;

const buttonSizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
} as const;

type ButtonLinkProps = {
  href: string;
  variant?: keyof typeof buttonVariants;
  size?: keyof typeof buttonSizes;
  className?: string;
  children: React.ReactNode;
  external?: boolean;
};

export function ButtonLink({
  href,
  variant = "gold",
  size = "md",
  className = "",
  external,
  children,
}: ButtonLinkProps) {
  const cls = `${buttonBase} ${buttonVariants[variant]} ${buttonSizes[size]} ${className}`;
  if (external || href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/* ---------- Section heading ---------- */

type SectionHeadingProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  dark = false,
}: SectionHeadingProps) {
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <Reveal className={`max-w-2xl ${alignCls}`}>
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold">
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-4xl font-medium leading-[1.1] sm:text-5xl ${
          dark ? "text-cream" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-relaxed ${dark ? "text-cream/70" : "text-muted"}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}

/* ---------- Stars ---------- */

export function Stars({ rating, className = "" }: { rating: number; className?: string }) {
  return (
    <div className={`flex items-center gap-0.5 ${className}`} aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={14}
          className={i < Math.round(rating) ? "fill-gold text-gold" : "fill-none text-gold/40"}
        />
      ))}
    </div>
  );
}
