# Landing Page Fidelity Plan

**Reference:** https://chowdeck.com/
**Subject:** Lux Liquor landing page (`app/page.tsx`)
**Direction:** **Light-first** (confirmed). A page that feels lit, slightly tipsy, exciting and social — at Chowdeck's level of craft.
**Goal:** Reach the reference's fidelity inside Lux's own design system, without borrowing its identity.

---

## 0. How this was studied

- Live page rendered in the in-app browser at 1168px and 1000px, then each section captured individually.
- Computed styles pulled from the DOM (font sizes, tracking, line-heights, borders, radii, surface colours, container widths, nav behaviour).
- CSS chunks downloaded and read for module-level rules (hero art, card shell, button press states).
- Current Lux page rendered on `localhost:3000` at the same width for a like-for-like gap check.

Numbers in this document are measured, not estimated, unless marked **(proposed)**.

---

## 1. What actually makes Chowdeck feel expensive

It is not the palette. It is seven mechanics working together. Remove any one and the illusion collapses.

| # | Mechanic | Evidence on Chowdeck |
|---|---|---|
| 1 | **Everything is a drawn object** | Every section has bespoke flat-vector art: clouds, buildings, market baskets, pill packets, burger and fries, a pizza, a grid of cartoon faces. No stock photography on the landing page except food product shots inside app screens. |
| 2 | **Hard keylines, zero soft shadow** | Cards are `border: 4px solid #000`, `border-radius: 16px` or `24px`, `box-shadow: none`. The whole page reads like a printed board game. |
| 3 | **Colour fields, not cards on white** | Category surfaces are full-bleed pastel blocks: pink `#FFB3CE`, peach `#FFDBC9`, lavender `#DBD6F6`, sky `#A3C7FB`, mint, butter `#FBEEBA`, green `#0C513F`. A section is a colour, not a container. |
| 4 | **Type at poster scale** | Hero `112px / 112px / -5.6px / 700`. Section heads `60px / 60px / -3px`. FAQ `64px / 80px / -2px`. Body stays 16px. The ratio between the biggest and smallest type is ~7:1. |
| 5 | **One set piece per section** | Scroll-driven expanding category cards. An illustrated map with coloured chips. A split FAQ with a yellow answer panel and custom scrollbars. A purple "Download the app" block with a 3-step carousel. Nothing repeats. |
| 6 | **Mechanical, short motion** | Press = `scale(0.95)` at `150ms cubic-bezier(.4,0,.2,1)`. Scroll = fade/translate only. Carousel advances one card. No spring, no bounce, no parallax soup. |
| 7 | **Ruthless spacing rhythm** | `pt-32` (128px), `py-16` (64px), `my-36` (144px). Container capped at **1024px** with 16px gutters, even on a 1440 screen. Generous margins are what make the colour blocks feel intentional. |

The lesson: fidelity is an **asset pipeline plus a token layer plus a small set of set-piece components**. It is not a restyle of existing sections.

---

## 2. Measured reference spec

### 2.1 Type

| Role | Size | Line-height | Tracking | Weight |
|---|---|---|---|---|
| Hero display | 112px | 112px | -5.6px (-0.05em) | 700 |
| Section heading | 60px | 60px | -3px (-0.05em) | 700 |
| Panel heading | 64px | 80px | -2px (-0.03em) | 700 |
| Card title | 28–32px | 1.2 | 0 | 700 |
| Body | 16px | 24px | 0 | 400–500 |
| Eyebrow | 14px | 20px | +3px | 700, uppercase, white 40% on dark |

Face: **Plus Jakarta Display** across the entire site.

### 2.2 Surfaces

| Token | Value | Where |
|---|---|---|
| Ink | `#000000` | Keylines, text, footer |
| Paper | `#FFFFFF` | Default sections |
| Butter | `#FBEEBA` | Hero |
| Green | `#0C513F` | Primary brand block |
| Green-mid | `#038B5C` | Primary button |
| Yellow | `#FFC501` | Promo, highlights, footer wordmark |
| Pink | `#FFB3CE` | Category card |
| Peach | `#FFDBC9` | Category card |
| Lavender | `#DBD6F6` | Category card |
| Sky | `#A3C7FB` | Category card |

### 2.3 Shape and layout

