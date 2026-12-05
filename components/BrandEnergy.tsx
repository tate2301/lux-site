import Image from "next/image";
import { Asterisk, ArrowUpRight } from "lucide-react";
import Link from "next/link";

/** Decorative, static brand rhythm: never a moving ticker or a service promise. */
export function EnergyRibbon({ partner = false }: { partner?: boolean }) {
  return (
    <div className="energy-ribbon" aria-hidden="true">
      <div>
        {(partner
          ? [
              "Your bike. Your next move.",
              "Deliver with Lux.",
              "Harare & Beyond",
            ]
          : ["Good company.", "Drinks sorted.", "See you at the gate."]
        ).map((text) => (
          <span key={text}>
            <Asterisk size={28} strokeWidth={2} />
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}

export function EnergyArt({ kind }: { kind: "shop" | "delivery" }) {
  return (
    <div className={`energy-art energy-art--${kind}`} aria-hidden="true">
      <span className="energy-art-orbit" />
      <Asterisk className="energy-art-star" />
      <Image
        src={
          kind === "shop"
            ? "/ill/ill-cat-beer.svg"
            : "/ill/ill-partner-deliver.svg"
        }
        alt=""
        fill
        sizes="(max-width: 640px) 130px, 260px"
      />
      <span className="energy-art-note">
        {kind === "shop" ? "Pick your favourites." : "See you at the gate."}
      </span>
    </div>
  );
}

export function FooterSignature() {
  return (
    <div className="footer-signature">
      <div>
        <span className="footer-signature-word">That&apos;s Lux.</span>
        <Asterisk aria-hidden="true" />
      </div>
      <p>Harare &amp; Beyond. Starting in Ruwa.</p>
      <Link href="/#discover">
        Explore Lux Liquor <ArrowUpRight size={22} aria-hidden="true" />
      </Link>
    </div>
  );
}
