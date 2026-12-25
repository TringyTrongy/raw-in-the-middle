---
name: Raw in the Middle
description: One lump of vada batter on a banana leaf, a thumb, hot oil and a knife.
colors:
  banana-leaf: "#2f7a1f"
  leaf-ink: "#14240f"
  mustard: "#ffc928"
  white: "#ffffff"
  chilli: "#c42a14"
  chilli-deep: "#a11f0c"
  crust-ring: "#c07a26"
  track-rest: "#dfe6da"
  mustard-trough: "#fff1b8"
  cut-batter: "#fbf3df"
typography:
  display:
    fontFamily: "Modak, sans-serif"
    fontSize: "clamp(4rem, min(9.4vw, 14svh), 9rem)"
    fontWeight: 400
    lineHeight: 0.8
  headline:
    fontFamily: "Modak, sans-serif"
    fontSize: "clamp(3.2rem, 7vw, 6rem)"
    fontWeight: 400
    lineHeight: 0.92
  title:
    fontFamily: "Modak, sans-serif"
    fontSize: "2.3rem"
    fontWeight: 400
    lineHeight: 0.92
  question:
    fontFamily: "Modak, sans-serif"
    fontSize: "2.1rem"
    fontWeight: 400
    lineHeight: 0.92
  timer:
    fontFamily: "Modak, sans-serif"
    fontSize: "3.4rem"
    fontWeight: 400
    lineHeight: 1
    fontFeature: "\"tnum\""
  result-time:
    fontFamily: "Modak, sans-serif"
    fontSize: "2.8rem"
    fontWeight: 400
    lineHeight: 1
  button:
    fontFamily: "Modak, sans-serif"
    fontSize: "1.7rem"
    fontWeight: 400
    lineHeight: 1
  lead:
    fontFamily: "Mukta, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 500
    lineHeight: 1.5
  body:
    fontFamily: "Mukta, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
    lineHeight: 1.5
rounded:
  bar: "1rem"
  card: "1.6rem"
  pill: "2rem"
  round: "50%"
spacing:
  page-inset: "clamp(1.1rem, 3vw, 3rem)"
  section-block: "3.6rem"
  column-gap: "clamp(1.8rem, 4vw, 4.5rem)"
  five-gap: "1.4rem"
components:
  card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.leaf-ink}"
    rounded: "{rounded.card}"
    padding: "1.3rem 1.5rem 1.2rem"
    width: "min(23rem, calc(100vw - 2.2rem))"
  button-primary:
    backgroundColor: "{colors.chilli}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    height: "3.4rem"
    width: "100%"
  button-primary-hover:
    backgroundColor: "{colors.chilli-deep}"
  slider-track:
    backgroundColor: "{colors.track-rest}"
    rounded: "{rounded.bar}"
    height: "0.8rem"
  slider-thumb:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.round}"
    size: "2rem"
  result-bar:
    backgroundColor: "{colors.mustard-trough}"
    rounded: "{rounded.bar}"
    height: "0.8rem"
---

# Design System: Raw in the Middle

## Overview

**Creative North Star: "The vada is the page"**

The first screen is the food. A lump of batter lies on a banana leaf, goes into oil and is cut open, filling the whole stage. The name sits on it in mustard and one white card holds the controls. The words are first person, plain and a little cheeky.

Below the stage the page turns into flat bands: a mustard band comparing five shapes, then a white band explaining why. Surfaces are solid colour. All depth and texture belong to the vada, the leaf and the oil.

**Key Characteristics:**
- Full-bleed rendered stage with one floating card
- Four strong colours taken from the kitchen: leaf, mustard, white, chilli
- A heavy, rounded display face against a plain sans
- Generous rounding, no shadows, no borders around containers
- One action button whose label follows the state: into the oil, out, again

## Colors

Saturated, flat kitchen colours with a dark green ink.

### Primary
- **Banana Leaf** (`banana-leaf`): page background, browser theme colour, footer rule and checkbox accent.
- **Mustard** (`mustard`): the name on the stage, the filled part of the slider, and the whole five-shapes band.

### Secondary
- **Chilli** (`chilli`, `chilli-deep` on hover): the action button. Links also turn chilli on hover.

### Neutral
- **White** (`white`): the card, the explanation band, button text and slider thumb centre.
- **Leaf Ink** (`leaf-ink`): all text on white and mustard, and the focus outline.
- **Track Rest** (`track-rest`): the unfilled slider track.
- **Mustard Trough** (`mustard-trough`): the empty part of a result bar.