- Container: `max-width: 1024px`, `padding-inline: 16px`.
- Card border: `4px`, radius `16px` (small) / `24px` (large), no shadow.
- Buttons: pill (`border-radius: 9999px`), `12px 24px`, 16px/600.
- Nav: fixed, floating white pill, 128px tall zone, centre links pill + separate "More" pill + circular cart.
- Category card: collapsed `180px × 730px`, expanded `992px × 800px`, driven by scroll.
- Hero band: `493px` tall, art bleeding off both edges.

---

## 3. Where Lux stands now

| Dimension | Chowdeck | Lux today | Gap |
|---|---|---|---|
| Surfaces | 9 colours, each section a field | Ink `#101010` + white + yellow | Need 5–6 new surface colours and a light-first rhythm |
| Type | 112/60/32/16 | Largest ~60px, `font-semibold` (600) | Need a display scale + weight 800 + tighter tracking |
| Art | 20+ bespoke flat illustrations | 3D "things" PNGs, phone screenshots, logos | Need an illustration system (~14 pieces) |
| Containers | 4px black keyline, 16/24 radius | No card borders, hairline `#262626` rules | Need the board-game shell |
| Section identity | Every section a set piece | Mostly text bands on dark | Need 4 signature interactions |
| Motion | Scroll choreography, mechanical | Float loops, marquee | Need a motion token set |
| Energy | Playful daytime retail | Calm, editorial night | Need controlled tilt, neon, social proof — see §4.2 |
| Colour psychology | Playful daytime retail | Night-time, editorial | Translate, don't copy: keep night, add daylight |

**Diagnosis:** Lux is a well-set editorial page. Chowdeck is a toy. To reach the same fidelity you need to become a toy too — but Lux's toy is a **late-night table after the second round**, not a lunchbox.

---

## 4. The target system for Lux

### 4.1 Brand translation

Chowdeck's identity is green + butter + cartoon. Lux is ink + yellow + night. Copying the palette outright would make Lux look like a food-delivery reskin. The translation that keeps the craft and the brand:

- **Add daylight.** Light-first is confirmed. Butter and paper carry most of the page; ink and green become the night bands that punctuate it. This is what unlocks flat colour blocks and keylines. A dark-only site cannot carry tints without looking like a toy store at midnight.
- **Anchor colour = bottle green.** `#0B3B2E` replaces Chowdeck's `#0C513F`. It is a drinks colour, sits beautifully with gold, and gives yellow a partner. Ink black stays for keylines and text.
- **Yellow stays the conversion colour**, as today.
- **Category tints are liquor-appropriate**, not baby-pastel: lager gold, rosé, ice blue, mint, lavender, peach.
- **Art is adult.** Bottles, glassware, ice, crates, doors, gates, braai fires, city landmarks. No cartoon faces, no child-like characters, no mascot.

### 4.2 The energy layer: lit, tipsy, social

This is the difference between "a well-crafted site about drinks" and "a site that feels like the night out". It must be built as a **system**, not sprinkled on, or it becomes chaos.

The register runs on a spectrum. Each section declares its level, and the devices scale with it.

| Level | Name | Devices allowed | Used by |
|---|---|---|---|
| 0 | **Sober** | No tilt. Straight grid. One light pool. | Legal, FAQ answers, forms |
| 1 | **Warm** | ±1° tilt, one sticker, warm paper | Coverage, partners, app block |
| 2 | **Lit** | ±2.5° tilt, neon rule, light pool, ticker | Category rail, how it works, footer |
| 3 | **Tipsy** | ±4° tilt, overlapping cards, off-grid heading, sway | Hero, promo, social band |
| 4 | **One more round** | Everything at 3, plus a clink interaction and a live counter | Add-to-cart, promo, hero rotation |

**Rule: never two level-3 sections in a row.** The page should feel like the room getting louder as you scroll, then settling for the legal band.

#### The seven energy devices

1. **Tipsy grid.**
   Nothing sits perfectly level. Cards rotate between `-3°` and `+4°`, sit `8–28px` off the baseline, and overlap their neighbours by `16–32px`. Section headings can hang `12px` left of the grid.
   *Guardrails:* max `4°`; never rotate a text block longer than three lines; never rotate inputs, forms or legal copy; keep total horizontal drift under `24px` so the page never feels broken.

