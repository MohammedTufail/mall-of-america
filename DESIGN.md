# Design Brief

## Direction
Luxury Cinematic Dark — a premium, motion-rich showcase for high-end commercial real estate, inspired by Apple.com and Tesla.com.

## Tone
Brutally minimal, deliberately sparse. Every element earns its place. Deep dark backgrounds, white typography, subtle warm gold accents used only for emphasis and motion cues.

## Differentiation
Scroll-triggered video reveals with parallax overlays, floating stat counters with pulse animations, and warm gold accent as visual focus point.

## Color Palette

| Token      | OKLCH        | Role                                  |
|------------|-------------|---------------------------------------|
| background | 0.08 0 0    | Deep black, primary surface           |
| foreground | 0.95 0 0    | Near-white, maximum contrast text     |
| card       | 0.12 0 0    | Slightly elevated surfaces            |
| accent     | 0.65 0.18 70 | Warm gold, CTAs & motion highlights   |
| muted      | 0.2 0 0     | Tertiary text & borders               |
| destructive| 0.55 0.22 25| Error states, warm red accent         |

## Typography

- Display: Space Grotesk — bold, geometric, cinematic hero text and section headings
- Body: General Sans — clean, warm paragraphs and UI labels
- Mono: JetBrains Mono — data-driven stats sections and code blocks
- Scale: hero `text-5xl md:text-7xl font-bold tracking-tight`, h2 `text-3xl md:text-5xl font-bold tracking-tight`, label `text-sm font-semibold tracking-widest uppercase`, body `text-base leading-relaxed`

## Elevation & Depth

Minimal shadow hierarchy: only `shadow-card` for subtle borders, `shadow-elevated` for floating elements. No blur or glow except on accent elements. Depth through layering and transparency, not visual weight.

## Structural Zones

| Zone    | Background  | Border              | Notes                                  |
|---------|------------|---------------------|----------------------------------------|
| Header  | bg-background| none                | Full-bleed dark with hero video        |
| Content | bg-background| border-muted @ 2px   | Alternating card sections, spacious    |
| Footer  | bg-card    | border-t border-border | Legal text, minimal accent highlight |

## Spacing & Rhythm

Generous whitespace dominates. Sections separated by `py-20 md:py-32`. Content groups use `gap-6 md:gap-8`. Micro-spacing: `4px` (text-to-label), `12px` (group-to-group), `24px` (card-to-card). Rhythm via emptiness, not density.

## Component Patterns

- Buttons: Black bg with white text, gold border on hover, no radius (square), 2px golden border on `:hover`
- Cards: `bg-card` with `border border-border`, no shadow, no radius, full-bleed or contained
- Badges: Gold text with transparent bg, uppercase tracking, no border or radius

## Motion

- Entrance: Fade-in + slide-up on scroll trigger (`fade-in 0.5s ease-out`, `slide-up 0.6s cubic-bezier`)
- Hover: Gold accent glow on interactive elements, smooth transition (0.3s)
- Decorative: Floating stat counters (`float 3s ease-in-out`), pulse gold effect on highlights (`pulse-gold 2s`)

## Constraints

- No rounded corners (except full-circle avatars/pills)
- No gradients or blur effects
- Gold accent used sparingly (max 15% of visual real estate)
- Motion kept to 60fps, no bouncy easing

## Signature Detail

Warm gold accent used as both visual and motion cue—it directs eye to CTAs and pulses on key statistics, creating a focal point across the entire deck.

