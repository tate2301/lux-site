# Lux light-first final design pass

## Source and judgment

The user's Landing Page Fidelity Plan is the design brief. Its reference measurements are user-supplied observations, not independently remeasured by this implementation. The latest explicit brief supersedes the earlier black/yellow/3D visual rules in WRITING_GUIDE.md; editorial truth and customer/Partner separation remain.

Recommendations adopted: light-first paper/butter; bottle green; own-brand Outfit with display 800; category tints; 3px keylines; original flat SVG art; distinct set pieces; limited movement; explicit responsive compositions; documented primitives and `/styleguide`.

Recommendations changed:
- No invented 45-minute ETA, delivery count, monthly activity, popularity badges, order ticker, discount code, testimonials, licensed-partner assertions or review claims. These need verified operational data and offer terms.
- No fake hero search. The prominent delivery action opens the real calculator. It does not imply immediate web checkout.
- No newsletter form without a subscription service, no unverified social links, no stock people or unlicensed photographs, no unreviewed Shona/Ndebele copy.
- Manual app and rail controls instead of autoplay/rotating headlines; no persistent sway, animated text or background loops. This reduces distraction and preserves reading/keyboard state.
- The landing page remains customer-only. Partner recruitment is designed on `/partners`, not mixed into the customer journey.
- Coverage art is explicitly a rollout illustration, not a geographic service boundary. Only Ruwa is marked live; other neighbourhoods are not listed as live.
- No celebration that encourages a larger alcohol purchase. Add-to-cart keeps clear functional confirmation.

## System

- Tokens: `tailwind.config.js` and CSS custom properties in `app/lux-system.css`.
- Primitives: `Surface`, `Panel`, `SectionHead`, `PillButton`, `Sticker`, `Illustration`, and static `BrandRibbon`.
- `Surface` declares tone and energy level (0–3). Hero uses 3, rail/ordering/social use 2, app/rollout/closing use 1, FAQ/responsibility use 0. No adjacent level-3 sections.
- 1120px container, 32px desktop / 20px mobile gutters. Outfit 400–800. Hero reaches 112px on wide desktop; section headings reach 60px. Body 14–18px depending on context.
- Paper/butter and category tints use ink; green/ink use light text. Yellow actions use ink. No decorative neon body text.
- New components use 150ms mechanical press, 200ms art hover, native snap scrolling. Reduced motion disables transitions and resets decorative rotations.
- Forms, prices, policies, availability and actual product shots remain functional and literal.

## Original asset pipeline

Run `node scripts/generate-illustrations.mjs` to reproduce 19 SVG compositions in `public/ill`. No new dependency is needed. Artwork uses flat shapes, a consistent bottle/glass vocabulary, top-left highlights and flat cast ellipses. These are original coded illustrations, not copied Chowdeck assets or commissioned Figma work. Generated art is checked in; edit the source generator, then regenerate.

Included: hero gate, six shelf scenes, four ordering scenes, shop/delivery/earnings partner scenes, app picnic, rollout board, cloud/branch cluster, glasses and closed-state sign. The current landing uses hero, all six category scenes, four ordering scenes, rollout and social glass art; supporting pages reuse relevant assets. Product photography and real app screens remain separate from illustration.

## Set pieces and route scope

- Home: delivery-check hero, keyboard/native-scroll six-card shelf rail, manual three-screen app showcase, four ordering panels, illustrated Ruwa rollout board, social illustration, split FAQ, app CTA and responsibility notice.
- Shop: matching paper/butter header and flat art, keylined product cards, unchanged search/filter/stock/pricing/cart algorithms. Previous photographic aisle header treatment is intentionally replaced by consistent illustration.
- Product detail: flat studio stage with real bottle photography; quantity and purchase handoff unchanged.
- Delivery: light header, preserved input/quote controls, existing help content.
- Download: light art-directed hero, tint instruction cards and green closing panels.
- Partners: light hero, illustrated benefit rows, green manual walkthrough and warm joining surface.
- Legal/account deletion: light reading surface, contrast corrections, unchanged text and submission behavior.
- Shared navigation: floating paper pill, cart badge, compact menu at <=1100px, Escape closes and returns focus. Shared footer retains only existing legal/contact/download links.
- Styleguide: public but noindex, not in sitemap; token/primitive/art examples, not fake product features.

## Honest acceptance status

The supplied scorecard totals **105**, not 100. Its motion text also simultaneously asks for six-second sway, 22-second ticker and all interactions under 450ms. Treat these as design guidance, not a certification. No numerical fidelity score is assigned.

### Not claimed as achieved

- Lighthouse LCP <2.5s on 4G, CLS <.05, accessibility >=95: require measured browser/lab reports. A build is not evidence for these targets.
- Full cross-browser/screen-reader certification, real app install, payment, delivery placement, geolocation and deletion submission are outside visual preview checks.
- Original photography, operational counters and a live promotion are intentionally absent until real assets/data/terms exist.
- No claim of matching Chowdeck pixel-for-pixel or completing a four-week human illustration process in one pass.

### Verification

Record exact deployed commit, dimensions, interactions and remaining visual findings in PR #2 after browser review. Local Google Fonts fetching can require an isolated test fixture in this sandbox; do not commit the fixture or change the production font configuration to make a local test pass.
