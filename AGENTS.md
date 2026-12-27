# For agents

The ShopOS website: plain HTML, CSS and JavaScript in `site/`. **Most pages are written by Python scripts in `tools/`.**

```bash
cd site && python3 -m http.server 4627
```

## Where things are

| Page | Edit |
|---|---|
| Front page | `tools/r9.py`, `tools/r9.css` |
| Customer stories | `stories/<name>.md` |
| The Hyperbrand | `tools/hyper/words.py` (words and sources), `tools/hyperbrand.py`, `site/hyper.css`, `site/hyper.js` |
| Culture, Tell me more, theory, tasting | `tools/culture.py`, `more.py`, `theory.py`, `tasting.py` |
| The crease | `site/crease/` directly |
| Looks of the inner pages | `site/sub.css` directly |
| Behaviour | the scripts in `site/`, such as `tear.js`, `type.js` and `graph.js` |

```bash
PUBLIC=1 sh tools/build.sh
```

`PUBLIC=1` leaves out empty picture spaces. **Always use it for the live site.** It needs Python 3.12, Pillow and the Wiggle Wiggle desktop font, which isn't in the repo. Without the font you can't rebuild. Say so, and don't hand-edit a generated page and leave its script behind.

## Rules

1. Read `design-system/AGENTS.md`, `BRAND_RULES.md` and `CHECK.md` before you change how anything looks.
2. One huge line, one flat paper colour, one strange cutout. The logo is black or white.
3. Customer stories are true. No invented numbers or quotes.
4. Light, dark, less motion: all three have to work.
5. New picture or font? Add it to THIRD-PARTY.md.

## Done means

You scrolled down and back up at 1440 and 390 wide, in light and dark, with a clean console. A push to `main` publishes `site/` with no check first.
