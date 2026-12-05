import Link from "next/link";
import { ArrowUpRight, MapPin, ShieldCheck } from "lucide-react";
import {
  Surface,
  Panel,
  SectionHead,
  PillButton,
  Sticker,
  Illustration,
  BrandRibbon,
} from "./LuxPrimitives";
import { CategoryRail, SplitFAQ, AppShowcase } from "./LuxInteractive";

const steps = [
  {
    title: "Download & register",
    copy: "Get the app and register with your phone number.",
    art: "step-phone",
  },
  {
    title: "Pick your bottles",
    copy: "Choose your drinks and leave a note for your gate.",
    art: "step-pick",
  },
  {
    title: "Follow your delivery",
    copy: "Track your partner and call or message through your order.",
    art: "step-route",
  },
  {
    title: "Meet at the gate",
    copy: "Have your photo ID and 4-digit delivery code ready.",
    art: "step-gate",
  },
];
export function LandingPage() {
  return (
    <div className="lux-home">
      <a href="#discover" className="lux-skip">
        Skip to drinks
      </a>
      <Surface tone="butter" energy={3} className="lux-hero">
        <div className="lux-container lux-hero-grid">
          <div className="lux-hero-copy">
            <p className="lux-caption">LUX LIQUOR • HARARE &amp; BEYOND</p>
            <h1>
              Who&apos;s
              <br />
              coming <span>over?</span>
            </h1>
            <p className="lux-hero-intro">
              Stay with your people. We&apos;ll bring the drinks chilled to your
              gate.
            </p>
            <Link className="lux-area-action" href="/delivery-fee">
              <MapPin size={24} aria-hidden="true" />
              <span>
                Check delivery to your gate<small>Starting in Ruwa</small>
              </span>
              <span className="lux-area-arrow">
                <ArrowUpRight aria-hidden="true" />
              </span>
            </Link>
            <div className="lux-hero-links">
              <Link href="/shop">Explore the shelf ↗</Link>
              <span>18+ only. Enjoy responsibly.</span>
            </div>
          </div>
          <div className="lux-hero-scene">
            <span className="lux-light-pool" />
            <Illustration name="hero-gate" priority />
            <Sticker className="lux-chilled-sticker">Chilled, please.</Sticker>
            <span className="lux-scene-note">Your people. Your place.</span>
          </div>
        </div>
      </Surface>
      <BrandRibbon />
      <Surface tone="paper" energy={2} id="discover">
        <div className="lux-container">
          <SectionHead support="Beer for the cooler. Wine for the table. Find something for your kind of evening.">
            What&apos;s in the bag?
          </SectionHead>
          <CategoryRail />
        </div>
      </Surface>
      <Surface tone="green" energy={1} id="download">
        <div className="lux-container">
          <AppShowcase />
          <div className="lux-feature-chips">
            {[
              "Chilled drinks",
              "Delivery fee checker",
              "EcoCash, Swipe or cash",
              "4-digit handover code",
              "Reorder your usuals",
              "Delivery tracking",
            ].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </Surface>
      <Surface tone="butter" energy={2} id="how-it-works">
        <div className="lux-container">
          <SectionHead support="From your first order to the knock at your gate.">
            The plan is simple.
          </SectionHead>
          <div className="lux-step-grid">
            {steps.map((step, i) => (
              <Panel className="lux-step" key={step.title}>
                <span className="lux-step-index">0{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
                <Illustration name={step.art} />
              </Panel>
            ))}
          </div>
          <div className="lux-steps-bottom">
            <PillButton href="/download">Get started with Lux</PillButton>
            <span>
              Pay with EcoCash, Swipe (Visa &amp; Mastercard), or cash at the
              gate.
            </span>
          </div>
        </div>
      </Surface>
      <Surface tone="ink" energy={1} id="zones">
        <div className="lux-container lux-coverage">
          <div>
            <p className="lux-caption">GROWING, ONE NEIGHBOURHOOD AT A TIME</p>
            <h2>
              Ruwa today.
              <br />
              More good
              <br />
              <span>evenings next.</span>
            </h2>
            <p>
              Starting in Ruwa, with more areas across Harare &amp; Beyond going
              live next.
            </p>
            <PillButton href="/delivery-fee">
              Check your delivery fee
            </PillButton>
          </div>
          <Panel className="lux-map-panel">
            <div className="lux-map-art">
              <Illustration name="coverage" />
              <Sticker>Starting in Ruwa</Sticker>
            </div>
            <div className="lux-map-legend">
              <div>
                <span className="lux-status-dot" />
                Ruwa <strong>Now delivering</strong>
              </div>
              <div>
                Harare &amp; Beyond <strong>Coming next</strong>
              </div>
              <small>
                Illustrated rollout board, not a coverage boundary. Check your
                address before ordering.
              </small>
            </div>
          </Panel>
        </div>
      </Surface>
      <Surface tone="rose" energy={2} className="lux-social">
        <div className="lux-container lux-social-grid">
          <div>
            <SectionHead>
              Keep a seat
              <br />
              for another story.
            </SectionHead>
            <p>
              The braai, the dinner table, the catch-up that runs a little
              longer. We&apos;re here for time with your people.
            </p>
            <PillButton href="/shop">Find your favourites</PillButton>
          </div>
          <div className="lux-social-art">
            <Illustration name="clink" />
            <Sticker>Here&apos;s to good company.</Sticker>
          </div>
        </div>
      </Surface>
      <Surface tone="paper" energy={0} id="questions">
        <div className="lux-container">
          <SplitFAQ />
        </div>
      </Surface>
      <Surface tone="green" energy={1} className="lux-last-call">
        <div className="lux-container">
          <h2>
            Your place.
            <br />
            Your kind of evening.
          </h2>
          <PillButton href="/download">Get the Lux Liquor app</PillButton>
          <p>Google Play for Android. Apple TestFlight for the iPhone beta.</p>
        </div>
      </Surface>
      <section className="lux-responsibility" data-energy="0">
        <div className="lux-container">
          <ShieldCheck size={30} aria-hidden="true" />
          <div>
            <h2>18+ only. Photo ID checked at the gate.</h2>
            <p>
              Enjoy responsibly. Not for sale to minors. A valid photo ID and
              your 4-digit delivery code are required at handover.
            </p>
          </div>
          <Link href="/terms">Terms of use ↗</Link>
        </div>
      </section>
    </div>
  );
}
