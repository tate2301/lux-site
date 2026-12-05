import type { Metadata } from "next";
import {
  Surface,
  Panel,
  SectionHead,
  PillButton,
  Sticker,
  Illustration,
  type Tone,
} from "@/components/LuxPrimitives";
export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
};
const tones: Tone[] = [
  "paper",
  "butter",
  "green",
  "ink",
  "gold",
  "rose",
  "ice",
  "mint",
  "lilac",
  "peach",
];
const art = [
  "hero-gate",
  "cat-beer",
  "cat-wine",
  "cat-spirits",
  "cat-mixers",
  "cat-ice",
  "cat-snacks",
  "step-phone",
  "step-route",
  "step-gate",
  "partner-shop",
  "partner-earnings",
  "app-picnic",
  "coverage",
  "clouds",
  "clink",
  "edge-closed",
];
export default function Styleguide() {
  return (
    <div className="lux-styleguide">
      <Surface tone="paper">
        <div className="lux-container">
          <p className="lux-caption">LUX LIQUOR DESIGN SYSTEM</p>
          <h1>
            Good company.
            <br />
            By design.
          </h1>
          <p>
            Light-first, adult, locally grounded. Original flat illustration,
            strong keylines and purposeful contrast. Interfaces stay sober;
            artwork brings the energy.
          </p>
        </div>
      </Surface>
      <Surface tone="butter">
        <div className="lux-container">
          <SectionHead>Colour with a job to do.</SectionHead>
          <div className="lux-swatch-grid">
            {tones.map((t) => (
              <div className="lux-swatch" data-tone={t} key={t}>
                <strong>{t}</strong>
                <span>Ink on light. Paper on dark.</span>
              </div>
            ))}
          </div>
        </div>
      </Surface>
      <Surface tone="paper">
        <div className="lux-container">
          <SectionHead>Built once. Used everywhere.</SectionHead>
          <Panel>
            <div className="p-8">
              <h3 className="text-3xl font-bold">The keylined panel.</h3>
              <p>Three-pixel ink border, 24-pixel radius. No blurred shadow.</p>
              <div className="lux-primitive-row">
                <PillButton href="/shop">Primary action</PillButton>
                <PillButton href="/delivery-fee" variant="secondary">
                  Secondary action
                </PillButton>
                <Sticker>One considered detail.</Sticker>
              </div>
            </div>
          </Panel>
        </div>
      </Surface>
      <Surface tone="green">
        <div className="lux-container">
          <h2>Energy has a rhythm.</h2>
          <p>
            0: forms and policy content. 1: warm support and app storytelling.
            2: expressive category and ordering sections. 3: the hero. Energy is
            declared on section wrappers; no adjacent high-energy sections. No
            autoplay, simulated activity, invented claims or endless animation.
          </p>
        </div>
      </Surface>
      <Surface tone="paper">
        <div className="lux-container">
          <SectionHead>Our own illustrated world.</SectionHead>
          <div className="lux-art-grid">
            {art.map((name) => (
              <figure key={name}>
                <Illustration name={name} />
                <figcaption>{name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Surface>
    </div>
  );
}