2. **Tabletop composition.**
   Every illustrated scene rests on an implied surface with a **solid cast shadow** — a flat ellipse at `rgba(16,16,16,.12)`, no blur. Objects overlap, crop and cast. This single move is what makes flat art feel physical.

3. **Light pools.**
   Warm "lamp light" behind hero and promo objects, built from 2–3 concentric flat ellipses (butter → cream → transparent). No CSS `blur`, no gradients. It reads as printed light, not a glow effect.

4. **Neon accent.**
   One hot accent per surface, used sparingly: 3px rules under one word, sticker icons, ticker separators, scrollbar thumb, hover fills.
   `neon-lime #D7FF3E` on ink · `neon-coral #FF5A3C` on green · `neon-pink #FF3D8B` on butter.
   *Never* for body text, never as a large fill, never two neons on one surface.

5. **The ticker.**
   A thin band running real order fragments — `2 × Windhoek Lager · ice · 1 × Tanqueray · cups · 6 × Castle Lite` — at 22s, `tabular-nums`, separated by a small neon dot. This is social proof that feels like a busy bar, not a logo strip. Pause on hover, off under reduced motion.

6. **Sway.**
   Hero art and stickers drift `±1.5°` over `6s`, staggered by 400ms, `ease-in-out`. Slow enough to read as "the room is moving", never as a bounce.

7. **The clink.**
   On add-to-cart, two flat "cheers" bursts enter from opposite sides, meet, and settle in `220ms`. No confetti, no particles, no sound by default. One celebration per session.

#### Copy register

Late-night, second person, present tense, short.

- Hero rotation: `Kwasara chii?` · `Who's coming over?` · `What are we drinking?` · `Ice for the cooler?`
- Section heads: `What's in the bag?` · `Who's round is it?` · `Where the night's happening`
- Microcopy: `One more?` on reorder · `Ice for the cooler?` on cart · `Bringing friends?` on quantity
- Have all Shona and Ndebele lines checked by a native speaker before shipping.

**Hard line on tone:** the *feeling* is tipsy; the *copy* is never about intoxication. No "get drunk", "wasted", "blackout", "party hard". No drinking-and-driving imagery. No glamorising excess. The energy comes from anticipation and company, which is also what keeps the brand compliant and adult.

#### Photography (small dose)

Three or four warm, low-light photos only: hands around a table, glasses meeting, a cooler on a stoop. Close crops, warm cast, slight grain allowed **in photographs only** — the illustration layer stays flat and grain-free. Use as a texture band, never as the hero.

#### Social proof devices

- Live-ish counter: `4,120 deliveries in Ruwa this month` with a `tabular-nums` roll.
- `Most ordered after 8pm` badge on three products in the rail.
- `X people are looking at this` is banned — it reads cheap. Keep proof aggregate and specific.

### 4.3 Colour tokens

```js
// tailwind.config.js — theme.extend.colors
lux: {
  ink:        '#101010',
  inkSoft:    '#231E1E',
  paper:      '#FFFDF7',
  butter:     '#FBF1D6',
  cream:      '#F6E7C4',
  green:      '#0B3B2E',   // anchor
  greenDeep:  '#06251D',
  greenMid:   '#0E7A57',   // buttons on light
  yellow:     '#FFDD00',
  yellowSoft: '#FFE98A',
  amber:      '#FFC501',

  // energy accents — one per surface, never two
  neonLime:   '#D7FF3E',
  neonCoral:  '#FF5A3C',
  neonPink:   '#FF3D8B',

  // category tints
  tintGold:   '#FFE7A0',
  tintRose:   '#FFD3D9',
  tintIce:    '#CFE4FA',
  tintMint:   '#CFEBDD',
  tintLilac:  '#E2DCF7',
  tintPeach:  '#FFDCC6',
}
```

Contrast guardrails: body copy on tints is `#101010` only; never white on gold or rose. Yellow surfaces carry ink text only. Green blocks carry `#FFFFFF` or `#FFDD00`. Neon is decoration only — never text, never the sole indicator of state.

### 4.4 Type scale

Keep **Outfit**, extend weights to 800.

