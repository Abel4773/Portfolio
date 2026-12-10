---
name: Abel Habtu
description: The trance and the work. A black-and-white hypnosis gag that snaps the visitor into the evidence.
colors:
  tz-black: "#0b0b0c"
  tz-white: "#f3f3f1"
  trance: "#2a1bff"
  indigo: "#120a6b"
  lime: "#d8ff3a"
  lime-hover: "#e6ff7a"
  ink: "#0d0a26"
  ink-2: "#3d3868"
  ink-3: "#5c5785"
  lilac: "#f1eeff"
  lilac-2: "#e2ddff"
  lilac-3: "#cfc7ff"
  on-trance-2: "#c9c3ff"
  rule: "rgba(13, 10, 38, 0.14)"
  rule-strong: "rgba(13, 10, 38, 0.32)"
typography:
  display:
    fontFamily: "'Bricolage Grotesque Variable', 'Hanken Grotesk Variable', sans-serif"
    fontSize: "clamp(3.3rem, 0.8rem + 8vw, 7.6rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 82, 'opsz' 96"
  headline:
    fontFamily: "'Bricolage Grotesque Variable', 'Hanken Grotesk Variable', sans-serif"
    fontSize: "clamp(2.6rem, 1.8rem + 3.6vw, 5.2rem)"
    fontWeight: 750
    lineHeight: 1.02
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 100, 'opsz' 96"
  headline-xl:
    fontFamily: "'Bricolage Grotesque Variable', 'Hanken Grotesk Variable', sans-serif"
    fontSize: "clamp(3rem, 1.6rem + 6vw, 6rem)"
    fontWeight: 750
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  title:
    fontFamily: "'Bricolage Grotesque Variable', 'Hanken Grotesk Variable', sans-serif"
    fontSize: "clamp(2rem, 1.6rem + 1.9vw, 3.3rem)"
    fontWeight: 750
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  callout:
    fontFamily: "'Bricolage Grotesque Variable', 'Hanken Grotesk Variable', sans-serif"
    fontSize: "clamp(1.5rem, 1.3rem + 0.9vw, 2.1rem)"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 92, 'opsz' 48"
  lede:
    fontFamily: "'Hanken Grotesk Variable', system-ui, sans-serif"
    fontSize: "clamp(1.2rem, 1.1rem + 0.45vw, 1.45rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "'Hanken Grotesk Variable', system-ui, sans-serif"
    fontSize: "clamp(1rem, 0.96rem + 0.2vw, 1.125rem)"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "'tnum'"
  small:
    fontFamily: "'Hanken Grotesk Variable', system-ui, sans-serif"
    fontSize: "clamp(0.84rem, 0.82rem + 0.1vw, 0.9rem)"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "'Hanken Grotesk Variable', system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 800
    lineHeight: 1.3
    letterSpacing: "0em"
rounded:
  xs: "6px"
  sm: "10px"
  md: "14px"
  lg: "22.4px"
  pill: "999px"
spacing:
  "1": "0.25rem"
  "2": "0.5rem"
  "3": "0.75rem"
  "4": "1rem"
  "5": "1.5rem"
  "6": "2rem"
  "7": "3rem"
  "8": "4.5rem"
  "9": "7rem"
  gutter: "clamp(1.25rem, 4vw, 3.5rem)"
components:
  button-lime:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.75em 1.35em"
    height: "3rem"
  button-lime-hover:
    backgroundColor: "{colors.lime-hover}"
    textColor: "{colors.ink}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.lilac}"
    rounded: "{rounded.pill}"
    padding: "0.75em 1.35em"
    height: "3rem"
  button-ink-hover:
    backgroundColor: "{colors.trance}"
    textColor: "{colors.lilac}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.75em 1.35em"
    height: "3rem"
  button-outline-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.lilac}"
  button-ghost-light:
    backgroundColor: "transparent"
    textColor: "{colors.lilac}"
    rounded: "{rounded.pill}"
    padding: "0.75em 1.35em"
    height: "3rem"
  chip-control:
    textColor: "{colors.lilac}"
    rounded: "{rounded.pill}"
    padding: "0.5em 0.95em"
  sitebar-pill:
    backgroundColor: "{colors.lilac}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.3rem"
  sitebar-link-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.lilac}"
    rounded: "{rounded.pill}"
    padding: "0.4em 0.95em"
  suggestion-panel:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.lilac}"
    rounded: "{rounded.lg}"
    padding: "clamp(1.25rem, 3vw, 2.25rem)"
  suggestion-badge:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.3em 0.75em"
  segmented-option-active:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.5em 1em"
    height: "2.5rem"
  segmented-option-active-light:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.lilac}"
    rounded: "{rounded.pill}"
    padding: "0.5em 1em"
    height: "2.5rem"
  pill-pass:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.1em 0.6em"
  pill-partial:
    backgroundColor: "{colors.lilac-3}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.1em 0.6em"
  pill-open:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    padding: "0.1em 0.6em"
  work-row-arrow:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "2.5rem"
  work-row-arrow-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.lime}"
