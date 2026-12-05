> Superseded visual direction: see [final-design-review.md](final-design-review.md) for the approved light-first system. The history below documents earlier iterations, not the final token source.

# Lux Liquor landing-page design system

## Direction

Borrow the expressive scale and editorial pacing of Chowdeck, not its identity or assets. Lux Liquor keeps Outfit, Makro Yellow, dark ink, original local gate line art, and its existing tactile 3D objects. The customer landing page alternates yellow, white, soft white, and ink sections. Partner recruitment stays on `/partners`.

## Foundations

The landing-page tokens live in `components/LandingPage.module.css`, scoped to `.landing` so the shop, partner, and legal pages retain their current presentation.

| Token                 | Value / role                                     |
| --------------------- | ------------------------------------------------ |
| `--lux-ink`           | `#101010`: text, primary actions, editorial band |
| `--lux-yellow`        | `#FFDD00`: hero, featured category, closing CTA  |
| `--lux-paper`         | `#FFFFFF`: main reading surface                  |
| `--lux-soft`          | `#FAFAFA`: secondary surface                     |
| `--lux-muted`         | `#595959`: supporting copy on light surfaces     |
| `--lux-line`          | `#DEDEDE`: nonessential separators               |
| `--lux-radius`        | `24px`: cards and artwork stages                 |
| `--lux-space-section` | `clamp(72px, 8vw, 120px)`                        |

- Outfit 400–600; no additional fonts. Fluid display and section headings, tabular step numbers and hours.
- Container: maximum 1248px, with 40px desktop and 20px mobile side gutters.
- Breakpoints: 1050px for compact desktop/tablet and 700px for mobile composition.
- Pill actions, minimum 50px mobile height, explicit focus outlines. Hover motion is decorative and disabled for reduced-motion preferences.

## Components and composition

- `LandingPage`: server-rendered page composition; action links and decorative artwork are small local primitives.
- `LandingWalkthrough`: the only new client component. Three explicit accordion buttons update the matching app screenshot. There is no auto-advance or timed interaction. The selected item stays open; another button selects its screen and associated explanation.
- Existing `PhoneMockup`, `StoreBadge`, `RegulatoryBanner`, global navigation, footer, and shop overlays are reused.
- Sections: hero → drink categories → brand strip → editorial statement → app walkthrough → four ordering steps → Ruwa rollout → app downloads → age/legal notice.
- Mobile categories become compact horizontal cards. Walkthrough copy precedes the phone; rollout details precede the decorative delivery artwork.

## Assets and operational truth

- `public/landing/*.webp` are 800px-wide derivatives of existing `public/things/*.png` artwork, encoded at WebP quality 82. Original assets remain unchanged for other pages. Decorative artwork has empty alternative text and decorative groups are hidden from assistive technology.
- The neighbourhood gate SVG is original decorative artwork, not a service-area map. The rollout illustration is also decorative, not a geographic coverage promise.
- Customer links use the existing Google Play and Apple TestFlight destinations. The iPhone offering remains explicitly labelled as a beta.
- Starting in Ruwa; Harare & Beyond are future rollout areas. Preserve EcoCash, Swipe (Visa & Mastercard), and cash at the gate; preserve the photo ID and 18+ requirements.
- No invented delivery-time promises, reviews, user counts, stock levels, or partner endorsements. The brand strip reuses existing stock-brand assets and does not claim a partnership.

## Review checklist

- Confirm desktop and mobile hero composition, category cards, app screenshots, and closing CTA.
- Activate each walkthrough button and verify its screenshot and copy match. Check keyboard focus and expanded states.
- Follow shop, delivery-fee, download, and anchor links. Verify the mobile navigation still opens and closes.
- Check narrow-width wrapping, readable body text, contrast, reduced-motion support, age notice, and footer access.
- Run TypeScript and a production build. Record preview verification and any limitations in the pull request.

## Site-wide energy pass

`app/energy.css` extends the yellow/ink visual system using explicit `energy-*` component hooks. It is imported after the base stylesheet. The shop retains live stock, filtering, sticky controls, saved items and cart logic. Category banner artwork remains available; the all-drinks view gets a decorative 3D composition. Delivery inputs and quote calculations are unchanged; the header is yellow, separated from white form surfaces.

Download and partner heroes use oversized Outfit type, orbital artwork and independent audience-specific ribbons. The shared navigation gains a yellow rule; the footer closes every route with a large brand signature. Product cards get a yellow offset hover/focus shadow; product-detail artwork gets a yellow studio stage. Legal pages get a restrained yellow heading/rule, with all policy text and forms unchanged.

`BrandEnergy` supplies the static ribbon, route-specific decorative objects and brand footer signature. Ribbons are decorative, not duplicate navigation or an auto-moving ticker. New entrance animations finish within 800ms and respect reduced motion. Hover effects do not shift product-card geometry inside the virtualized grid. Payment methods, availability, service areas, pricing and account deletion behavior are not changed by this presentation pass.

## Full-page storytelling refinement

The earlier typography-only manifesto is replaced by `OccasionShowcase`: three user-selected occasion stories, with original SVG yard, dinner-table and living-room artwork. Buttons use pressed states, normal tab order and a polite live region for the selected story. Each story links to an existing filtered shop route. Artwork remains decorative and the 18+ reminder remains visible. There is no autoplay or timed scene switching.

`DeliveryNotes` adds native, keyboard-operable disclosure answers on the customer landing page and after the delivery calculator; only one instance appears per route. It explains the existing Ruwa-first rollout, payment methods, ID/code handover and iPhone beta, with direct links to the calculator/download guide. Calculator logic is unchanged.

Supporting page compositions now include numbered TestFlight instruction cards and differentiated Android/Partner panels; illustrated, full-width Partner benefit rows; a gate-note callout; and a yellow joining band. Partner illustrations use a vehicle for delivery offers, a pin for rollout and cash for earnings. Cash and pin WebP derivatives are generated from existing assets. Legal text, account deletion and checkout behavior remain unchanged.