| Token | Size (desktop) | Line-height | Tracking | Weight |
|---|---|---|---|---|
| `display-xl` | 112px (clamp 56→112) | 0.98 | -0.05em | 800 |
| `display-lg` | 76px | 1.0 | -0.045em | 800 |
| `display-md` | 60px | 1.0 | -0.04em | 700 |
| `heading-lg` | 40px | 1.1 | -0.03em | 700 |
| `heading-md` | 28px | 1.2 | -0.02em | 700 |
| `heading-sm` | 20px | 1.3 | -0.01em | 600 |
| `body-lg` | 18px | 1.55 | 0 | 400 |
| `body` | 16px | 1.55 | 0 | 400 |
| `caption` | 14px | 1.4 | 0 | 500 |
| `eyebrow` | 13px | 1.4 | +0.18em | 700, uppercase |

Rules that create the effect:
- Display sizes are **tight** (-0.04 to -0.05em). Default tracking makes big type look generic.
- One word per headline may be set in `neon` or italic for the "tipsy" beat. One, not three.
- Headlines are sentence case and end with a period when they complete a thought.
- Body never exceeds 62ch; inside cards, 42ch.
- `tabular-nums` on prices, fees, delivery windows, promo codes, counters.

### 4.5 Shape, spacing, elevation

```js
borderRadius: { card: '16px', panel: '24px', hero: '32px' },
borderWidth:  { key: '3px' },          // 4px at card scale
spacing:      { band: '6rem', bandTight: '4rem', gutter: '1.25rem' },
boxShadow:    { hard: '4px 4px 0 #101010' },  // floating UI only
```

- **No blurred shadows, ever.** Depth comes from flat cast shadows, overlap and keylines.
- Container `max-w-[1120px]`, gutters 20/32.
- Section rhythm alternates: butter → paper → tint block → ink night band → paper. Never two ink bands in a row.
- **Tipsy utilities** in `globals.css`: `.tilt-1` (-1°), `.tilt-2` (+2.5°), `.tilt-3` (-3.5°), plus `.tabletop-shadow` (flat ellipse), `.light-pool` (concentric flat ellipses), `.sway` (6s drift).

Every tilt utility must have a `prefers-reduced-motion` / "sober" fallback that resets to `0deg`.

### 4.6 New primitives (build these once)

| Component | Purpose | Spec |
|---|---|---|
| `<Surface>` | Colour field wrapper | `tone` (`paper`, `butter`, `ink`, `green`, tints), `energy` (0–4) |
| `<Panel>` | Keylined card | 3–4px ink border, radius 16/24, flat cast shadow, optional `sticker` |
| `<SectionHead>` | Eyebrow + display + support | Enforces scale; optional off-grid offset |
| `<PillButton>` | Primary/secondary/ghost/neon | 44px min height, press `scale(.96)`, 150ms |
| `<Sticker>` | Rotated badge, price blob, code chip | 3px border, hard offset shadow, `-6°` to `+6°` |
| `<Ticker>` | Order-fragment marquee | 22s, pause on hover, reduced-motion static |
| `<Illustration>` | Art slot with cast shadow + bleed | `next/image`, explicit dims, `bleed` prop |
| `<ScrollRail>` | Snap rail | Keyboard, drag, arrows, active card lift |

---

## 5. Illustration system

This is the real work. Without it the redesign reads as "a nice layout".

### 5.1 Visual rules

1. **Flat fills only.** No gradients, no blur, no grain, no texture. Depth via a darker flat shape.
2. **5 colours max per piece**, from the extended palette plus ink.
3. **Chunky geometry.** 3–8 large shapes per object. A bottle is a rectangle, a shoulder, a cap, a label.
4. **One light direction**, top-left, expressed as one flat highlight shape.
5. **Ink keyline** 3px on interactive objects only. Scenery stays unoutlined so the layers separate.
6. **Tabletop rule.** Anything that sits on a surface gets a flat cast ellipse at 12% ink.
7. **Bleed.** Hero and card art is composed to run off the edge. Cropping is the point.
8. **Adults, not mascots.** Glasses, ice, crates, gates, braais, kopje, jacaranda, durawall. No faces.
9. **Overlap for energy.** Two or three objects should intersect; perfect spacing reads as a diagram.

### 5.2 Asset list (15 pieces, landing page minimum)

