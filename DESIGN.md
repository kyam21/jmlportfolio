---
name: JML Portfolio
description: A white-mask circuit board where every claim is a placed, labeled, connected component.
colors:
  bench: "#e9ebe8"
  mask: "#f6f7f5"
  mask-raised: "#fbfcfa"
  ink: "#141414"
  ink-soft: "#3f4440"
  ink-faint: "#5b615c"
  rule: "#cfd3cd"
  gold: "#c9a227"
  gold-deep: "#8a6d12"
  gold-wash: "#f3ead0"
  copper: "#b8733a"
  led: "#22a35a"
  led-off: "#c4c8c3"
typography:
  display:
    fontFamily: "Barlow Condensed, Bahnschrift, Arial Narrow, sans-serif"
    fontSize: "clamp(3.25rem, 5.6vw, 4.875rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Barlow Condensed, Bahnschrift, Arial Narrow, sans-serif"
    fontSize: "clamp(2rem, 3.6vw, 2.75rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.01em"
  title:
    fontFamily: "Barlow Condensed, Bahnschrift, Arial Narrow, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 700
    lineHeight: 1.05
  role:
    fontFamily: "Barlow Condensed, Bahnschrift, Arial Narrow, sans-serif"
    fontSize: "clamp(1.25rem, 1.9vw, 1.5rem)"
    fontWeight: 700
    lineHeight: 1.1
  figure:
    fontFamily: "Barlow Condensed, Bahnschrift, Arial Narrow, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    fontFeature: "tnum"
  lede:
    fontFamily: "Barlow, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.6vw, 1.3125rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Barlow, Segoe UI, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "tnum"
  label:
    fontFamily: "Barlow Condensed, Bahnschrift, Arial Narrow, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    letterSpacing: "0.06em"
  designator:
    fontFamily: "Barlow Condensed, Bahnschrift, Arial Narrow, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.1em"
rounded:
  designator: "3px"
  pad: "4px"
  part: "6px"
  dialog: "14px"
  board: "22px"
spacing:
  u: "8px"
  board-pad: "clamp(20px, 4.5vw, 72px)"
  section-gap: "clamp(72px, 9vw, 128px)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.mask}"
    rounded: "{rounded.part}"
    padding: "12px 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "#2c302d"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.part}"
    padding: "12px 22px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.gold-wash}"
  designator:
    textColor: "{colors.ink}"
    typography: "{typography.designator}"
    rounded: "{rounded.designator}"
    padding: "4px 6px 3px"
  status-line:
    backgroundColor: "{colors.mask-raised}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pad}"
    padding: "7px 12px"
  nav-pad:
    textColor: "{colors.ink}"
    rounded: "{rounded.part}"
    padding: "8px 12px"
  nav-pad-hover:
    backgroundColor: "{colors.gold-wash}"
  skill-pad:
    backgroundColor: "{colors.mask}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pad}"
    padding: "6px 10px"
    height: "36px"
  skill-pad-lit:
    backgroundColor: "{colors.gold-wash}"
    textColor: "{colors.ink}"
  skill-pad-pressed:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.mask}"
  credential-component:
    backgroundColor: "{colors.mask-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.part}"
    padding: "16px 16px 14px"
  part:
    backgroundColor: "{colors.mask-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.part}"
    padding: "18px 20px 20px"
  badge:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.mask}"
    rounded: "{rounded.designator}"
    padding: "3px 8px"
---

# Design System: JML Portfolio

## Overview

**Creative North Star: "The Populated Board"**

The page is a printed circuit board seen from above: a white solder-mask board sits on a pale bench, corner mounting holes pin it down, and every claim (a role, a credential, a project) is a placed component with a silkscreen designator. Proof reads as engineering because it is drawn as hardware: outlined bodies, gold pads, copper traces, and one green status LED that means "live".

The board has one axis. A copper bus runs down its left edge and every section heading taps off it in order, so the eye travels the same path the current does. One scale move carries the page (the name, in condensed silkscreen caps); everything else stays disciplined, small, uppercase and labeled. Depth comes from stacked layers and outlines, never from soft shadows. Unlit and unpopulated states are drawn on purpose, so absence looks designed rather than broken.

