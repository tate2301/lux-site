"use client";

import { useState } from "react";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import Link from "next/link";
import { PhoneMockup } from "./PhoneMockup";
import styles from "./LandingPage.module.css";

const moments = [
  {
    title: "Your bottle. Your way.",
    description:
      "Pick your bottle size and choose chilled or room temperature for your order.",
    src: "/app-screens/shop-03-temperature.png",
    alt: "Lux Liquor bottle size and temperature selection",
  },
  {
    title: "Choose how you pay.",
    description:
      "Choose EcoCash or cash at checkout. Pay with EcoCash using the prompt on your phone, or choose cash at the gate.",
    src: "/app-screens/shop-04-checkout.png",
    alt: "Lux Liquor checkout with payment and delivery choices",
  },
  {
    title: "Follow the journey home.",
    description:
      "Follow your delivery partner on the map and call or message through your order.",
    src: "/app-screens/shop-05-tracking.png",
    alt: "Lux Liquor delivery map with partner contact options",
  },
];

export function LandingWalkthrough() {
  const [active, setActive] = useState(0);
  return (
    <section className={styles.experience} aria-labelledby="experience-title">
      <div className={`${styles.container} ${styles.experienceGrid}`}>
        <div className={styles.phoneStage}>
          <span className={styles.phoneOrbit} aria-hidden="true" />
          <span className={styles.phoneSticker} aria-hidden="true">
            Made for
            <br />
            your kind
            <br />
            of evening. ↗︎
          </span>
          <div className={styles.phone}>
            <PhoneMockup
              screens={moments.map((item) => ({
                src: item.src,
                alt: item.alt,
              }))}
              activeIndex={active}
              reflection={false}
            />
          </div>
          <span className={styles.screenLabel}>
            A LOOK INSIDE THE LUX LIQUOR APP
          </span>
        </div>
        <div className={styles.experienceCopy}>
          <h2 id="experience-title">
            A little less admin.
            <br />A little more evening.
          </h2>
          <p>
            Choose your drinks, sort the details, and get back to your people.
          </p>
          <div className={styles.accordion}>
            {moments.map((item, i) => (
              <div
                className={styles.accordionItem}
                key={item.title}
                data-active={active === i}
              >
                <h3>
                  <button
                    type="button"
                    id={`moment-button-${i}`}
                    aria-expanded={active === i}
                    aria-controls={`moment-panel-${i}`}
                    onClick={() => setActive(i)}
                  >
                    <span className={styles.index}>0{i + 1}</span>
                    {item.title}
                    {active === i ? (
                      <Minus size={18} aria-hidden="true" />
                    ) : (
                      <Plus size={18} aria-hidden="true" />
                    )}
                  </button>
                </h3>
                <div
                  id={`moment-panel-${i}`}
                  role="region"
                  aria-labelledby={`moment-button-${i}`}
                  hidden={active !== i}
                >
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
          <Link href="/download" className={styles.textLink}>
            Take Lux Liquor with you{" "}
            <ArrowUpRight size={19} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
