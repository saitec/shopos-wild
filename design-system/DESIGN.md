# ShopOS design system

**Version:** 2027 Paper, 1.0 (23 December 2026). **Source:** the ShopOS website, "Keeping the internet alive and tasty".

A stable of odd creative studios, shown as a paper collage. Big hand lettering, flat bright paper, scissored animals doing people's jobs, and real torn edges.

## Paper colours

| Name | Light | Dark | Good for |
|---|---|---|---|
| Paper | `#FFFDF8` | `#11142A` | The quiet scene, long reading, brand walls |
| Yellow | `#FFD21F` | `#1B1D3D` | Openings, big claims |
| Sky | `#A6D2FF` | `#12305C` | Growth, catalogs |
| Red | `#FF5A3C` | `#5C1523` | Loud and playful |
| Lilac | `#CBB5FF` | `#35226B` | Questions, stories |
| Orange | `#FFA63D` | `#5A2C0B` | Food, warmth, rules |
| Cobalt | `#2F5BFF` | `#16246E` | One very serious or very silly line |
| Pink | `#FF9EC4` | `#5A1640` | The offer, the ending |
| Green | `#8FDDA3` | `#0E4434` | Things that grow |
| Beige | `#E0D8C9` | `#2B2A28` | Table tops, card walls |
| Black | `#0C0C0C` | same | The dead internet, numbers |

| Ink and slips | Light | Dark |
|---|---|---|
| Ink | `#14110F` | `#FFF3D6` |
| Ink on cobalt | `#FFFDF8` | `#FFF3D6` |
| Slip and strip | `#FFFDF8` | `#FFF8E6` |
| Words on a slip | `#14110F` | `#14110F` |
| Highlighter | `#FBF14F` | same, always with black words |

Black ink on every light paper passes 6 to 1 or better. Cream on red is 3 to 1, so only for huge letters. The footer is black and white only.

## Type

| Role | Face | Size |
|---|---|---|
| Headline | Wiggle Wiggle Bold, capitals, line height .84 | Fits the width: 88 to 94% of the window, never taller than 20 to 45% of it |
| Story headline | Wiggle Wiggle Bold | `clamp(3rem, 7.5vw, 10.4rem)`, or `clamp(3rem, 6.3vw, 8.6rem)` over 44 characters |
| Aside, slip, button, menu | Brightons | `clamp(1.18rem, .95rem + .72vw, 1.85rem)`, line height 1.16, tracking .012em |
| Long reading | Newsreader 400 | `clamp(1.18rem, 1.42vw, 1.5rem)`, line height 1.52, 42rem wide |

Wiggle carries three drawings of each letter. Switching between them (features ss01 and ss02) makes a headline boil like a hand-drawn film. One boiling headline per scene at most. Turn `calt` off or it swaps letters by itself.

## Paper

- Every surface has a scanned texture tiled at 900px: **cotton** for calm paper, **dots** for a print feel on yellow and red, **specks** for black.
- **Strips** are two scanned torn strips behind a line, turned about 2 degrees, any flat colour through a mask.
- **Slips** are straight-cut pieces of paper holding small text, turned 1 to 3 degrees.
- **Rips** are five scanned torn edges, `max(100vw, 1300px)` wide and 6.25% of that tall.
- Shadow: `0 2px 1px` at 22% and `0 14px 12px` at 20% of near-black. Nothing else casts light or shade.

## Space

| What | Value |
|---|---|
| Side margin | `clamp(18px, 4vw, 64px)` |
| Scene | one full window; pinned scenes run 3 to 10 windows of scroll |
| Foot of a scene | keep words above the rip: `6.25vw` plus 30px |
| Tilt | strips 2deg, slips 1 to 3deg, photos under 1.2deg |

## Shape

Corners are cut, never rounded, except speech bubbles. A button is a black slip with cream Brightons, a second button is a pale slip. Both tilt back to level when pointed at.

## Do

- Fill the width with one line. Let the cutout overlap it.
- Pick the joke that is sideways to the topic.
- Leave one corner empty.

## Don't

- No gradients, glows, glass, rounded cards, icon grids, eyebrows or drawn circles.
- No picture used twice. No squashed picture.
- No text on a photo without a strip.

## What lives where

| Folder | Holds |
|---|---|
| Guides | Headlines and type, Voice and copy, Paper and tears, Motion and scroll, Imagery and cutouts, Layouts and components, Customer stories |
| Code | tokens.css, the full stylesheets and scripts, the scissors tool, a starter page |
| Logo and fonts | Wordmark, mark and scribble files, the three fonts |
| Paper | Textures, strips and rips |
| Cutouts | The cast, ready to use, each with what it is |
| What it looks like | Screens of every scene, light, dark and phone |
