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

### Contrast and hierarchy rules

- Keep the page palette to charcoal/near-black, white and neutral grays, and the existing brand-green ramp. Do not introduce new hue families; keep any existing third-party brand colors confined to their branded icon state.
- Meet WCAG AA: at least 4.5:1 for normal text and 3:1 for large text and meaningful non-text controls. Check actual foreground/background pairs, not color tokens in isolation.
- Keep the navbar and logo visually continuous with the hero: no default header background or scrim. Activate dark glass only when the Available for work badge reaches the header on scroll; use a `rgba(26, 26, 26, 0.69)` fill and `1.4px` backdrop blur for scrolled and open-menu states. Keep white links legible over photography with the existing hero image treatment and restrained text/icon shadows, not a top-state bar.
- Keep header links at least 12px and semibold, with a clear size/weight step from the brand mark. Keep active navigation square-cornered and green-on-dark; preserve the solid green WhatsApp action as the most prominent colored CTA.
- Keep the availability badge legible over hero image crops with restrained tracking and a dark backing, without a white outline. Omit hero corner labels so the hero stays focused on its message and actions. Keep the hero Work with us CTA borderless.

### Reference viewports

- Desktop: 1440 x 1024 frame
- Browser verification: 1440 x 900
- Tablet: 768 x 1024
- Mobile: 390 x 844

### Layout

- Dark split hero, with headline and actions on the left and construction imagery on the right.
- About section with concise company history, image, and verified company facts.
- About image marquee: linear desktop loop pauses on hover; at widths below 770px, show a one-image carousel spanning the about text width. Borderless company facts trigger independently once each fact is at least 20% visible: `2011 E.C.`, `06`, and `07` count up over 1,600ms at a steady linear pace, while Ethiopia uses its own 700ms bottom-up clipped reveal. Reduced-motion users see final values immediately.
- Services section with a fixed-ratio photo and a single-open, six-row accordion. Use the existing service copy, crossfade the photo on selection, size expanded rows to their content below 1100px, and respect reduced motion. At tablet and mobile widths, place service details before the photo; keep the image free of overlay copy.
- Project cards populated only from published API records; show a content placeholder when no verified projects exist.
- Dark core-values carousel, followed by client identity and testimonial sections. At every viewport, keep its card cluster, current-position readout, and arrow/dot controls in that order inside the dark stage; never place the controls beside the heading or above the cards.
- Client identity marquee: use the supplied six-logo sequence in its approved order on a 260px light-gray band, centered in a 180px row with 40px gaps. Normalize visible logo height while preserving each mark's proportions, without equal-width tiles. Use a seamless 45px/s transform loop that pauses only while a logo mark is hovered, and render one static wrapping copy without clipping for reduced-motion preferences. Use the transparent Huang Main asset for the browser-tab favicon, not as a client logo.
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
- Core Values cards: each card uses a `rgba(26, 26, 26, 0.69)` fill, 22px radius, 1.4px backdrop blur, inset dark stroke, and `0 12px 32px -6px rgba(0, 0, 0, 0.5)` shadow; keep text opaque and the carousel backdrop `#101014`.
- Tablet/mobile work CTA: 181 x 54 px glass pill with a right-to-left circular white sweep, stationary dual-tone label, and rotating arrow; use over a dark surface for contrast.
- Form fields: light surface, 1px line, 48px minimum height, clear focus/error states. If Turnstile is unavailable in a preview, explain that inquiries cannot be sent, disable submission, and offer the verified phone/WhatsApp routes.
- Navigation: full-width fixed bar transparent at the top and ink-glass once the hero badge nears the header; opening the tablet/mobile menu gives the full-width bar and edge-to-edge, full-height dropdown a matching ink-glass surface without dividers. Use sharp-corner links in every menu state and a green hash-active link, collapse the wordmark and subtly scale the logo mark while open, keep LinkedIn in the desktop bar, and move it into the dropdown at tablet/mobile widths.
- Only make LinkedIn actionable when a verified profile URL is available; otherwise keep the brand mark visible without a placeholder destination.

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