| # | Asset | Used in | Size |
|---|---|---|---|
| 1 | Hero scene: gate, crates, chilled bottle, branch shapes | Hero right | 1600×1200 |
| 2 | Cloud / shrub cluster | Hero, dividers | 800×400 |
| 3 | Six category scenes: beer crate, wine + glass, spirits bottle, mixer cans, ice bucket, garnish/snacks | Category rail | 1200×1200 each |
| 4 | Step 1: tap phone | How it works | 900×900 |
| 5 | Step 2: rider with crate | How it works | 900×900 |
| 6 | Step 3: handover at gate | How it works | 900×900 |
| 7 | Partner scenes: shopfront / rider / team | Partner cards | 1000×500 each |
| 8 | App block: bottle + glass + cooler picnic | Download band | 1400×1000 |
| 9 | Map board: stylised Ruwa roads + landmarks | Coverage | 1600×1200 |
| 10 | Promo: ice bucket + bottles + glasses meeting | Promo | 1000×800 |
| 11 | Scalloped ribbon tile | Section accent | seamless |
| 12 | Sticker pack: 10 badges (chilled, 45 min, EcoCash, 18+, ice, last round…) | Throughout | 240×240 |
| 13 | Clink burst (two-piece) | Add-to-cart | 600×600 |
| 14 | Logo lockup for light surfaces | Nav/footer | SVG |
| 15 | Empty/edge states (no coverage, closed) | Coverage | 800×600 |

Production: vector in Figma, SVG for flat shapes, WebP 2x for scenes. Naming `ill-hero-gate.svg`, `ill-cat-wine.svg`. Stored in `public/ill/`.

### 5.3 App screens

Keep the existing screenshots. Chowdeck uses device frames as illustration containers and adds sticker badges on top. Do the same: frame + one rotated badge per screen (`48 min`, `Chilled`, `EcoCash`). That turns raw screenshots into designed objects without redrawing the app.

---

## 6. Landing page blueprint

Each section declares an **energy level** (§4.2). The page escalates, then settles.

### 6.1 Nav — floating pill · level 1

- Fixed, transparent over hero, solid paper after 80px.
- Left: light-surface logo lockup in a 48px ink circle.
- Centre: white pill — `Shop · Delivery fee · How it works · Coverage · Partners`.
- Right: cart circle + yellow `Get the app` pill.
- Mobile: logo + cart + hamburger; menu opens as a full-height tint panel.
- No tilt, no animation. Nav stays sober. That contrast is what makes the rest feel loose.

### 6.2 Hero — level 3, the one 112px moment

- Surface: butter `#FBF1D6`, 600px tall. Warm light pool behind the art.
- Left: rotating greeting, one line, 112px, set at `-1.5°`. Rotation: `Kwasara chii?` / `Who's coming over?` / `What are we drinking?` / `Ice for the cooler?`. Cross-fade 320ms, hold 3.2s; reduced motion holds the first.
- Address/search as the primary object: white pill, 64px, 3px ink border, `Enter your area in Ruwa` + green `Order now`. Search-first beats two store badges.
- Under it, one line: "Chilled beer, wine and spirits to your gate. Live in Ruwa now."
- Right: illustration #1, bleeding right and bottom, on a tabletop shadow. Two stickers: `45 min` (tilted `+6°`) and `Chilled` (`-4°`).
- Store badges move to the Download band. One primary action only.
- The `45 min` sticker sways; the headline does not. Motion goes on objects, not text.
- Mobile: art crops to a band under the search field; headline 56px; tilt drops to `-1°`.

### 6.3 Category rail — level 3, the signature set piece

- Heading `What's in the bag?` at 60px, hanging 12px left of grid, with a neon-lime rule under "bag".
- Six cards, horizontal snap rail. Each: tinted field, 4px ink keyline, 24px radius, icon top-left, 40px title, two-line description, giant illustration bleeding off the bottom, vertical 64px label on the collapsed edge.
- **Cards are not a level row.** Alternate `-2.5°` / `+3°`, offset `0 / 18 / 8px`. Overlap 24px. Active card returns to `0°` and lifts `translateY(-10px)` — the act of focusing sobers it, which is a nice joke and makes it readable.
- Hover: art lifts 8px; card stays. Press: `scale(.98)`.
- Arrows + keyboard + `scroll-snap-type: x mandatory`.
- One card carries a `Most ordered after 8pm` sticker.
- This replaces the brand marquee as the first content beat.

