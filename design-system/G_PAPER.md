# Paper and tears

The page is a stack of paper sheets. Each scene is a sheet, and the next one rips its way up over it.

## The texture

Put a scanned texture over the flat colour and let the colour stay flat:
`background: url(cotton.webp) 0 0/900px, #FFD21F`. Cotton by default, dots on loud scenes, specks on black.

## The still rip

Every sheet has a scanned torn edge on top, even with no script running: the white fibre is a picture, and the sheet's own colour shows through a mask beneath it. Use a different one of the five for neighbours, and flip some.

## The live rip

`tear.js` draws the same edge as one small WebGL shader. One number, how far the sheet has come up, does all of it:

- The rip starts at the left, right, middle or both ends, and runs across the page.
- It moves in sixteen poses, held on the stop-motion beat, each with its own small wobble. See Motion and scroll.
- The line it follows wanders, so no two rips match.
- Where the paper is letting go, the page above lifts into a thin curl that is always attached to the edge. It rises with the speed of your scroll and settles when you stop.
- The underside of the curl is tinted by the page above, and a soft shadow falls on the page beneath.

## Rules that keep it clean

- Two shared canvases for the whole page. Never one per scene.
- Read every texture at a set mip level (`textureLod`). Letting the card guess draws pale dashed lines along the rip.
- Snap the canvas to whole device pixels, or a white hairline shows on some screens.
- The scanned edge keeps its real proportions. Only the line it follows bends.
- The sheet under the rip is opaque.
- No loose flaps, no confetti, no torn piece that is not attached to a page.
