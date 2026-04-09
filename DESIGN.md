# Design Brief

## Purpose & Tone
Mobile-first local travel intelligence app for pilgrims/tourists navigating Mathura/Vrindavan. Warm, trustworthy, human-centered — a knowledgeable local friend guiding you. Editorial/friendly, not corporate.

## Palette (OKLCH)
| Token | Light | Dark | Usage |
|---|---|---|---|
| Primary | 0.62 0.22 40 | 0.62 0.22 40 | Warm saffron-orange; brand accent, active states, key CTAs |
| Secondary | 0.95 0.01 60 | 0.22 0 0 | Cream/warm neutral backgrounds, secondary containers |
| Success | 0.65 0.15 140 | 0.65 0.15 140 | Verification badges, "open now", verified contributor |
| Warning | 0.65 0.18 60 | 0.65 0.18 60 | Crowd alerts, cautions, closures |
| Destructive | 0.58 0.24 18 | 0.65 0.19 22 | Critical alerts, negative actions |

## Typography
| Role | Font | Usage |
|---|---|---|
| Display | Bricolage Grotesque | Page headers, place names, section titles — warm geometric personality |
| Body | DM Sans | Body copy, card content, labels — friendly, mobile-legible letterforms |
| Mono | Geist Mono | Fares, timestamps, badge text — technical, monospaced clarity |

## Structural Zones
- **Header**: Cream bg (0.99 0.01 60) with orange border-bottom. Sticky on scroll.
- **Cards**: White (1.0 0.01 60) with subtle shadow (0 2px 8px rgba(0,0,0,0.06)), 8-12px radius. Trust badges top-right.
- **Bottom Navigation**: Sticky footer, cream bg, orange active indicator + label, persistent across all screens.
- **Alerts**: Full-width banner, color-coded (green/orange/amber/red), left border accent.

## Component Patterns
- **Trust Badges**: Verified checkmark + label on all place/helper cards; green (0.65 0.15 140) for verified, orange (0.62 0.22 40) for contributor.
- **Crowd Indicators**: Emoji (😊 low, 😐 medium, 😤 high) + color-coded tag (green/orange/red).
- **Freshness Timestamps**: "2h ago" in secondary text, all tips/fares/alerts.
- **Bilingual Labels**: English + Hindi on CTAs (e.g., "Book Now / अभी बुक करें").
- **Category Chips**: Icon + label, bordered, orange active state.
- **Helper Profiles**: Photo + name + language badges + rating + availability indicator.

## Elevation & Depth
No heavy shadows. Subtle differentiation: card > muted section > background. Use color contrast and spacing, not layers.

## Motion
Smooth 0.3s ease-out for all transitions. No bouncy animations — emphasize responsiveness over personality.

## Constraints
- Light mode only; no dark mode.
- Mobile-first (320px-768px optimization). Desktop is secondary.
- Max 3–5 colors per screen. Orange is the visual anchor.
- Every card must include a trust indicator or verification badge.
- Timestamps on all time-sensitive data (tips, alerts, fares, availability).

## Signature Detail
Trust badges are visible, color-coded, and consistent. Freshness signals (timestamps) humanize hyperlocal data. Bilingual labels reinforce accessibility and local trust.
