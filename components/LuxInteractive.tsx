"use client";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Illustration, Panel, PillButton, Sticker } from "./LuxPrimitives";
import { PhoneMockup } from "./PhoneMockup";
import { StoreBadge } from "./StoreBadges";

const shelves = [
  {
    id: "beer",
    title: "Beer & ciders",
    copy: "A few favourites for the cooler box.",
    tone: "gold",
    art: "cat-beer",
  },
  {
    id: "wine",
    title: "Wine",
    copy: "A bottle for the dinner table.",
    tone: "rose",
    art: "cat-wine",
  },
  {
    id: "whisky",
    title: "Spirits",
    copy: "Whisky, gin and something for your shelf.",
    tone: "lilac",
    art: "cat-spirits",
  },
  {
    id: "mixers",
    title: "Mixers",
    copy: "The other half of your usual.",
    tone: "mint",
    art: "cat-mixers",
  },
  {
    id: "party",
    title: "Ice & party",
    copy: "Get the cooler ready for your guests.",
    tone: "ice",
    art: "cat-ice",
  },
  {
    id: "snacks",
    title: "Snacks",
    copy: "A little something for the table.",
    tone: "peach",
    art: "cat-snacks",
  },
];
export function CategoryRail() {
  const rail = useRef<HTMLDivElement>(null);
  const move = (direction: number) => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    rail.current?.scrollBy({
      left: direction * (rail.current.clientWidth * 0.8),
      behavior: reduced ? "instant" : "smooth",
    });
  };
  return (
    <>
      <div className="lux-rail-controls">
        <span>Find your shelf</span>
        <div>
          <button
            type="button"
            aria-label="Previous shelves"
            onClick={() => move(-1)}
          >
            <ArrowLeft />
          </button>
          <button
            type="button"
            aria-label="Next shelves"
            onClick={() => move(1)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
      <div
        className="lux-rail"
        ref={rail}
        aria-label="Drink categories"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            move(e.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        {shelves.map((item, i) => (
          <Link
            className="lux-shelf"
            href={`/shop?aisle=${item.id}`}
            data-tone={item.tone}
            key={item.id}
          >
            <span className="lux-shelf-number">
              0{i + 1}
              <ArrowRight size={22} aria-hidden="true" />
            </span>
            <h3>{item.title}</h3>
            <p>{item.copy}</p>
            <Illustration name={item.art} />
            <span className="lux-shelf-label">Explore the shelf ↗︎</span>
          </Link>
        ))}
      </div>
    </>
  );
}
const faqs = [
  [
    "Where are you delivering?",
    "Starting in Ruwa, with more areas across Harare & Beyond going live next. Use the delivery checker for your address and fee.",
    "/delivery-fee",
    "Check delivery fee",
  ],
  [
    "How can I pay?",
    "Pay with EcoCash, Swipe (Visa & Mastercard), or cash at the gate. EcoCash uses a prompt on your phone. Follow the payment choices available in your order.",
  ],
  [
    "What happens at the gate?",
    "Have your valid photo ID and 4-digit delivery code ready. You must be 18 or older to order and receive alcohol.",
  ],
  [
    "Can I order on iPhone?",
    "Yes. Join the Lux Liquor iPhone beta through Apple TestFlight. Android customers can get the app on Google Play.",
    "/download",
    "Get the app guide",
  ],
];
export function SplitFAQ() {
  const [active, setActive] = useState(0);
  const item = faqs[active];
  return (
    <Panel className="lux-faq">
      <div className="lux-faq-questions">
        <span className="lux-caption">A FEW DETAILS, SORTED</span>
        <h2>
          Good questions.
          <br />
          Clear answers.
        </h2>
        <div role="group" aria-label="Choose a question">
          {faqs.map((f, i) => (
            <button
              key={f[0]}
              type="button"
              aria-pressed={active === i}
              aria-controls="lux-faq-answer"
              onClick={() => setActive(i)}
            >
              <span>0{i + 1}</span>
              {f[0]}
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
      <div
        id="lux-faq-answer"
        className="lux-faq-answer"
        aria-live="polite"
        aria-atomic="true"
      >
        <span className="lux-answer-number">0{active + 1}</span>
        <h3>{item[0]}</h3>
        <p>{item[1]}</p>
        {item[2] && (
          <PillButton href={item[2]} variant="secondary">
            {item[3]}
          </PillButton>
        )}
        <span className="lux-faq-footnote">
          18+ only. Photo ID checked at the gate.
        </span>
      </div>
    </Panel>
  );
}
const screens = [
  {
    src: "/app-screens/shop-03-temperature.png",
    alt: "Bottle size and temperature selection",
    title: "Your bottle. Your way.",
    copy: "Pick your bottle size and choose chilled or room temperature for your order.",
  },
  {
    src: "/app-screens/shop-04-checkout.png",
    alt: "Lux Liquor checkout",
    title: "Choose how you pay.",
    copy: "Choose EcoCash or cash at checkout. EcoCash uses a prompt on your phone.",
  },
  {
    src: "/app-screens/shop-05-tracking.png",
    alt: "Lux Liquor delivery tracking",
    title: "Follow the journey home.",
    copy: "Follow your delivery partner on the map and call or message through your order.",
  },
];
export function AppShowcase() {
  const [active, setActive] = useState(0);
  return (
    <div className="lux-app-showcase">
      <div className="lux-app-art">
        <span className="lux-light-pool" />
        <div className="lux-app-phone">
          <PhoneMockup
            screens={screens.map((s) => ({ src: s.src, alt: s.alt }))}
            activeIndex={active}
            reflection={false}
          />
        </div>
        <Sticker>Google Play + TestFlight</Sticker>
      </div>
      <div className="lux-app-copy">
        <h2>
          Your evening.
          <br />
          In good hands.
        </h2>
        <p>Get Lux Liquor on Android, or join our iPhone beta.</p>
        <div
          className="lux-screen-controls"
          role="group"
          aria-label="Choose an app screen"
        >
          {screens.map((s, i) => (
            <button
              key={s.src}
              aria-pressed={active === i}
              aria-controls="lux-screen-story"
              onClick={() => setActive(i)}
            >
              0{i + 1}
              <span className="sr-only"> {s.title}</span>
            </button>
          ))}
        </div>
        <div
          id="lux-screen-story"
          className="lux-screen-story"
          aria-live="polite"
        >
          <h3>{screens[active].title}</h3>
          <p>{screens[active].copy}</p>
        </div>
        <div className="lux-store-row">
          <StoreBadge type="google-play" />
          <StoreBadge type="testflight" />
        </div>
        <Link className="lux-text-link" href="/download">
          See the installation guide ↗︎
        </Link>
      </div>
    </div>
  );
}
