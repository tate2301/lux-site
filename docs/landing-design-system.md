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
