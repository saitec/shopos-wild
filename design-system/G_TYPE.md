# Headlines and type

## Wiggle Wiggle: the voice

- Bold, capitals, line height .84. Two lines is normal; the second is often a different size, so both fill the width.
- A headline is measured, never guessed. Its width in ems is worked out from the font and stored as `--em`; the size is then `min(88vw / em, 40svh)`. On a phone a line may break once, at a place chosen by hand, with its own width `--pem`.
- The second line may sit on a torn strip. That is how a line gets stressed, never by colour or underline.
- Write numbers in it too. "7x" at two thirds of the window is a layout.
- ASCII only. Straight quotes. No dashes, no emoji.

## Brightons: the aside

- Slips, captions, menus, buttons, the lead line. Slanted and heavy, so never below 15px and never more than about 45 words in a block.
- Sentence case. It is the person standing next to the poster, talking.

## Newsreader: the long read

- Customer stories and the fable on the culture page only. Real paragraphs, 42rem wide, first paragraph a little larger.
- Subheads inside a story go back to Wiggle.

## Boiling

- `animation: boil 2.4s steps(1) infinite`, which swaps the three drawings of each letter.
- The logo scribble uses three hatched drawings at .42s.
- Off when reduced motion is on, and off for anything not on screen.
