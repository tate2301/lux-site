import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Asterisk } from "lucide-react";
import type { ReactNode } from "react";

export type Tone =
  | "paper"
  | "butter"
  | "green"
  | "ink"
  | "rose"
  | "ice"
  | "mint"
  | "lilac"
  | "gold"
  | "peach";
export function Surface({
  tone = "paper",
  energy = 0,
  id,
  children,
  className = "",
}: {
  tone?: Tone;
  energy?: 0 | 1 | 2 | 3;
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      data-tone={tone}
      data-energy={energy}
      className={`lux-surface ${className}`}
    >
      {children}
    </section>
  );
}
export function Panel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`lux-panel ${className}`}>{children}</div>;
}
export function SectionHead({
  children,
  support,
}: {
  children: ReactNode;
  support?: string;
}) {
  return (
    <div className="lux-section-head">
      <h2>{children}</h2>
      {support && <p>{support}</p>}
    </div>
  );
}
export function PillButton({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
}) {
  return (
    <Link href={href} className={`lux-button lux-button--${variant}`}>
      {children}
      <ArrowUpRight size={20} aria-hidden="true" />
    </Link>
  );
}
export function Sticker({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={`lux-sticker ${className}`}>
      <Asterisk size={18} aria-hidden="true" />
      {children}
    </span>
  );
}
export function Illustration({
  name,
  priority = false,
  className = "",
}: {
  name: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Image
      className={`lux-illustration ${className}`}
      src={`/ill/ill-${name}.svg`}
      alt=""
      width={800}
      height={600}
      sizes="(max-width: 700px) 100vw, 600px"
      priority={priority}
    />
  );
}
export function BrandRibbon() {
  return (
    <div
      className="lux-brand-ribbon"
      aria-label="Lux Liquor: starting in Ruwa, for adults 18 and older"
    >
      <span>Good company.</span>
      <Asterisk aria-hidden="true" />
      <span>Starting in Ruwa.</span>
      <Asterisk aria-hidden="true" />
      <span>18+ • Enjoy responsibly.</span>
    </div>
  );
}