### Food colours
These describe food and are never used as interface colour.
- **Crust Ring** (`crust-ring`): the slider thumb's thick border, drawn as a small vada.
- **Cut Batter** (`cut-batter`): the inside of the five cut pieces.
- **Crust ramp**: browning runs from pale cream through golden and dark brown to near black. The result pieces and bars use stops at 0 `#ecdcb2`, 0.4 `#f0c978`, 1 `#ce7822`, 1.8 `#703210`, 2.8 `#22100a` and 9 `#0e0b0a`. The stage renderer has its own matching procedural ramp, along with its leaf, oil and foam colours.

### Named Rules
**The One Red Thing Rule.** Chilli fills only the one thing to press. It is never a background band, a heading or a decoration.

**The Food Owns The Browns Rule.** Browns and golds say how cooked something is. A result's colour comes from its calculated browning, not from a palette choice.

## Typography

**Display Font:** Modak (with sans-serif)
**Body Font:** Mukta 500 and 700 (with sans-serif)

Modak is swollen and soft, like the batter. Mukta stays out of its way. Both are served from the repository.

### Hierarchy
- **Display** (400, `display`, line-height 0.8): the name only, mustard, at most 6ch wide on wide screens.
- **Headline** (400, `headline`): the heading of the five-shapes band.
- **Title** (400, `title`): headings in the explanation band.
- **Question** (400, `question`): the question at the top of the card.
- **Timer and result time** (400, `timer`, `result-time`): cooking times. The running clock uses tabular figures.
- **Button** (400, `button`): the action label.
- **Lead** (500, `lead`): the single line under the five-shapes heading.
- **Body** (500, `body`): everything else. Bold (700) marks the current thumb reading.

Modak headings use balanced wrapping. Modak has one weight and is never emboldened.

## Layout

The stage is one small-viewport height, held between 640px and 1100px, with the canvas behind everything. The name is pinned top left and the card bottom left, both on the page inset. The vada is shifted right of the card.

The five shapes are a five-column grid (1.4rem gap). The explanation is three equal columns with a full-width footer under a 4px leaf rule. Bands use 3.6rem top padding.

At 860px and below the stage stops being full height. The canvas takes 54svh (at least 330px), the card moves into the flow and overlaps it by 1.6rem with only its top corners rounded, and both grids become one column. Each result turns into a row: the piece in a 7rem column, then bar, time and label.

## Elevation & Depth

The interface has no shadows. Layers are told apart by solid colour: white card on the leaf, white band after mustard. Light, shadow, shine and depth exist only inside the rendered scene.

### Named Rules
**The Flat Kitchen Rule.** No `box-shadow`, `text-shadow`, blur or glass on any interface element.

## Shapes

Everything is round and thick. The card has large corners (`card`), the button is a full pill (`pill`), tracks and bars are stadium-ended (`bar`) and the thumb is a ring with a white centre (`round`). The only rules are functional: the footer line and the focus outline.

## Components

### Action button
A wide chilli pill with white Modak, at least 3.4rem tall, no border. Darkens to `chilli-deep` on pointer devices. One button serves every state: "Into the oil", "Take it out", "Make another".

### Card
Solid white, large corners, no border or shadow. It holds the question, a live status sentence, then the controls for the current state: thumb slider before frying, clock while frying, result after cutting. The status line keeps a 3em minimum height so the button does not jump.

### Thumb slider
A native range input, 2.8rem tall. The 0.8rem track fills mustard up to the value over `track-rest`. The 2rem thumb is white with a 0.55rem `crust-ring` border. Its label and reading ("No hole", "Only a dent", a size in mm) sit above it, and the reading is also the slider's spoken value.

### Peek checkbox
A native 1.4rem checkbox with a leaf accent in a label row at least 2.75rem tall, for watching the inside while it fries.

### Result piece
A canvas drawing of the two cut faces, then a proportional bar, the time in Modak and a short line with the hole size and how brown it got. No box around it.

### Links and focus
Links keep their underline (offset 0.2em), inherit the text colour and turn chilli on hover. Every focusable control gets a 4px `leaf-ink` outline, offset 3px.

### Motion
The oil foams and ripples, steam follows the water leaving the calculation, and the knife cut eases out over 0.65s. With reduced motion the ambient oil movement freezes and the cut appears at once; the frying itself still advances because it is the content.

## Do's and Don'ts

### Do:
- **Do** let the vada carry the page; keep interface to one card and one button.
- **Do** draw results from the calculation: shape, pale or raw inside, and crust colour.
- **Do** say in words what the picture shows, so the page still works without WebGL 2.
- **Do** keep native controls and the 4px `leaf-ink` focus outline.
- **Do** write in the first person, plainly, and state what is made up.

### Don't:
- **Don't** add shadows, gradients or glass to interface surfaces. The one gradient is the slider's hard two-colour fill.
- **Don't** fill a second element with chilli.
- **Don't** set body copy, labels or long sentences in Modak.
- **Don't** claim to know why the first vada had a hole, or pass the calculation off as a recipe.
