# Changing something

## A customer story

They're plain text. Open the file in [`stories/`](stories), press the pencil, and offer a pull request. Somebody with the font then rebuilds the page.

## Common jobs

| I want to | Go to |
|---|---|
| Change words on the front page | `tools/r9.py` |
| Change a card in the crease | `site/crease/cards.js` |
| Change how the paper tears | `site/tear.js` |
| Add a cutout | [design-system/G_IMAGERY.md](design-system/G_IMAGERY.md) first |

## Look at it

```bash
cd site && python3 -m http.server 4627
```

Open http://localhost:4627.

## Rebuild the pages

You need Python 3.12, Pillow and the Wiggle Wiggle desktop font.

```bash
PUBLIC=1 sh tools/build.sh
```

Commit the script and the page it made, together. A push to `main` is live in a minute or two.

## If a bad version goes live

`git revert <commit>` and push. The old version comes back the same way the bad one arrived.

## You see this, do that

| You see | Do |
|---|---|
| Your words went back to the old ones | You edited a generated page. Edit its script |
| Grey boxes where pictures should be | Build again with `PUBLIC=1` |
| The build can't find a font | Put it where `tools/fonts.sh` says |
| The booking form offers an email | That's how it works outside Claude, for now |
