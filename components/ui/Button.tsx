import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "default" | "sm" | "lg";

type Props = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  href?: string;
  onClick?: () => void;
  className?: string;
  "aria-label"?: string;
};

const base =
  "inline-block rounded-pill font-bold uppercase tracking-wider transition-colors duration-300";

const sizes: Record<Size, string> = {
  sm: "px-6 py-3 text-sm",
  default: "px-8 py-4",
  lg: "px-10 py-5 text-lg",
};

const variants: Record<Variant, string> = {
  primary:
    "btn-fill btn-primary border border-accent-text text-accent-text hover:text-aubergine-800",
  secondary: "btn-fill btn-secondary border border-gold-700 text-fg hover:text-aubergine-800",
  ghost: "btn-ghost text-accent-text underline-offset-8 hover:underline",
};

export default function Button({
  children,
  variant = "primary",
  size = "default",
  href,
  onClick,
  className = "",
  "aria-label": ariaLabel,
}: Props) {
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if (href) {
    if (/^https?:\/\//.test(href)) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          aria-label={ariaLabel}
        >
          {children}
        </a>
      );
    }
    // Protocol links (mailto:, tel:) must be a plain anchor — never routed
    // through next/link, and never target="_blank".
    if (/^(mailto:|tel:)/.test(href)) {
      return (
        <a href={href} className={classes} aria-label={ariaLabel}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes} aria-label={ariaLabel}>
      {children}
    </button>
  );
}
