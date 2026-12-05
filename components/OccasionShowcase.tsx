"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Asterisk } from "lucide-react";
import styles from "./OccasionShowcase.module.css";

const occasions = [
  {
    name: "Around the braai",
    title: "Keep a seat by the fire.",
    text: "The coals are ready and your people are arriving. Pick beer, ciders, and mixers for the cooler box.",
    link: "/shop?aisle=beer",
    action: "Explore the beer shelf",
    art: "/landing/beer-six-pack.webp",
    setting: "yard",
  },
  {
    name: "Around the table",
    title: "Make room for another story.",
    text: "Set the table and choose a bottle to share over dinner. Browse red, white, and rosé wines.",
    link: "/shop?aisle=wine",
    action: "Explore the wine shelf",
    art: "/landing/wine-bottle.webp",
    setting: "table",
  },
  {
    name: "An evening in",
    title: "Your place is the plan.",
    text: "Settle into your own corner of the world. Find your usual whisky or choose something for the shelf.",
    link: "/shop?aisle=whisky",
    action: "Explore the whisky shelf",
    art: "/landing/whisky-glass.webp",
    setting: "home",
  },
];

/** Original line artwork; a scene, not a map or an app feature. */
function GatheringScene({ setting }: { setting: string }) {
  return (
    <svg
      viewBox="0 0 720 460"
      fill="none"
      className={styles.scene}
      aria-hidden="true"
    >
      <path d="M0 410H720M12 430H708" stroke="currentColor" strokeWidth="2" />
      <path d="M20 30Q360 150 700 30" stroke="currentColor" strokeWidth="3" />
      {[80, 180, 285, 390, 495, 610].map((x, i) => (
        <g key={x}>
          <path
            d={`M${x} ${55 + (i > 2 ? (5 - i) * 7 : i * 9)}v16`}
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle
            cx={x}
            cy={80 + (i > 2 ? (5 - i) * 7 : i * 9)}
            r="8"
            fill="currentColor"
          />
        </g>
      ))}
      <path
        d="M35 410V296H150V410M44 296L30 270H155L141 296M84 270V141M85 229C13 242 12 164 79 178C29 110 116 85 124 150C181 109 215 185 141 198C197 239 141 279 89 242"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M562 410V180H691V410M578 195H675V260H578ZM578 276H675V342H578Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      {setting === "yard" ? (
        <g
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M198 280H380C380 344 198 344 198 280ZM229 325L210 410M348 325L365 410M218 372H356M225 268H352M229 246C208 221 250 217 230 191M281 246C260 221 302 217 282 191M334 246C312 221 355 217 334 191" />
          <path d="M420 410V288H504V410M420 352H504M428 288V267H496V288M439 267V237H486V267" />
        </g>
      ) : setting === "table" ? (
        <g
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M198 302H521L501 328H217ZM230 328L218 410M488 328L504 410M255 328V396M463 328V396M301 300V274M283 252C283 283 320 283 320 252ZM401 300V274M383 252C383 283 420 283 420 252Z" />
          <ellipse cx="353" cy="299" rx="28" ry="6" />
          <path d="M359 286V229M341 253L359 269L379 247M352 239L340 223M359 249L377 227" />
        </g>
      ) : (
        <g
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M201 410V326Q198 310 219 310H250V269Q250 250 275 250H397Q421 250 421 269V310H451Q472 310 472 326V410M222 410V377H450V410M250 310V353H421V310M222 353H450M500 410V198M463 198H538L520 151H481ZM190 410V390M190 390H174V355H206V390" />
          <path d="M287 309L290 271L333 277L328 311M353 310L357 273L399 278L396 310" />
        </g>
      )}
    </svg>
  );
}

export function OccasionShowcase() {
  const [active, setActive] = useState(0);
  const occasion = occasions[active];
  return (
    <section className={styles.section} aria-labelledby="occasion-heading">
      <div className={styles.container}>
        <div className={styles.heading}>
          <h2 id="occasion-heading">Where good evenings happen.</h2>
          <p>
            The drinks are one part.{" "}
            <br />
            The people make the evening.
          </p>
        </div>
        <div
          className={styles.selector}
          role="group"
          aria-label="Choose an occasion"
        >
          {occasions.map((item, i) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={i === active}
              aria-controls="occasion-story"
              onClick={() => setActive(i)}
            >
              <span>0{i + 1}</span>
              {item.name}
              <ArrowUpRight size={19} aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className={styles.story} id="occasion-story">
          <div className={styles.art} data-setting={occasion.setting}>
            <GatheringScene setting={occasion.setting} />
            <div className={styles.product} key={occasion.art}>
              <Image
                src={occasion.art}
                alt=""
                fill
                sizes="(max-width: 700px) 230px, 340px"
              />
            </div>
            <div className={styles.stamp} aria-hidden="true">
              <Asterisk size={22} />
              <span>
                YOUR PEOPLE.
                <br />
                YOUR PLACE.
              </span>
            </div>
          </div>
          <div className={styles.copy} aria-live="polite" aria-atomic="true">
            <span className={styles.number} aria-hidden="true">
              0{active + 1} / 03
            </span>
            <h3>{occasion.title}</h3>
            <p>{occasion.text}</p>
            <Link href={occasion.link}>
              {occasion.action}
              <ArrowUpRight size={20} aria-hidden="true" />
            </Link>
            <small>18+ only. Enjoy responsibly.</small>
          </div>
        </div>
      </div>
    </section>
  );
}
