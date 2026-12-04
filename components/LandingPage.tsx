import { EnergyRibbon } from "./BrandEnergy";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  MapPin,
  Clock,
  ShieldCheck,
  Asterisk,
} from "lucide-react";
import { StoreBadge, TESTFLIGHT_URL, GOOGLE_PLAY_URL } from "./StoreBadges";
import { RegulatoryBanner } from "./RegulatoryBanner";
import { LandingWalkthrough } from "./LandingWalkthrough";
import styles from "./LandingPage.module.css";

function ActionLink({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: React.ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`${styles.action} ${secondary ? styles.secondary : ""}`}
    >
      {children}
      <ArrowUpRight size={20} aria-hidden="true" />
    </Link>
  );
}

function DrinkArt({
  src,
  className = "",
  priority = false,
}: {
  src: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={src}
      alt=""
      fill
      sizes="(max-width: 700px) 80vw, 480px"
      priority={priority}
      className={`${styles.object} ${className}`}
    />
  );
}

const categories = [
  {
    name: "Beer & ciders",
    detail: "For the cooler box.",
    src: "/landing/beer-six-pack.webp",
    className: styles.beer,
  },
  {
    name: "Wine & bubbly",
    detail: "A bottle for the table.",
    src: "/landing/wine-bottle.webp",
    className: styles.wine,
  },
  {
    name: "Spirits & mixers",
    detail: "Pour it your way.",
    src: "/landing/whisky-glass.webp",
    className: styles.spirits,
  },
];