It refuses the monochrome Arial dev-portfolio template with slogan headings, and its dark neon "hacker" opposite. It also refuses flashy, gimmicky motion and corporate stiffness.

**Key Characteristics:**
- White mask on bench grey, black silkscreen ink for all type and outlines.
- Gold marks pads and every interactive affordance; it never carries text.
- One green LED, reserved for live state.
- Designators (U, C, J) on every placed component, numbered across the page.
- A left-edge copper bus with a trace tap into each section heading.
- Raised state = lift, ink outline layer, energised trace, lit LED.

## Colors

A near-neutral board palette with two metals and one signal: ink does the reading, gold does the touching, copper does the connecting, green does the telling.

### Primary
- **Silkscreen Ink** (#141414): All type, component outlines, designator boxes, primary buttons, the pressed skill pad, badges, focus rings.
- **ENIG Gold** (#c9a227): Pads, pins, mounting-hole rings, fiducial, section-heading pad, link underlines, static skill bullets. Graphics only.
- **Deep Gold** (#8a6d12): Gold where it sits next to text and needs contrast: list-bullet rings, the disclosure marker.
- **Lit Pad** (#f3ead0): Fill for hovered buttons and nav pads, lit skill pads, copied state, text selection.

### Secondary
- **Copper Trace** (#b8733a): The left-edge bus (40% opacity), heading taps (55%), and the per-part trace stub (35% at rest, full when energised).

### Tertiary
- **Status LED** (#22a35a): Availability, the current nav section, credential "verified" lights, the lit corner LED of a raised part, lit and pressed skill pads. Nothing decorative.
- **Dark LED** (#c4c8c3): The same LEDs unlit.

### Neutral
- **Bench** (#e9ebe8): Page background around the board; also the inside of mounting holes and the translucent sticky top bar.
- **Solder Mask** (#f6f7f5): The board surface, dialog surface, resting skill pads.
- **Component Body** (#fbfcfa): Raised bodies on the board: credential components, parts, the job card, skill bus, status line, portrait frame, contact card.
- **Ink Soft** (#3f4440): Secondary text, meta lines, ledes, captions (9.6:1 on mask).
- **Ink Faint** (#5b615c): Tertiary labels: bus group labels, spec captions, notes (6.1:1 on mask).
- **Board Rule** (#cfd3cd): Board outline, internal dividers, resting pad borders, spec table rules, dashed disclosure border.

### Named Rules
**The Silkscreen Rule.** Ink carries every word. Gold is a pad, a pin or an underline, never a text color; where gold must sit beside text, use Deep Gold.

**The One LED Rule.** Green means live: available, current, verified, selected. If it is not a state, it is not green.

**The Drawn Dark Rule.** Every LED has a drawn unlit state (Dark LED with an inset ink ring), and a missing photo becomes an unpopulated footprint, never an empty box.

## Typography

**Display / Label Font:** Barlow Condensed (700, self-hosted; fallbacks Bahnschrift, Arial Narrow). The silkscreen voice: condensed, bold, mostly uppercase, letter-spaced at small sizes.
**Body Font:** Barlow (400 and 700, self-hosted; fallbacks Segoe UI, system-ui). Plain reading text, buttons and links. Tabular numerals are on for the whole body.

### Hierarchy
- **Display** (700, clamp(3.25rem, 5.6vw, 4.875rem), 0.92, -0.01em, uppercase, balanced): The name. The page's one dominant scale move.
- **Headline** (700, clamp(2rem, 3.6vw, 2.75rem), 1, 0.01em, uppercase): Section titles, each tapped by the copper bus. The credentials title steps down to clamp(1.5rem, 2.4vw, 1.875rem) to keep the band in the first viewport. The contact card and dialog heads use the same voice at clamp(2.25rem, 4.6vw, 3.75rem) and clamp(2rem, 4vw, 3rem).
- **Title** (700, 1.625rem, 1.05): Part names; the featured part goes to 2.25rem; credential and job titles sit at 1.25rem and 1.75rem.
- **Role** (700, clamp(1.25rem, 1.9vw, 1.5rem), 1.1, sentence case): The three role lines, stacked in priority order.
- **Figure** (700 condensed, 1.375rem, tabular, right-aligned): Measured results in spec tables.
- **Lede** (400, clamp(1.125rem, 1.6vw, 1.3125rem), 1.5, max 38ch, Ink Soft): The one-line hero summary.
- **Body** (400, 1.0625rem, 1.6; 1rem under 640px): Reading text, measures held at 62 to 68ch.
- **Label** (700 condensed, 0.875 to 1rem, 0.06 to 0.1em, uppercase): Nav pads, status line, meta lines, dates, captions, bus group labels.
- **Designator** (700 condensed, 0.8125rem, 1, 0.1em, boxed): U1, C3, J1 reference marks.

### Named Rules
**The One Scale Move Rule.** Only the name is display-sized. Every other heading stays at headline size or below so the name owns the first viewport.

## Layout

The board is a single centred panel (max 1320px) with 14px top margin on desktop (10px plus 8px side margin on phones), padded by board-pad (clamp(20px, 4.5vw, 72px)) and offset 28px extra on the left to make room for the bus. Sections are separated by section-gap (clamp(72px, 9vw, 128px)); the credentials band is pulled up to 30px under the hero so all five components land in a 1440x900 first viewport. The base module is 8px.

- **Hero:** two columns, copy plus a 240 to 290px portrait column.
- **Credentials:** five equal columns, three at 1180px, one under 640px.
- **Projects bench:** a 250px sticky skill bus beside a two-column parts grid; featured and wide parts span both columns as internal two-column splits.
- **Experience:** one job card, duties beside tags at 1.6fr / 1fr, stacking at 1020px.
- **Breakpoints:** 1180px (credential columns), 1020px (bench and job stack), 860px (menu toggle, single-column hero, declared collapse order: status, name, roles, CTAs, then credentials, then portrait), 640px (single columns everywhere, full-screen dialog, smaller holes, no fiducial).

### Named Rules
**The Copper Bus Rule.** One trace runs down the board's left edge, and every section title taps it with a short copper stub ending in a gold pad. Never add a second axis or a heading ornament that competes with the tap.

## Elevation & Depth

Flat board, layered components. Depth is drawn with outlines and offsets: component bodies are a lighter tone (Component Body on Solder Mask) inside 1.5px ink outlines, and a raised component gains a second ink outline floating 3px outside its border. There are no blurred drop shadows anywhere.

**Shadow Vocabulary:**
- `inset 0 1px 0 #fff`: a one-pixel highlight on the board's top edge.
- `0 0 0 3px rgba(34, 163, 90, .18)`: the halo ring of a lit LED.
- `inset 0 0 0 1.5px rgba(20, 20, 20, .25)`: the rim of an unlit LED.
- `0 0 0 6px var(--mask), 0 0 0 7px var(--rule)`: the fiducial's clearance ring.
- `0 0 0 3px var(--mask-raised)`: clearance around a part's corner LED.

### Named Rules
**The Raised Layer Rule.** A component rises by lifting 3px, adding a 1.5px ink outline at 3px offset, energising its copper trace (35% to full, 28 to 44px) and lighting its LED. Rings may only be spread rings; never blur.

## Shapes

Tight, machined corners on everything placed on the board: 3px for designators, chips and badges; 4px for pads (skills, tags, status line); 6px for bodies, buttons and frames. Only the containers soften: 14px for the dialog, 22px for the board (16px on phones). Borders are 1.5px ink on components, 1.5px Board Rule on resting pads and dividers, 2px on buttons, frames and the contact card. Circles are reserved for mounting holes (26px, 5px gold ring), the fiducial and bullet rings. Pins are drawn as gold repeating-gradient strips along a component's edge (credential components, portrait connector, chip sides, footprint pads); they are contracted PCB vocabulary, not surface decoration.

## Components

### Buttons
Solid, square-shouldered, unmistakable. 48px minimum height (40px small), 12px 22px padding, 2px ink border, 6px corners, Barlow 700 at 1rem. Primary is ink with mask text and a lighter ink on hover; secondary is outlined and fills with Lit Pad on hover. Active presses down 1px. A file note (PDF size) rides inside in 400 weight at 78% opacity.

### Links
Inherit ink, carry a 2px gold underline at 3px offset that turns ink on hover. Text-link buttons share the same treatment at 700.

### Designators
Boxed condensed caps (1.5px current-color border, 3px corners) that name every placed component: U1 to U3 roles, C1 to C5 credentials, J1 portrait connector, U4 to U10 projects. Numbering is continuous across the page.

### Navigation
A sticky translucent bench bar with blur and a rule underneath. The brand is a small ink chip with a gold dot. Nav links are condensed uppercase pads with an LED; the LED of the current section lights green; hover fills Lit Pad. Under 860px the links collapse behind an outlined menu toggle into a full-width column of 48px pads.

### Status Line
A boxed label (1.5px ink border, 4px corners, Component Body) with a lit LED, carrying availability and location. It is content, not a kicker.

### Credential Component
Component Body, 1.5px ink outline, 6px corners: designator and LED in the head, title, issuer meta in Ink Soft, a verify link with an external-link icon, and a gold pin strip along the bottom edge.

### Skill Pad (signature control)
A toggle pad (36px min, 1.5px Board Rule border, 4px corners) with a small square LED. Hover sharpens the border to ink. When a project is hovered or focused, the pads of the skills it uses go Lit (Lit Pad fill, ink border, green LED). A pressed pad inverts to ink with mask text and filters the parts: matching parts rise, the others recede.

### Part (project card)
Component Body, 1.5px ink outline, 6px corners, a photo or unpopulated footprint on top (220px; contained on white for diagrams), body below with designator title, uppercase meta line, copy, and a stretched "Open project" link so the whole part opens the dialog. A dark corner LED and a dim copper stub on the left edge wait at rest; hover, focus-within or a skill match apply the Raised Layer. Focus draws an inset 3px ink ring on the stretched link.

### Unpopulated Footprint
The empty state for projects without a photo: a dotted rule grid, a dashed 84px footprint with gold pad columns, and a condensed caption naming what would sit there.

### Spec Table
Rule-separated rows, Ink Soft labels left, condensed tabular figures right, with an uppercase Ink Faint caption.

### Project Dialog
Mask surface, 2px ink border, 14px corners, sticky bar with the designator and 44px icon buttons (prev, next, close), a two-column gallery on white mats, and evidence links as outlined rows that fill Lit Pad on hover. Full-screen and borderless under 640px. Opens with a 14px rise over 0.35s.

## Do's and Don'ts

### Do:
- **Do** set every word in Silkscreen Ink (#141414), Ink Soft (#3f4440) or Ink Faint (#5b615c), never lighter.
- **Do** give every new placed component a designator that continues the existing numbering (next free U is U11, next C is C6).
- **Do** tap every new section title off the copper bus with the existing stub and gold pad.
- **Do** draw unlit LEDs (#c4c8c3) and unpopulated footprints rather than hiding absent states.
- **Do** raise components with the 3px lift plus a 1.5px ink outline at 3px offset.
- **Do** keep the motion vocabulary to trace-draw and LED steps on load, 0.2 to 0.35s eases on cubic-bezier(.16, 1, .3, 1), and switch it all off under reduced motion.

### Don't:
- **Don't** use gold (#c9a227) as a text color.
- **Don't** use the green LED (#22a35a) for anything that is not a live state.
- **Don't** add blurred drop shadows or hard offset shadows; depth is outlines and tone.
- **Don't** put a second display-size element on the page; the name is the only one.
- **Don't** add eyebrows or kickers above section titles; the bus tap is the only heading ornament.
- **Don't** drift toward a dark or neon "hacker" theme, slogan headings, or a monochrome Arial template.
- **Don't** use repeating gold stripes except as pins or pads attached to a component edge.
