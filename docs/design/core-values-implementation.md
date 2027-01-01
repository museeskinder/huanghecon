# Core Values carousel implementation reference

## Purpose

This note translates the Core Values component in the Huang He Figma file into an implementation guide for the existing React application. It treats the three landing-page frames as responsive references and the prototype frames as interaction-state references. The detailed pose and motion contract below is the authoritative follow-up specification. This document does not change the UI or the site's global design tokens.

## Figma references

| Reference | Figma node | What it documents |
| --- | --- | --- |
| [Huang He - Desktop 1440](https://www.figma.com/design/LL5CUqUn19BUyIC0tgpyEr/Huang-He-Construction-and-Trade-%E2%80%94-Landing-Page?node-id=5-2) | `5-2` | Full desktop landing-page placement and wide carousel composition |
| [Huang He - Tablet 768](https://www.figma.com/design/LL5CUqUn19BUyIC0tgpyEr/Huang-He-Construction-and-Trade-%E2%80%94-Landing-Page?node-id=301-316) | `301-316` | Tablet placement and compact carousel composition |
| [Huang He - Mobile 390](https://www.figma.com/design/LL5CUqUn19BUyIC0tgpyEr/Huang-He-Construction-and-Trade-%E2%80%94-Landing-Page?node-id=6-357) | `6-357` | Mobile placement and compact carousel composition |
| [Core Values - Prototype](https://www.figma.com/design/LL5CUqUn19BUyIC0tgpyEr/Huang-He-Construction-and-Trade-%E2%80%94-Landing-Page?node-id=154-461) | `154-461` | Seven sequential desktop carousel states |
| [Core Value - Mobile Prototype](https://www.figma.com/design/LL5CUqUn19BUyIC0tgpyEr/Huang-He-Construction-and-Trade-%E2%80%94-Landing-Page?node-id=263-3118) | `263-3118` | Seven sequential mobile carousel states |

The landing-page frames place the section after Projects and before the client-logo area. The prototype frames are state references for that single section; they are not additional page sections.

## What the references show

- A full-width charcoal section with a centered `Our commitment` label and `Core Values` heading.
- A layered carousel stage: the active value is in the foreground, with neighboring value cards receding behind it. The central card contains its ordinal, title, and short description.
- A large active position below the cards (`01` and `of 7`), followed by previous/next arrow controls and seven progress dots. The active dot is a short white pill; inactive dots are subdued.
- The desktop prototype fans more surrounding cards into view. The 768px and 390px frames use a tighter presentation centered on the active card and its previous/next neighbors.
- At every viewport, the prototype orders the carousel content as cards, current position, then arrow/dot controls. The readout and controls stay beneath the card cluster inside the same dark stage.
- The prototype contains states `01` through `07`. The endpoint previews are visually adjacent (`01` shows `07`; `07` shows `01`), but navigation itself is bounded and does not wrap.
- The card surfaces remain low-contrast charcoal against the near-black section; white text and the green brand accent are used sparingly. Preserve Manrope and the palette in [DESIGN.md](../../DESIGN.md).
- Each card uses its own subtle dark-glass surface: `rgba(26, 26, 26, 0.69)`, a `1.4px` backdrop blur, a 22px radius, and an inset dark stroke. Keep the card text opaque; the card, not the carousel stage, owns the backdrop blur.

## Content source and copy differences

Use the shared `coreValues` data as the canonical source: [core-values.ts](../../packages/shared/src/content/core-values.ts). It contains, in order, Quality, Safety, Integrity, Reliability, Teamwork, Accountability, and Continuous Improvement.

The supplied motion spec explicitly calls the seventh display title `Improvement`; use that as a carousel presentation label without changing the shared data model's `Continuous Improvement` title. The prototype also uses shorter descriptions in places. Preserve the existing approved descriptions rather than silently replacing them with shortened copy, and size the active card to accommodate them without truncation. Shared data remains the source of truth for both desktop and mobile.

## Implementation plan

### Component structure

Keep the section inside the existing `#commitment` region. Prefer extracting the current carousel markup into a focused `CoreValuesCarousel` component while leaving content in the shared package:

1. A semantic section header with the commitment label and `Core Values` heading.
2. A carousel stage with cards, followed by the position readout and previous/next controls with a seven-position, non-interactive progress indicator.

Use one `activeIndex` state in the range `0..6`. Previous and next move by one state but stop at the ends; do not wrap navigation, autoplay, add swipe, or make the progress marks interactive. At states 01 and 07, the outer mobile preview may still show the opposite-end value as a visual-only neighbor.

### Responsive presentation

| Viewport reference | Pose set and presentation |
| --- | --- |
| Desktop, 1440px | Use the desktop pose table below in a `1347 x 768` reference stage. Keep the selected card at the top of the arc, with the supplied overlap and Figma stacking order. |
| Tablet, 768px | The prompt supplies no separate tablet poses. Use the compact/mobile pose table in its `768 x 623` reference stage. |
| Mobile, 390px | Use the same compact/mobile poses, scaled uniformly to the available stage width. Preserve the active card, both adjacent visual previews, and the controls below the card cluster inside the stage without page-level horizontal overflow. |

The pose tables are stage coordinates, not viewport coordinates. Let `s = availableStageWidth / referenceStageWidth`; scale x, y, card width, card height, and stage height by the same `s`. This keeps the overlap and card aspect ratio intact. The card remains `300 x 183` within either reference stage and does not change size during a state transition; responsive scaling is a layout operation, not carousel motion. Keep the active card above its previews and clip the stage.

Scale the card number, heading, and description from reference sizes of 16px, 30px, and 14px using the same stage scale. Preserve minimum sizes of 9px, 13px, and 9px at the 390px reference; below that, let them scale down with the stage to minimums of 7px, 10px, and 7px so the full copy fits. Keep a 32px gap between the heading and card stage.

Place the heading before the stage. Inside the stage, keep the card cluster first, then the current-position readout, then the arrow/dot controls at every viewport. Place the readout and controls in the clear lower stage area, with enough separation from the lowest visible card in every state. Keep the existing stage height and avoid adding a separate footer below it; this preserves the Figma order without pushing the carousel controls farther down the page.

## Authoritative state and motion contract

### State and controls

- Initial state is `01 Quality`; the order is Quality, Safety, Integrity, Reliability, Teamwork, Accountability, Improvement.
- Next advances one state and is disabled at 07. Previous goes back one state and is disabled at 01.
- Keep the two-digit current number, anchored `of 7` label, and seven-position dot/line indicator. The active line is 25px wide for states 01-06 and 16px for state 07.
- The dots are a visual selector only: no click or keyboard action. Update the active line/dot position with the state.
- The 01 left preview (`Improvement`) and 07 right preview (`Quality`) are visual context only; neither enables navigation past an endpoint.

### Desktop poses

Reference stage: `1347 x 768`. Every card is `300 x 183`. Coordinates are each card's top-left relative to the stage. Columns are in value order: Quality, Safety, Integrity, Reliability, Teamwork, Accountability, Improvement. `*` means hidden in that pose.

| State | Quality | Safety | Integrity | Reliability | Teamwork | Accountability | Improvement |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | 523,43 | 760,78 | 879,206 | 973,421* | 160,275 | 160,158 | 300,80 |
| 02 | 308,83 | 568,24 | 837,82 | 973,196 | 949,462* | 174,311 | 174,183 |
| 03 | 165,218 | 270,91 | 539,13 | 808,114 | 973,260 | 981,506* | 165,341 |
| 04 | 973,492* | 180,221 | 282,91 | 544,14 | 813,91 | 932,214 | 180,354 |
| 05 | 973,492* | 159,342 | 159,214 | 285,91 | 523,0 | 805,91 | 963,235 |
| 06 | 901,254 | 1036,525* | 146,365 | 146,241 | 285,113 | 539,12 | 796,112 |
| 07 | 805,116 | 902,249 | 986,511* | 168,365 | 168,241 | 273,116 | 523,31 |

Use the table as authored, not as a uniform horizontal track. For example, on 01 -> 02, Safety moves up and left toward center while Quality moves down and left. Keep the supplied stacking order where cards overlap; the selected card is at the top of the arc. Do not rotate cards.

### Compact/mobile poses

Reference stage: `768 x 623`. Show only the left preview, raised center card, and right preview. Each card is `300 x 183` in reference coordinates. The 768px frame uses this compact pose set because no tablet-specific pose table was supplied.

| State | Left preview (x,y) | Center card (x,y) | Right preview (x,y) |
| --- | --- | --- | --- |
| 01 | Improvement 34,159 | Quality 243,91 | Safety 436,159 |
| 02 | Quality 34,159 | Safety 234,83 | Integrity 452,159 |
| 03 | Safety 34,159 | Integrity 234,84 | Reliability 452,159 |
| 04 | Integrity 34,159 | Reliability 234,83 | Teamwork 452,159 |
| 05 | Reliability 34,159 | Teamwork 234,84 | Accountability 452,159 |
| 06 | Teamwork 34,159 | Accountability 234,83 | Improvement 454,159 |
| 07 | Accountability 36,159 | Improvement 235,83 | Quality 452,159 |

On Next, the right preview moves up and left into center, and the old center moves down and left into the left preview. The unmatched preview fades; it does not travel in from or out to offscreen. Previous uses the same poses in reverse. The end previews remain visual-only.

### Transition behavior

- Every forward/backward transition is 400ms with `cubic-bezier(0.42, 0, 0.58, 1)`. Do not use spring, bounce, or stagger.
- Key each rendered card by its stable value identity, never by its slot or `activeIndex`. Build old and destination poses by value so matching cards move from their actual current coordinates to their new coordinates.
- For a value visible in both states, animate only its x/y transform and opacity as indicated by its poses. Keep card dimensions and rotation constant during the transition.
- A value entering visibility fades in at its destination pose; a value leaving visibility fades out in its source pose. Do not animate unmatched cards across the stage or from offscreen.
- Do not slide or crossfade the full panel. Keep all card positions and the counter/pagination on the same 400ms timeline, with no separate delays.
- Keep `of 7` anchored. Crossfade only the changing two-digit numeral; do not use an odometer. Move the active line and dots to the destination position on the same timing curve. Transition the active line to 16px for state 07.
- With `prefers-reduced-motion: reduce`, apply destination poses and indicator values immediately, without travel.

CSS transforms and opacity are sufficient for this motion; use the existing stack rather than adding a dependency just for interpolation. If transitions are interrupted, retarget from the currently rendered transforms rather than queuing stale states.

### State, accessibility, and motion

- Use native arrow buttons with clear `Previous core value` / `Next core value` names and the actual `disabled` state at the ends. Keep the dot/line indicator non-interactive and decorative; the current number and active value provide the state for assistive technology.
- Keep decorative preview cards out of the accessibility tree. Announce the active value and position once, without making every preview description live content.
- Preserve keyboard operation and a visible focus indicator.
- Preserve `prefers-reduced-motion` behavior as specified above. The user-supplied 400ms timing/easing is authoritative for implementation; it supersedes the earlier note that timing was unverified.

## Current implementation

The section is implemented by `CoreValuesCarousel` in [App.tsx](../../apps/web/src/App.tsx), with its layout and transitions in [styles.css](../../apps/web/src/styles.css). It uses the shared value data and preserves the canonical description for Continuous Improvement while displaying that card as `Improvement`.

The carousel uses the desktop pose table above and the compact pose table at tablet and mobile widths. Cards keep stable value keys; the selected card is foregrounded while neighboring cards recede. Each visible card has the Figma dark-glass fill, inset stroke, blur, and shadow, with opaque text and no card-wide opacity fade. Previous and next navigation is bounded, endpoint buttons are disabled, and the progress marks are non-interactive. At every breakpoint, the position and controls follow the card cluster inside the lower part of the stage. Responsive coordinates and card dimensions scale uniformly with the available stage width.

## Acceptance checklist

- At desktop, verify the supplied stage poses and stack order at 01 -> 02, 03 -> 04, and 06 -> 07, both forward and backward.
- At the compact/mobile layout, verify the same three transitions in both directions at 768px and 390px, with uniform stage scaling and no horizontal page overflow.
- At desktop, tablet, and mobile widths, verify the order is card cluster, current position, then arrows/dots, all inside the stage; confirm the controls remain separated from the lowest visible card in each state.
- Previous is disabled at 01 and Next is disabled at 07; end previews remain visible but cannot advance navigation.
- Card identity is stable through movement; matching cards travel on the specified curve while unmatched cards fade without flying.
- The number, anchored `of 7`, and dot/line indicator update together; no odometer, clickable dots, autoplay, swipe, wraparound, or panel-wide transition is present.
- The active card remains the clear reading focus, including for the longer canonical descriptions.
- Keyboard focus, end-state semantics, and reduced-motion behavior work without autoplay.
- Section order remains Projects -> Core Values -> client identity content.
