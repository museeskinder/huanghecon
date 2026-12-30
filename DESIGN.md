# Huang He Construction and Trade - Design Direction

## Brand

- **Primary name:** Huang He Construction and Trade
- **Tagline:** Building the Future, Restoring the Past!!!
- **Visual source:** Figma file `Huang He Construction and Trade - Landing Page`, frame `Huang He - Desktop 1440`.
- **Navigation lockup:** Use the Figma `Nav Logo` frame's symbol and `Huang - He` wordmark; do not rebuild it from the alternate supplied mark.
- **Hero status:** Use the Figma `Available for work` component with its `home blink - prototype` indicator.
- **Inspiration:** Refit construction template - clean, industrial, photographic, and trust-focused.
- **Brand assets:** `docs/design/logos/logo_large.png`, `docs/design/logos/image.png`
- **Inspiration captures:** `docs/design/inspiration/refit/refit-desktop-full.png`, `refit-tablet-full.png`, `refit-mobile-full.png`

## Visual Direction

The selected Figma frame uses a near-black hero with construction photography, compact overlay navigation, bright green actions, and a large sans-serif headline. White and warm-gray editorial sections alternate with a dark core-values feature. Images are prominent, corners stay restrained, and section transitions rely on contrast and whitespace rather than decorative chrome. The desktop layout uses paired text/image compositions and broad content bands; smaller screens stack those compositions while keeping the same contrast and hierarchy.

### Reference viewports

- Desktop: 1440 x 1024 frame
- Browser verification: 1440 x 900
- Tablet: 768 x 1024
- Mobile: 390 x 844

### Layout

- Dark split hero, with headline and actions on the left and construction imagery on the right.
- About section with concise company history, image, management, and verified company facts.
- About image marquee: linear desktop loop pauses on hover; at widths below 770px, show a one-image carousel spanning the about text width. Borderless company facts animate once at 20% viewport visibility: counters use a synced 750ms ease-out, while the Ethiopia reveal uses a 650ms transition after a 100ms delay. Reduced-motion users see final values immediately.
- Services section with a large image and expandable service list.
- Project cards populated only from published API records; show a content placeholder when no verified projects exist.
- Dark core-values carousel, followed by client identity and testimonial sections.
- FAQ accordion and dark contact panel with a validated contact form.
- Footer with verified address, phone, and registration references.
- Mobile stacking: navigation collapses, content precedes media where useful, cards become vertical, and the footer becomes sequential.

### Typography

- Use Manrope, served from the project, for headlines, body copy, and controls.
- Keep hero copy concise and separate it from the supporting description.
- Use small pill labels only for the section markers shown in the approved Figma design.
- Avoid decorative fonts; construction trust and document legibility take priority.

### Color tokens

```text
--color-ink: #101114
--color-navy: #17191D
--color-navy-deep: #0B0C0E
--color-surface: #FFFFFF
--color-surface-soft: #F5F5F3
--color-line: #DEDFDD
--color-text: #141518
--color-text-muted: #65686D
--color-accent: #20D46F
--color-accent-hover: #12BE5B
--color-on-accent: #07140C
--color-focus: #148C4C
--color-error: #B42318
--color-success: #247A4B
```

The accent is sampled from the Figma reference; confirm it against exact source tokens when available. Do not override the logo's primary black/charcoal mark.

### Spacing and sizing

```text
--radius-sm: 5px
--radius-md: 10px
--radius-lg: 16px
--shadow-card: 0 12px 32px rgba(12, 21, 33, 0.10)
--container: 1280px
--gutter-mobile: 20px
--gutter-tablet: 32px
--gutter-desktop: 56px
--space-section-mobile: 64px
--space-section-desktop: 112px
```

### Components

- Primary CTA: dark or accent surface, 8px radius, 48-56px height.
- Secondary CTA: transparent surface with a 1px light border.
- Icon controls: compact, circular or square, minimum 44px touch target.
- Cards: flat or lightly elevated, strong image crop, 8-12px radius.
- Tablet/mobile work CTA: 181 x 54 px glass pill with a right-to-left circular white sweep, stationary dual-tone label, and rotating arrow; use over a dark surface for contrast.
- Form fields: light surface, 1px line, 48px minimum height, clear focus/error states.
- Navigation: full-width fixed bar transparent at the top and ink-glass once the hero badge nears the header; opening the tablet/mobile menu gives the full-width bar and edge-to-edge, full-height dropdown a matching ink-glass surface without dividers. Use sharp-corner links in every menu state and a green hash-active link, collapse the wordmark and subtly scale the logo mark while open, keep LinkedIn in the desktop bar, and move it into the dropdown at tablet/mobile widths.

### Motion

- Use short 180-300ms transitions for hover, focus, menu, and card lift.
- Use restrained fade/translate entrance effects only on first viewport and major section reveals.
- Preserve reduced-motion preferences with `prefers-reduced-motion`.
- Avoid continuous decorative movement, parallax that harms usability, or loading effects unrelated to content.

### Responsive behavior

- 320-389px: one-column layout, 20px gutters, stacked CTA, full-width cards.
- 390-767px: one-column layout, 20-24px gutters, vertical service/project cards.
- 768-1023px: 2-column cards, wider copy blocks; collapse navigation to a burger through 820px.
- 1024px+: full navigation, 3-column service/project grids where content permits.

## Required Page Sections

1. Navigation
2. Hero
3. About
4. Services
5. Featured projects
6. Core values
7. Client logos
8. Testimonials
9. FAQs
10. Contact
11. Footer

## Placeholder Rules

- Do not invent project names, project photos, client logos, testimonials, email addresses, or LinkedIn URLs.
- Missing LinkedIn and email values render safely without presenting fake destinations.
- Missing project/testimonial records are excluded from public seed data.
- Missing legal status is not presented as confirmed.
- Generic construction images are illustrative only and must never be presented as Huang He projects, staff, or equipment.