---

# Design System: Abel Habtu

## Overview

**Creative North Star: "The Trance and the Work"**

The site runs in two states. The trance is the landing only: a Twilight Zone black-and-white rotating spiral, a silver pocket watch, and one black-outlined acid-lime command chanted at enormous scale. It is a joke, not a lesson; there is no debrief. The debrief is daylight: a pale lilac ground, near-black ink type, ultramarine structure, and the same lime demoted to a highlighter pen on the findings. Everything the visitor reads after the landing lives in daylight; the trance comes back only where there is something to do (the interactive "suggestion" panels) and at the closing wake-up call.

Density is editorial rather than dashboard: wide variable-width Bricolage Grotesque headlines over a quiet Hanken Grotesk body held to readable measures, sections divided by heavy ink rules instead of boxed into cards. The world's own ornaments are the spiral (as the landing field, the logo mark and the contact backdrop) and the swinging pocket watch; nothing else decorates. Numbers are tabular everywhere because the evidence is the point.

The system's one firm visual refusal, set by the direction contract and kept by the build: no name-plus-card-grid portfolio. Work is a ruled list of findings, not a wall of thumbnails.

**Key Characteristics:**
- Two grounds, one switch: indigo/ultramarine/ink for trance and interaction, lilac for reading.
- Acid lime is a command colour and a highlighter, never a decorative fill.
- Variable-width display type used expressively (the chant's Ds widen and thicken one by one).
- Ruled, not boxed: 2px ink rules carry section structure.
- Everything you press is a full pill.
- Every looping motion has a pause, and reduced motion removes it entirely.

## Colors

A saturated ultramarine-and-ink night against a cool lilac day, cut by a single acid lime.

### Primary
- **Trance Ultramarine** (trance): The structural blue. The spiral's bright arm, the About section ground, the scrollbar thumb, text caret, list markers, back links, meta labels and rules on project heroes, data bars and positive coefficient bars, and the ink button's hover. On lilac it is the "awake" accent for structure; it is never a body-text colour for paragraphs.
- **Deep Indigo** (indigo): The trance field itself: the landing ground, the spiral's dark arm, and the radial vignette that calms the centre behind the command.

### Secondary
- **Acid Lime** (lime): The command. On dark grounds it may be type (the chanted command, the contact email, live slider readouts, significant-result scores). On lilac it is only ever a fill behind ink: the primary button, the highlighter underlay on bold findings, pass pills, the "Try it" badge, text selection and the focus ring. It also colours the pocket watch's case and hands.
- **Lime Hover** (lime-hover): The lifted state of the lime button only.

### Neutral
- **Ink** (ink): Primary type on lilac, the suggestion panels, the contact/wake section ground, the ink button, active nav and segmented states, and 2px section rules.
- **Ink Two** (ink-2): Secondary paragraphs, ledes, finding text and list items on lilac.
- **Ink Three** (ink-3): Tertiary metadata, figure captions, axis ticks, negative coefficient bars and the open-status pill border. The quietest legible text on lilac.
- **Lilac Day** (lilac): The awake page ground and the primary type colour on every dark ground.
- **Lilac Two** (lilac-2): Recessed lilac: the next-project band, photo placeholders, light segmented track, bar tracks, the scrollbar track.
- **Lilac Three** (lilac-3): Data fill: histogram bars, partial pills, the watch chain, heat bars.
- **Trance Mist** (on-trance-2): Secondary type on indigo, ultramarine and ink grounds (who-line, ledes, notes, legends, inactive segmented options).
- **Rule** (rule) and **Strong Rule** (rule-strong): Ink at 14% and 32% for hairline table rows and between list rows respectively.

### Named Rules
**The Command Rule.** Lime is for the command and the evidence. On lilac it never carries text; it sits behind ink as a fill or highlighter. If a lime element is not something to press or a finding to notice, it is the wrong colour.

**The Two States Rule.** Dark grounds (indigo, trance, ink) mean trance or interaction; lilac means reading. A new reading surface goes on lilac; a new interactive demo goes in an ink suggestion panel.

## Typography

**Display Font:** Bricolage Grotesque Variable (with Hanken Grotesk Variable, sans-serif)
**Body Font:** Hanken Grotesk Variable (with system-ui, sans-serif)

**Character:** Bricolage is set heavy (650 to 800), tight, and plays its width axis: compressed for the uppercase command, full width for headings, slightly narrowed for ledes and callouts. Hanken is the calm, legible counterweight with tabular numerals switched on globally.

### Hierarchy
- **Display** (800, clamp 3.3rem to 7.6rem, line-height 0.95, uppercase, width 82): The landing command only. Lime with a 0.07em black outline (paint-order stroke) over the black-and-white spiral, 14ch max, breathing slowly. The five Ds of BADDDDD grow in width, weight and scale.
- **Headline XL** (750, step 5, clamp 3rem to 6rem, tracking -0.04em): Project page titles and the wake-up heading.
- **Headline** (750, step 4, clamp 2.6rem to 5.2rem, line-height 1.02): Home section headings, kept to 13 to 15ch so they break into blocks. Also the next-project link and big score readouts.
- **Title** (750, step 3, clamp 2rem to 3.3rem, tracking -0.03em): Work-row project titles, chapter headings (sticky in the left column on desktop), toolkit heading, the contact email.
- **Callout** (650, step 2, width 92): Pull findings inside chapters and the project hero lede (500 weight there), 28 to 32ch.
- **Lede** (400, step 1, line-height 1.5): Section ledes in Hanken, 40 to 46ch. Step 1 Bricolage at 700 is also used for small sub-heads (tactics, archive items, facts).
- **Body** (400, step 0, line-height 1.6): Running text, held to a 68ch measure in chapters.
- **Small** (400, step -1, line-height 1.55): Meta lines, captions, table text, tactic bodies.
- **Label** (800, 0.78 to 0.82rem, sentence case): Badges, pills, status tags, legends and heat-map heads. Never uppercase, never tracked out.

### Named Rules
**The Width Axis Rule.** Emphasis in display type comes from the width and weight axes, not from colour or effects: the chant's final Ds each grow wider (width 78 plus 6 per letter), heavier (600 plus 50) and larger (plus 5%). Keep any new emphasis inside the variable axes.

**The Tabular Rule.** Numerals are tabular site-wide; right-align numeric table columns.

## Layout

A single centred container (1280px max) with a fluid gutter (1.25rem to 3.5rem). Sections stack full-bleed with alternating grounds: black-and-white trance, lilac work, ultramarine about, lilac toolkit, ink wake-up. Section padding is generous and asymmetric, usually 7rem top and 4.5rem bottom.

Content is laid out on uneven two-column grids rather than equal splits: person 0.8 to 1.2, toolkit 0.8 to 2, project chapters 0.75 to 2 with the chapter heading sticky at 6rem from the top. Work is a numbered list of full-width rows (title and meta, the one-line finding with its key number highlighted, a circular arrow). At 960px every two-column grid collapses to one column; at 680px three-column rows (availability, archive, photo pairs) stack; at 560px tables compact and the secondary nav link hides.

Spacing follows a nine-step scale from 0.25rem to 7rem; component gaps use steps 2 to 6, section padding steps 8 and 9.

**The Uneven Split Rule.** Section-level two-column layouts weight one side. Equal columns are kept for paired evidence only (photo pairs, before-and-after histograms, the archive list).

## Elevation & Depth

Mostly flat and tonal. Depth comes from ground changes (lilac to ultramarine to ink) and from heavy rules, not from stacked surfaces. Shadows exist in three places only, and all are soft, low and ink-tinted: the floating site bar pills (so they read over both the trance and daylight), the suggestion panel's long under-shadow, and the lime glow under the primary button on the trance. The portrait and pocket watch carry their own drop shadow because they hang over the field.

### Shadow Vocabulary
- **Float** (`0 14px 34px -18px rgba(13,10,38,0.45), 0 2px 6px rgba(13,10,38,0.08)`): The fixed site bar's name and link pills.
- **Panel** (`0 30px 60px -35px rgba(13,10,38,0.8)`): Under the ink suggestion panel on lilac.
- **Lime Glow** (`0 10px 30px -12px rgba(216,255,58,0.65)`): Under the lime button only.

**The Flat Daylight Rule.** On lilac, structure is drawn with rules; only floating navigation and interactive ink panels lift.

## Shapes

Two shape families coexist on purpose. Everything pressable is a full pill or circle (buttons, nav links, chips, segmented controls, pills, the circular work-row arrows, token buttons, slider thumbs). Containers are gently rounded rectangles: 14px for tables, photos and stat tiles, 1.6 times that (about 22px) for the suggestion panel, 10px for list items and stacked bars inside panels, 6px for heat-map cells. Sections and lists have no radius at all; they are divided by rules (2px ink for section and list tops, 1px strong rule between rows).

The spiral is the signature silhouette: a two-arm filled Archimedean band in a circle, used at three scales (full-bleed field, a half-off-screen backdrop at 50% opacity on the wake-up section, and a small 3-turn mark beside the name). The portrait is an arch: fully round top, 24px bottom corners.

## Components

### Buttons
Confident, round and lifted on hover.
- **Shape:** full pill, 2px border in the current colour, at least 3rem tall, 700 weight, icon at 1.1em with a 0.6em gap.
- **Lime (primary):** lime fill, ink text, lime glow; the trance's "Snap out of it" and other primary calls.
- **Ink:** ink fill, lilac text; hover turns ultramarine. Primary on lilac.
- **Outline:** transparent with ink border; hover fills ink.
- **Ghost light:** lilac outline on dark grounds; hover adds a 12% lilac wash.
- **Hover / Active:** lift 2px on hover, settle and scale to 0.98 on press, 0.25s on the shared ease-out.
- **Focus:** the global ring: 3px lime outline offset 3px with a 6px ink halo, so it reads on every ground.

### Chips
- **Motion control chip:** translucent ink (45%) with a 1.5px lilac border at 45%, lilac text, used for "Pause the spiral" on the trance. Hover deepens to 75%.
- **Status tag:** ultramarine outline pill after archive titles.
- **Result pills:** pass is lime, partial is lilac three, open is an ink-three outline; ink text throughout.

### Cards / Containers
- **Suggestion panel ("Try it"):** the one card in the system. Ink ground, lilac text, about 22px radius, fluid padding (1.25 to 2.25rem), panel shadow, a heading at step 2 with a lime "Try it" badge carrying a hand icon, and a live text readout below the interaction with lime emphasis. Each project page has exactly one.
- **Data table:** wrapped in a 14px-radius scroll container with a strong-rule border; ink 2px header rule, hairline row rules, right-aligned tabular numbers.
- **Stat tiles (inside panels):** 14px radius, 7% lilac wash; a significant result flips the tile to lime with ink text.

### Inputs / Fields
- **Segmented control:** a pill track (10% lilac wash on dark, lilac two on light) of pill options at least 2.5rem tall. Active is lime on dark panels, ink on light. Exposed as pressed toggle buttons.
- **Range slider:** 6px translucent lilac track, a lime thumb with a 3px ink ring; the label row carries a lime tabular readout.
- **Caret:** ultramarine.

### Navigation
- **Site bar:** fixed, transparent, with two floating lilac pills: the name with the small spiral mark (Bricolage 750) at left, and Work / About / Contact at right. Links are pills that fill ink on hover and when current. On narrow screens "About" hides.
- **Work rows:** full-width ruled rows; the circular arrow fills ink, turns lime and rotates -45 degrees on hover or focus.
- **Back link and next project:** an ultramarine "All work" link with a drawn arrow; a lilac-two band at the foot of each project with a step 4 "Next:" title and a 4rem circular arrow.

### Trance (signature)
Full-viewport black section: the rotating black-and-white spiral (14s linear per turn) with a small solid black eye at its centre, the silver pocket watch (2.6s, plus or minus 16 degrees) hanging from the top edge above 560px, the lime command shown from load with a short 0.7s entrance and then breathing. Under it a single intro line on a black pill and two buttons; every non-lime element on the spiral sits on solid black. Snapping out triggers a lilac circular reveal from the button, then scrolls to the work. A pause chip stops both spiral and watch; reduced motion shows everything still with no watch.

### Icons
One drawn set on a 24px grid with 2px round strokes in currentColor, sized relative to the text (1em to 1.1em).

## Do's and Don'ts

### Do:
- **Do** keep lime to commands, primary actions, highlighted findings, selection and focus (The Command Rule).
- **Do** put every new interactive demo in an ink suggestion panel with its "Try it" badge and a live text readout.
- **Do** highlight the one key number in a finding with the lime underlay (bottom 40% of the line), ink text on top.
- **Do** divide sections and lists with 2px ink rules and 1px strong rules between rows.
- **Do** make every pressable control a full pill or circle, at least 2.5rem tall (3rem for buttons).
- **Do** give any looping motion a visible pause control and remove it under reduced motion; use the shared ease-out `cubic-bezier(0.16, 1, 0.3, 1)` for transitions.
- **Do** use the drawn 24px stroke icon set for every icon.

### Don't:
- **Don't** set lime text on lilac; it fails contrast. Lime goes behind ink there.
- **Don't** lay work out as a thumbnail card grid; work is a ruled list of findings.
- **Don't** add ornaments beyond the spiral and the pocket watch.
- **Don't** use uppercase or letter-spaced labels; the only uppercase in the system is the induction command.
- **Don't** split section-level text and content 50/50; weight one column (The Uneven Split Rule).
- **Don't** lift reading surfaces with shadows; only the site bar, the suggestion panel and the lime button carry shadow.
