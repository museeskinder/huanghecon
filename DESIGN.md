# Huang He Construction and Trade - Design Direction

## Brand

- **Primary name:** Huang He Construction and Trade
- **Tagline:** Building the Future, Restoring the Past!!!
- **Inspiration:** Refit construction template - clean, industrial, photographic, and trust-focused.
- **Brand assets:** `docs/design/logos/logo_large.png`, `docs/design/logos/image.png`
- **Inspiration captures:** `docs/design/inspiration/refit/refit-desktop-full.png`, `refit-tablet-full.png`, `refit-mobile-full.png`

## Refit Visual Analysis

The reference uses a dark navy/charcoal foundation, warm white content surfaces, high-impact construction photography, large condensed-style headings, compact supporting copy, restrained rounded controls, and strong section contrast. Desktop content is grouped into broad editorial blocks; tablet and mobile preserve the same hierarchy while stacking cards and moving key actions below or beside concise copy.

### Captured viewports

- Desktop: 1440 x 900
- Tablet: 768 x 1024
- Mobile: 390 x 844

### Layout

- Full-width dark hero with a large architectural image and foreground brand/claim.
- Wide white/light content bands separated by generous vertical rhythm.
- Image-led project cards and project-detail blocks.
- Dark project and impact sections for contrast.
- Compact two-column evidence blocks using large numerals.
- Bottom information/contact block on a dark navy background.
- Mobile stacking: navigation collapses, copy precedes media, cards become vertical, and the footer becomes a sequential content block.

### Typography

- Use a bold, condensed display face for impact headings where licensing permits.
- Use a highly legible sans-serif for body copy and UI controls.
- Keep hero copy to approximately 3-5 short lines and separate it from supporting text.
- Use small uppercase or letter-spaced labels only for section markers.
- Avoid decorative fonts; construction trust and document legibility take priority.

### Color tokens

```text
--color-ink: #111827
--color-navy: #161F2C
--color-navy-deep: #0C1521
--color-surface: #FFFFFF
--color-surface-soft: #F4F5F3
--color-line: #D8DDD8
--color-text: #111827
--color-text-muted: #657068
--color-accent: #D5A42F
--color-accent-hover: #B98A20
--color-on-accent: #111827
--color-focus: #F0C75E
--color-error: #B42318
--color-success: #247A4B
```

The accent is provisional until the logo is reduced to exact approved production colors. Do not override the logo's primary black/charcoal mark.

### Spacing and sizing

```text
--radius-sm: 4px
--radius-md: 8px
--radius-lg: 12px
--shadow-card: 0 12px 32px rgba(12, 21, 33, 0.10)
--container: 1280px
--gutter-mobile: 20px
--gutter-tablet: 32px
--gutter-desktop: 48px
--space-section-mobile: 64px
--space-section-desktop: 112px
```

### Components

- Primary CTA: dark or accent surface, 8px radius, 48-56px height.
- Secondary CTA: transparent surface with a 1px light border.
- Icon controls: compact, circular or square, minimum 44px touch target.
- Cards: flat or lightly elevated, strong image crop, 8-12px radius.
- Form fields: light surface, 1px line, 48px minimum height, clear focus/error states.
- Navigation: fixed or sticky only if it remains unobtrusive; desktop links remain compact.

### Motion

- Use short 180-300ms transitions for hover, focus, menu, and card lift.
- Use restrained fade/translate entrance effects only on first viewport and major section reveals.
- Preserve reduced-motion preferences with `prefers-reduced-motion`.
- Avoid continuous decorative movement, parallax that harms usability, or loading effects unrelated to content.

### Responsive behavior

- 320-389px: one-column layout, 20px gutters, stacked CTA, full-width cards.
- 390-767px: one-column layout, 20-24px gutters, vertical service/project cards.
- 768-1023px: 2-column cards, wider copy blocks, tablet navigation may collapse.
- 1024px+: full navigation, 3-column service/project grids where content permits.

## Required Page Sections

1. Navigation
2. Hero
3. Top projects
4. Services
5. Our Commitment/core values
6. Client logos
7. Testimonials
8. Contact
9. Footer

## Placeholder Rules

- Do not invent project names, project photos, client logos, testimonials, email addresses, or LinkedIn URLs.
- Missing LinkedIn and email values render safely without presenting fake destinations.
- Missing project/testimonial records are excluded from public seed data.
- Missing legal status is not presented as confirmed.