### 6.4 Brand ticker — level 2

- 64px band directly under the hero: brand marks at 40% ink, interleaved with order fragments (`2 × Windhoek · ice · 1 × Tanqueray`) separated by neon dots.
- 22s. Pause on hover. Static under reduced motion.
- This is the "busy bar" signal. It is also the cheapest social proof on the page.

### 6.5 How it works — level 2

- Paper band, three keylined panels, `1fr 1fr 1fr`, each offset vertically by `0 / 24 / 8px`.
- `01` in 60px with a neon underline, title 28px, one sentence, illustration bottom, whole panel a link.
- Copy per `WRITING_GUIDE.md`: download & register, pick your bottles, pay with EcoCash, follow to the gate. Four is fine.
- Stagger fade-up 60ms, once.

### 6.6 Partners — level 2

- Butter band. Heading `Join our growing network` with a hand-drawn arrow (Chowdeck's own device, worth taking).
- Three cards: **Stock with Lux**, **Deliver with Lux**, **Behind the scenes**. Each has a 140px colour-block art strip at the bottom (gold, green, lilac), art bleeding and overlapping the strip edge.
- `SEE MORE →` 13px uppercase, +0.18em.
- Cards tilt `±1.5°`; the middle one sits 20px lower.

### 6.7 Coverage — level 1

- Ink band. Heading `Live in Ruwa. Harare next.`
- Left: stylised map with ink-outlined chips for Ruwa, Msasa, Highlands, Borrowdale, Chitungwiza. Live = green fill, coming soon = butter at 60%.
- Right: keylined list of live areas with status and ETA, scrollable, 5px neon-lime scrollbar on ink.
- Chips fade in on scroll, 40ms stagger.
- A small live counter: `4,120 deliveries in Ruwa this month`.
- This section proves the operation is real. It is currently missing entirely.

### 6.8 Download band — level 3

- Full-width green `#0B3B2E`, 24px radius, inset 32px.
- `Download the app` at 76–112px in white, set at `-2°`.
- Phone frame centre-left on a light pool, illustration behind, three actions in a row.
- Carousel: 3 screens, numbered pills `01 02 03`, arrows bottom-right, auto-advance 4.5s paused on hover. Reuse the `MomentsShowcase` state machine.
- Sticker: `Google Play + TestFlight`, tilted `+6°`.

### 6.9 What you get — level 2

- Continuation of the green block or a paper band after.
- Eight chips: Chilled on arrival · Upfront delivery fee · EcoCash, swipe or cash · 4-digit handover code · Reorder your usuals · Live tracking · Licensed retailers · Support that answers.
- Chips: `rgba(255,255,255,.1)`, 1px white 20%, pill, 50px tall, hover fill 16%.
- On mobile, the chips become a slow ticker.

### 6.10 Social band — level 3

- New section. Butter or tint-rose.
- Heading `Who's round is it?`
- Three photo cards (warm, low-light: table, clink, cooler) with a one-line caption each and a tilted sticker (`Round 2`, `Ice run`, `Braai duty`).
- This is where the human warmth lives. Photography here, illustration everywhere else — the contrast does both jobs.
- Optional: three short customer lines, 16px, with area names only (`Ruwa`, `Msasa`). No stock avatars.

### 6.11 FAQ — level 0

- Paper band, large white keylined panel, 24px radius, split 40/60.
- Left: question list. Active question becomes an ink card with white text and a yellow sticker icon.
- Right: answer on a gold panel with its own scroll, 5px white scrollbar track.
- Cross-fade 180ms. No accordion collapse — the split is the point.
- **This section is deliberately sober.** Straight grid, no tilt. It is the page exhaling.

### 6.12 Promo + responsibility — level 4

- Two-up: left green card `Your first round, on us` with code chip `LUXFIRST` on yellow and an 8px hard shadow, tilted `-2°`; right, a real phone screenshot on a rose tint.
- This is the "one more round" moment: the card may sway `±1°`, and the `LUXFIRST` chip gets the clink burst once on view.
- Directly beneath, `RegulatoryBanner` restyled to keylines: `18+ · Drink responsibly · Not for sale to minors`.
- Responsibility copy never sits inside art or on a tilt. Full contrast, straight, legible.

### 6.13 Footer — level 2

- Ink band. Four link columns at 14px, `white/40` eyebrows with +3px tracking.
- Social links as a 2×2 grid of keylined cells with neon icons — one of the cheapest, highest-fidelity moves on the reference.
- Giant yellow wordmark at 96–140px, cropped at the baseline.
- Newsletter: `Cool stuff only` + one input + arrow button.
- Fine print: operator, address, legal links.
- The wordmark may sit `-1°`. Legal text may not.

---

## 7. Motion spec

| Interaction | Spec |
|---|---|
| Press | `scale(0.96)`, 150ms `cubic-bezier(.4,0,.2,1)` |
| Hover lift | `translateY(-4px)` on art only, 200ms |
| Section reveal | `opacity 0→1`, `translateY(16px→0)`, 400ms, 60ms stagger, once |
| Card rail | native scroll + snap; JS only for active lift + de-tilt |
| Hero greeting | 320ms cross-fade, 3.2s hold |
| Sway | `±1.5°`, 6s, `ease-in-out`, 400ms stagger, art only |
| Clink | 220ms in, 180ms settle, once per session |
| Ticker | linear 22s, pause on hover |
| Carousel | 450ms `ease-out`, no overshoot |
| Scroll-linked | avoid; use in-view triggers |

Hard rules: nothing exceeds 450ms except the ticker and sway; nothing bounces; every transform has a reduced-motion branch; **text never tilts in motion** — only objects.

**Reduced motion:** all tilt utilities reset to `0deg`, sway off, ticker static, clink replaced by a 120ms opacity fade.

---

## 8. Build plan

Assumes 1 designer + 1–2 engineers. Working days.

### Phase 0 — Foundations (2–3 days)
- [ ] Extend `tailwind.config.js`: colours (incl. neon), display scale, radii, hard shadow, band spacing.
- [ ] Add Outfit 800 and display utilities to `globals.css`.
- [ ] Add `.tilt-1/2/3`, `.tabletop-shadow`, `.light-pool`, `.sway`, all with reduced-motion resets.
- [ ] Build `Surface`, `Panel`, `SectionHead`, `PillButton`, `Sticker`, `Ticker`, `Marquee`.
- [ ] Light-surface logo lockup (SVG).
- [ ] `/styleguide` route showing every token, primitive and energy level on one page.
- **Gate:** every primitive renders on ink, paper, butter and two tints; every tilt resets cleanly.

### Phase 1 — Art (5–7 days, overlaps Phase 0)
- [ ] Sign off the illustration brief and palette.
- [ ] Produce assets 1, 2, 3 (hero, clouds, six category scenes) and sticker pack.
- [ ] Produce the clink burst and light-pool shapes.
- [ ] Cut phone screens into frames + badges.
- **Gate:** hero art holds at 390 / 768 / 1440 with no awkward crops; tabletop shadows read correctly on every surface.

### Phase 2 — Hero + rail (5–6 days)
- [ ] Floating pill nav with scroll state.
- [ ] Hero per §6.2, incl. rotating greeting and sway with reduced-motion path.
- [ ] Category rail with snap, arrows, keyboard, active lift/de-tilt.
- [ ] Brand/order ticker.
- **Gate:** first two screens feel like the reference at a glance, and like Lux on a second look.

### Phase 3 — Set pieces (6–8 days)
- [ ] How it works panels.
- [ ] Partner cards with colour-block art strips.
- [ ] Coverage map + live list + counter.
- [ ] Download band + carousel (reuse `MomentsShowcase`).
- [ ] Feature chips / ticker.
- [ ] Social band with photography.
- **Gate:** every section owns a distinct layout and its own energy level; never two level-3 sections adjacent.

### Phase 4 — Close + QA (4–5 days)
- [ ] Split FAQ.
- [ ] Promo card + clink + regulatory band.
- [ ] Footer rebuild with social grid + giant wordmark.
- [ ] Responsive pass 390 / 768 / 1024 / 1440.
- [ ] Full energy audit: tilt limits, neon one-per-surface, text never tilted in motion.
- [ ] Reduced-motion audit.
- [ ] Lighthouse: LCP < 2.5s on 4G, CLS < 0.05, a11y ≥ 95.
- [ ] Side-by-side comparison at 1440 and 390.
- **Gate:** scorecard ≥ 90 (§10), no regression on `/shop`, `/delivery-fee`, `/partners`.

**Total: ~4–5 weeks calendar, 20–27 working days.**

---

## 9. Risks and non-goals

| Risk | Mitigation |
|---|---|
| Illustration scope explodes | Lock the 15-asset list. Reuse art with different crops. |
| Energy becomes chaos | Energy levels are declared per section and capped. Max one level-3 per viewport. |
| "Tipsy" reads as irresponsible | Feeling via geometry and company, never via intoxication copy. 18+ line always visible, straight, high-contrast. |
| Light theme weakens the brand | Ink night bands for coverage and footer; yellow stays the only conversion colour. |
| Heavy art hurts performance | SVG for flat shapes, WebP 2x for scenes, `priority` only on hero, explicit dimensions, lazy below fold. |
| Neon looks cheap | One accent per surface, decoration only, never text. Two neons on a page is a bug. |
| Copy drifts into ad-speak | Every line passes `WRITING_GUIDE.md`; no "seamless", no "in seconds", no rule-of-three slogans. |
| Scope creep into other pages | Landing page only. Primitives get reused later. |

**Non-goals:** dark-mode toggle, custom cursor, 3D renders, video backgrounds, scroll-jacked page navigation, confetti, sound on by default, multi-country selector.

---

## 10. Fidelity scorecard

Score out of 100 before calling it done.

| Criterion | Weight | Pass condition |
|---|---|---|
| Display type scale | 15 | ≥ 1 headline above 100px and ≥ 1 section head at 60px at 1440 |
| Illustration coverage | 20 | ≥ 10 bespoke illustrations; zero stock photos outside app screens and the social band |
| Surface rhythm | 15 | ≥ 5 distinct surfaces; no two adjacent sections share a background |
| Keyline system | 10 | Every card/panel uses 3–4px ink border; zero blurred shadows |
| Set pieces | 15 | ≥ 4 sections with layouts that appear nowhere else |
| Motion discipline | 10 | All interactions ≤ 450ms; reduced-motion honoured |
| **Energy control** | **10** | Every section declares a level; no two level-3 adjacent; text never tilts; one neon per surface |
| Detail density | 5 | Stickers, cast shadows, custom scrollbars, numbered steps, hover states |
| Responsive integrity | 5 | No crop failures at 390/768/1024/1440 |

Passing bar: **90/100**, no criterion below 70% of its weight.

---

## 11. Open decisions

1. **Light-first** — confirmed.
2. **Bottle green anchor** (`#0B3B2E`) vs staying black/yellow only. Recommendation: green; two colours cannot carry six tints.
3. **Neon accent** — pick one to start: lime (on ink), coral (on green), pink (on butter). Recommendation: **lime on ink + coral on green**; skip pink until it earns a place.
4. **Photography in the social band** — 3 images or none? Recommendation: 3, because it is the only place the page shows real people.
5. **Ship hero + rail first as a vertical slice?** Recommendation: yes — it validates the art pipeline, the tilt system and the energy level before committing to 15 assets.

---

## Appendix A — Reference section order (Chowdeck)

1. Floating pill nav
2. Butter hero + address search + rotating greeting
3. "What's on Deck?" app intro + store buttons + phone with sticker
4. Horizontally expanding category cards (6)
5. "Join our growing network" three keylined cards
6. Purple "Download the app" carousel
7. Green feature block + 8 chips
8. Illustrated live-location map + restaurant list
9. Stories / blog cards
10. Split FAQ panel (black list / yellow answer)
11. Promo code card + rating screenshot
12. Newsletter + black footer with social cell grid and giant wordmark

## Appendix B — Useful exact values copied from the reference

```
container:        1024px, 16px gutters
card border:      4px solid #000
card radius:      16px / 24px
card shadow:      none
button:           9999px, 12px 24px, 16px/600
press:            scale(0.95), 150ms cubic-bezier(.4,0,.2,1)
hero height:      493px
hero headline:    112px / 112px / -5.6px / 700
section heading:  60px / 60px / -3px / 700
eyebrow:          14px / 20px / +3px / 700 uppercase
green:            #0C513F
yellow:           #FFC501
cream:            #FBEEBA
pastels:          #FFB3CE #FFDBC9 #DBD6F6 #A3C7FB
```