function GateScene() {
  return (
    <svg
      className={styles.gateScene}
      viewBox="0 0 600 260"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 241H600M30 241V136H157V241M157 241V109H472V241M472 241V136H572V241"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M169 241V122H459V241M185 128V235M207 128V235M229 128V235M251 128V235M273 128V235M295 128V235M317 128V235M339 128V235M361 128V235M383 128V235M405 128V235M427 128V235M449 128V235M169 168H459M169 212H459"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M75 135V80L137 36L197 80V108M90 134V91H119V134M130 108V91H158V108M193 108V61H374V108M204 61L224 39H358L379 61M249 78H273V102H249ZM297 78H321V102H297Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M507 136V73M507 105C470 107 472 66 507 73C485 44 524 28 529 62C554 44 575 75 547 87C578 104 550 132 522 112M57 241V208M57 219C31 223 27 197 49 197C35 175 64 164 71 188C93 171 110 196 87 207C105 228 77 241 64 224"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M41 54H91M54 42H79M392 28H441M401 17H428"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LandingPage() {
  return (
    <div className={styles.landing}>
      <a href="#discover" className={styles.skip}>
        Skip to drinks
      </a>
      <section className={styles.hero} aria-labelledby="landing-title">
        <div className={`${styles.container} ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className={styles.signature}>LUX LIQUOR • HARARE &amp; BEYOND</p>
            <h1 id="landing-title">
              Good company.
              <br />
              Drinks <span className={styles.underlined}>sorted.</span>
            </h1>
            <p className={styles.intro}>
              Stay with your guests. We&apos;ll bring the beer, wine, spirits,
              and mixers chilled to your gate.
            </p>
            <div className={styles.actions}>
              <ActionLink href="/download">Get the app</ActionLink>
              <ActionLink href="/shop" secondary>
                Explore the shelf
              </ActionLink>
            </div>
            <p className={styles.availability}>
              <span aria-hidden="true" /> Starting in Ruwa. More of Harare next.
            </p>
          </div>
          <div className={styles.heroArt} aria-hidden="true">
            <div className={styles.artCircle} />
            <span className={styles.artSpark}>
              <Asterisk width="1em" height="1em" strokeWidth={1.5} />
            </span>
            <GateScene />
            <div className={styles.heroCooler}>
              <DrinkArt src="/landing/cooler-box.webp" priority />
            </div>
            <div className={styles.heroBeer}>
              <DrinkArt src="/landing/beer-bottle.webp" priority />
            </div>
            <div className={styles.heroGlass}>
              <DrinkArt src="/landing/whisky-glass.webp" priority />
            </div>
            <div className={styles.heroIce}>
              <DrinkArt src="/landing/ice-cube.webp" />
            </div>
            <div className={styles.heroTicket}>
              <span>THE PLAN?</span>
              <strong>
                Stay for
                <br />
                another story.
              </strong>
              <span>WE&apos;LL BRING THE DRINKS ↗︎</span>
            </div>
            <div className={styles.artCaption}>
              <MapPin size={16} /> From the shelf to your gate.
            </div>
          </div>
        </div>
        <div className={styles.heroBottom}>
          <span>Good drinks. Your people. Your place.</span>
          <a href="#discover">
            Find your favourites <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </section>

      <EnergyRibbon />

      <section
        id="discover"
        className={styles.discover}
        aria-labelledby="discover-title"
      >
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div>
              <h2 id="discover-title">What are we having?</h2>
              <p>A few favourites for whatever you&apos;ve got planned.</p>
            </div>
            <Link href="/shop" className={styles.textLink}>
              Browse stock &amp; prices{" "}
              <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
          </div>
          <div className={styles.categoryGrid}>
            {categories.map((category, i) => (
              <Link
                href="/shop"
                className={`${styles.category} ${category.className}`}
                key={category.name}
              >
                <div className={styles.categoryTop}>
                  <span className={styles.index}>0{i + 1}</span>
                  <ArrowUpRight aria-hidden="true" size={22} />
                </div>
                <div className={styles.categoryArt}>
                  <DrinkArt src={category.src} />
                </div>
                <div className={styles.categoryLabel}>
                  <h3>{category.name}</h3>
                  <p>{category.detail}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className={styles.brandRow}>
            <p>
              Familiar names.
              <br />
              <strong>Your usual favourites.</strong>
            </p>
            {["heineken", "johnnie-walker", "hennessy", "absolut"].map(
              (name) => (
                <div className={styles.brandLogo} key={name}>
                  <Image
                    src={`/logos/brands/${name}.svg`}
                    alt={name
                      .split("-")
                      .map((word) => word[0].toUpperCase() + word.slice(1))
                      .join(" ")}
                    fill
                    sizes="120px"
                  />
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      <section className={styles.manifesto} aria-labelledby="manifesto-title">
        <div className={styles.container}>
          <span className={styles.manifestoStar} aria-hidden="true">
            <Asterisk width="1em" height="1em" className="mx-auto" />
          </span>
          <h2 id="manifesto-title">
            The braai&apos;s going.
            <br />
            The stories are flowing.
            <br />
            <span>Keep your seat.</span>
          </h2>
          <p>
            Time with your people is time well spent.
            <br />
            Let us take care of the drinks.
          </p>
        </div>
      </section>

      <LandingWalkthrough />

      <section
        id="how-it-works"
        className={styles.how}
        aria-labelledby="how-title"
      >
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <h2 id="how-title">A good evening starts here.</h2>
            <p>From your first order to the knock at your gate.</p>
          </div>
          <ol className={styles.steps}>
            {[
              [
                "Download & register",
                "Get the app on Google Play or Apple TestFlight. Register with your phone number.",
              ],
              [
                "Pick your drinks",
                "Choose your bottles, add your address, and leave a note for your gate.",
              ],
              [
                "Follow your delivery",
                "Track your partner on the map. Call or message through your order.",
              ],
              [
                "Meet at the gate",
                "Have your photo ID and 4-digit code ready. Pay with EcoCash, Swipe, or cash.",
              ],
            ].map(([title, text], i) => (
              <li key={title}>
                <span className={styles.stepNumber}>
                  0{i + 1}
                  <ArrowRight size={20} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="zones"
        className={styles.zones}
        aria-labelledby="zones-title"
      >
        <div className={`${styles.container} ${styles.zonesGrid}`}>
          <div className={styles.zoneArt} aria-hidden="true">
            <div className={styles.routeRing} />
            <div className={styles.routeRingInner} />
            <span className={styles.harareLabel}>
              HARARE <span>Coming next</span>
            </span>
            <span className={styles.ruwaLabel}>
              RUWA <span>Starting here</span>
            </span>
            <div className={styles.rider}>
              <DrinkArt src="/landing/moped.webp" />
            </div>
            <span className={styles.zoneNote}>
              Home is where
              <br />
              the gate is. ↗︎
            </span>
          </div>
          <div className={styles.zoneCopy}>
            <div className={styles.status}>
              <span /> NOW DELIVERING IN RUWA
            </div>
            <h2 id="zones-title">
              Your neighbourhood.
              <br />
              Our next stop.
            </h2>
            <p>
              Starting in Ruwa, with more areas across Harare &amp; Beyond going
              live next. Check your delivery fee before you order.
            </p>
            <dl className={styles.facts}>
              <div>
                <dt>
                  <Clock size={20} aria-hidden="true" /> Every day
                </dt>
                <dd>10:00 AM – 10:00 PM CAT</dd>
              </div>
              <div>
                <dt>
                  <ShieldCheck size={20} aria-hidden="true" /> For grown-up
                  gatherings
                </dt>
                <dd>18+ only. Photo ID checked at the gate.</dd>
              </div>
            </dl>
            <ActionLink href="/delivery-fee">Calculate delivery fee</ActionLink>
          </div>
        </div>
      </section>

      <section
        id="download"
        className={styles.download}
        aria-labelledby="download-title"
      >
        <div className={`${styles.container} ${styles.downloadGrid}`}>
          <div>
            <h2 id="download-title">
              Your next round.
              <br />
              Just a tap away.
            </h2>
            <p>Get Lux Liquor on Android, or join our iPhone beta.</p>
            <div className={styles.badges}>
              <StoreBadge type="google-play" href={GOOGLE_PLAY_URL} />
              <StoreBadge type="testflight" href={TESTFLIGHT_URL} />
            </div>
            <Link className={styles.textLink} href="/download">
              Need a hand with TestFlight?{" "}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <div className={styles.downloadArt} aria-hidden="true">
            <DrinkArt src="/landing/champagne-bucket.webp" />
            <span>
              Here&apos;s to
              <br />
              staying in.
            </span>
          </div>
        </div>
      </section>
      <RegulatoryBanner />
    </div>
  );
}
