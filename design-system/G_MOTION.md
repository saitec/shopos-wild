# Motion and scroll

The scroll wheel is the play button. Everything is worked out from where the page is, so it plays backwards when you go back up.

## Kinds of scene

- **Sheet.** Slides up, rips in, stops at the top, and the next one covers it.
- **Pinned scene.** Stops for 3 to 10 windows while something plays: headlines flicking by, a ball rolling up studios, animals changing sides, plants growing.
- **One word at a time.** A sentence passes as single huge words, up from below, slow in the middle, then away.
- **Toy.** A thing to press: the high striker, the phone, the mix and match book, the microbes.

## How letters arrive

`type.js` has ten ways, chosen with `data-k`:

| Kind | What it does | Feels |
|---|---|---|
| wave | rises, tall and thin, then settles | easy, the default |
| drop | falls and lands heavily | certain |
| spread | flies in from both sides | big |
| scatter | from everywhere | chaotic |
| roll | turns over like a drum | mechanical |
| swing | swings round, last letter first | cheeky |
| sprout | grows out of the ground | growth |
| tumble | rolls in from the right | clumsy |
| slab | slams in from the left | loud |
| stretch | opens from the middle | waking up |

Do not use the same kind twice in a row. A headline on a sheet that stops must be finished before it stops.

## Timing

- Scroll follows with a short lag of about 85ms, so it feels held rather than nailed.
- Things pressed answer in under 200ms, with `cubic-bezier(.3, 1.5, .5, 1)`: a small overshoot, once.
- Pictures walk in from the side, turned about 20 degrees, and stand up straight. Slips of text come last.
- Big letters lean up to 11 degrees into a fast scroll and stand up when you stop.

## The hand

A hand lives in the bottom right corner. It waves, then holds a lamp that switches light and dark, then a sachet of taste maker further down. One hand per page, never covering a button.

## Keeping it quick

- Move only `transform` and `opacity`. No blur, no filter that changes while scrolling.
- One loop for the page, asleep when nothing is moving. Films play only while on screen.
- Pictures load as they come near. The first screen is ready in about half a second.

## Motion off

With reduced motion set, there is no pinning, no boiling and no canvas. Every scene is laid out whole, with its still torn edge.
