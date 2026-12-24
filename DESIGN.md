---
name: Prabhjot Singh Chahal portfolio
description: A career laid out like a toy-brick instruction booklet
colors:
  sky: "#8ed3f5"
  page: "#ffffff"
  ink: "#111111"
  soft-ink: "#28434f"
  brick-yellow: "#FFD02E"
  brick-blue: "#2F6FE0"
  brick-green: "#1FA35B"
  brick-red: "#D62B22"
  built-brick: "#f7fbfd"
  base-plate: "#dfe9ee"
  night-sky: "#103247"
  night-page: "#0a1f2c"
  night-ink: "#eef7fc"
  night-finale: "#174a66"
  night-outline: "#06121a"
typography:
  display:
    fontFamily: "Rubik, Trebuchet MS, sans-serif"
    fontSize: "clamp(2.9rem, 6.1vw, 5.5rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Rubik, Trebuchet MS, sans-serif"
    fontSize: "clamp(2.4rem, 5.4vw, 4.25rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Rubik, Trebuchet MS, sans-serif"
    fontSize: "clamp(1.5rem, 2.6vw, 2.1rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Rubik, Trebuchet MS, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  numeral:
    fontFamily: "Rubik, Trebuchet MS, sans-serif"
    fontSize: "clamp(3.5rem, 6vw, 5.25rem)"
    fontWeight: 800
    lineHeight: 0.9
  lead:
    fontFamily: "Rubik, Trebuchet MS, sans-serif"
    fontSize: "clamp(1.3rem, 2vw, 1.6rem)"
    fontWeight: 500
    lineHeight: 1.35
  subtitle:
    fontFamily: "Rubik, Trebuchet MS, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.2
  label:
    fontFamily: "Rubik, Trebuchet MS, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1.2
components:
  button-resume:
    backgroundColor: "{colors.brick-red}"
    textColor: "{colors.page}"
    padding: "0.6rem 1.25rem"
    height: "48px"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.page}"
    padding: "0.6rem 1.25rem"
    height: "48px"
  part:
    backgroundColor: "{colors.brick-red}"
    textColor: "{colors.page}"
    padding: "0.4rem 0.85rem"
---

# Design System: Prabhjot Singh Chahal portfolio

## Overview

**Creative North Star: "The Building Instructions"**

The page is a brick instruction booklet. Each role is a numbered step that adds one coloured brick to the same stack, and the next brick is already waiting. Pages alternate between sky blue and white, and end on yellow.

**Key Characteristics:**
- Numbered steps, oldest at 1
- Flat colour with black outlines
- One typeface, very heavy at large sizes

## Colors

Toy-brick primaries on a sky ground.

### Primary
- **Brick Yellow, Blue, Green, Red**: steps 1 to 4, in that order. Set in `THEME.bricks` in `src/data.ts`. A role keeps its colour everywhere it appears.

### Neutral
- **Sky** and **Page**: the two alternating grounds. **Night Sky** and **Night Page** replace them in dark mode.
- **Ink**: text and outlines. **Soft Ink**: dates and small notes.
- **Built Brick** and **Base Plate**: bricks that are already in place.

### Named Rules
**The New Piece Rule.** In a stack, only the brick being talked about is in colour. The rest look already built.

**The Readable Brick Rule.** Text on a brick is black or white, whichever reads better. `src/lib/theme.ts` chooses, so green gets black.

## Typography

**Font:** Rubik, served from `src/fonts`. Its rounded corners match the bricks.

### Hierarchy
- **Display** (800): the name only.
- **Headline** (800): section headings.
- **Title** (700): roles, projects and skill groups.
- **Body** (400): lists are at most 58ch wide. Key results are bold.
- **Numeral** (800): step numbers.
- **Lead** (500): the opening line of a project and of Contact.
- **Subtitle** (500 to 700): step names, companies and workflow bricks.
- **Label** (600 to 700): buttons and parts. Skills use a slightly larger 1.1875rem.

## Layout

The container is 1440px at most, with clamp(1.25rem, 3.4vw, 3rem) side padding. Sections have clamp(4rem, 9vw, 8rem) above and below. The header changes at 1080px and 720px, most sections at 860px or 900px. The four steps share grid rows so the base plates line up.

## Elevation & Depth

There are no shadows. Depth comes from the drawn bricks: the left side is 84% of the brick colour and the right side 66%.

## Shapes

Square corners everywhere. Frames are 3 to 4px and brick outlines 2.5px. A dashed outline means "not there yet".

## Components

- **Brick stack** (`src/components/Bricks.tsx`): the main drawing. New bricks drop in once on load, unless the visitor asks for reduced motion.
- **Part** (`src/components/Parts.tsx`): a tool or skill printed on the front of a brick.
- **Points** (`src/components/Points.tsx`): a list with a small brick as each bullet.
- **Workflow** (`src/sections/Projects.tsx`): bricks in a row with arrows, stacked on phones.
- **Buttons**: 48px tall, 3px border. Red is for the resume in the menu, ink for getting in touch, outline for the rest. They invert on hover and show a 4px outline on keyboard focus.
- **Menu**: sits on sky and gains a bottom line once you scroll. The current section is underlined.

## Do's and Don'ts

### Do:
- **Do** give a new role the next brick by adding it to `EXPERIENCE` in `src/data.ts`.
- **Do** use the dashed outline only for things still to come, such as Security+.
- **Do** check both light and dark mode after changing a colour.

### Don't:
- **Don't** put drop shadows, gradients or rounded cards on the page.
- **Don't** colour a brick that isn't the one being described.
- **Don't** add small labels above section headings.
