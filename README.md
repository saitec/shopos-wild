<p align="center"><img src="showcase/hello.gif" alt="The front page: Great taste, more sales, tearing into Dead internet theory" width="100%"></p>

<h1 align="center">Keeping the internet alive and tasty.</h1>

<p align="center">The ShopOS website. Paper, scissors, a peacock with a tape measure.</p>

<p align="center"><b>Hosted version:</b> <a href="https://saitec.github.io/shopos-wild/">Option A</a> and <a href="https://saitec.github.io/shopos-wild/b.html">Option B</a> · <b>Cloud artifact version:</b> <a href="https://claude.ai/artifact/WvhMFtXKTYpLuAp22n1oBU">on Claude</a></p>

Average is free now. Every brand has the same tools, the same prompts and the same grey sheep. ShopOS rolls up creative studios and straps a jetpack to each, so that a brand can be the one that isn't average. This is the site that says so.

## Have a look

| | |
|---|---|
| ![](showcase/tear.gif) | **It tears, by hand.** Every scene is a sheet of paper, and the next one rips its way up over it in stop motion: sixteen poses, twelve a second, each a little wobbly. Scroll back and it closes again. |
| ![](showcase/grow.gif) | **It grows.** A shop with jetpacks rides an exponential curve while everybody working on it piles up underneath. They are the emoji already on your machine, so they weigh nothing. |
| ![](showcase/toys.gif) | **You can hit things.** "We can ROAS it!" is a high striker. Each swing is another go at the same ad: scrolled past, stopped, clicked, in the basket, sold. |
| ![](showcase/culture.gif) | **Contains live cultures.** The culture page is a petri dish. Feed the microbes a weird idea, a good brief or another meeting, and see who thrives. |
| ![](showcase/stories.gif) | **Twenty-two long, true stories.** Each one is over a thousand words, has a creature, and has a part you can steal on Monday. |
| ![](showcase/logo.gif) | **Point at the logo.** Go on. |

## Watch it

[The whole front page in 54 seconds](showcase/tour.mp4), and [the same thing on a phone](showcase/phone.mp4).

## The pages

| Page | What it is |
|---|---|
| `index.html` | Option A of the front page: the whole story in one scroll |
| `b.html` | Option B of the front page: from a brief to a win. The two are up side by side for feedback |
| `more.html` | Tell me more: the catalog, the ads, the AI answers, the films |
| `stories.html` | All the customer stories, and `case-*.html` for each |
| `hyperbrand.html` | The Hyperbrand: a long essay you play. A small cat runs through eight levels, collects six powers and grows, with a chapter after each level. Needs `b.css` |
| `culture.html` | Who we are and how to join in |
| `crease/` | A secret deck of 100 cards. It only opens on a phone that folds. Way in: the culture page |
| `theory.html` | Why the internet went grey |
| `tasting.html` | Come in for a tasting |

<p align="center"><img src="showcase/pages.jpg" alt="Screens from every page" width="100%"></p>

<p align="center"><img src="showcase/night.jpg" alt="The same screens with the lights off" width="100%"></p>

<p align="center"><img src="showcase/phones.jpg" alt="The site on a phone, in light and in dark" width="100%"></p>

## Run it

It is a plain folder of HTML, CSS and JavaScript. No framework, nothing to install.

```bash
cd site && python3 -m http.server 4627
```

Then open http://localhost:4627.

The pages in `site/` are written by small Python scripts in `tools/`, so that headlines can be measured and set to fill the width. To rebuild after a change you need Python 3.12 and Pillow, and the Wiggle Wiggle desktop font (not in this repository):

```bash
sh tools/build.sh
```

`PUBLIC=1 sh tools/build.sh` leaves out the empty picture spaces. Use it for the live site until the real pictures are in.

| To change | Open |
|---|---|
| Words on the front page | `tools/r9.py` |
| A customer story | `stories/<name>.md` |
| The Hyperbrand | `tools/hyper/words.py` (the words and sources), `tools/hyperbrand.py`, `site/hyper.css`, `site/hyper.js` |
| Culture, Tell me more | `tools/culture.py`, `tools/more.py` |
| The crease | `site/crease/` (`cards.js` for the words, `show.js` for the paper theatre, `fold.js` for the folding) |
| Looks | `tools/r9.css` (front page), `site/sub.css` (the rest) |
| The rip | `site/tear.js` |
| How letters arrive | `site/type.js` |
| The growth curve | `site/graph.js` |

## The design system

`design-system/` holds the rules, the colours, a small `tokens.css` to start from, and the scissors that make the cutouts. The same system lives in the ShopOS Warehouse.

The short version: one huge line in Wiggle Wiggle, one flat paper colour, one strange cutout, a real torn edge, and a black or white logo.

## Credits

Museum objects are from the Cleveland Museum of Art's open collection (CC0). The animals were made on [Sloosh](https://sloosh.ai).

Checked in Chrome at desktop and phone sizes, light and dark, and timed in Safari's engine on a Mac, where a laptop-sized window scrolls the front page at 60 frames a second. Real phones are still to do.

To time it yourself on a Mac with the site running:

```bash
swiftc -O tools/webkit.swift -o webkit && ./webkit http://localhost:4627/index.html 1440 900
```

The booking form saves bookings inside a Claude artifact. Anywhere else it offers an email instead, until it is given somewhere to send them.

**Guides:** [How to change something](CONTRIBUTING.md) · [notes for agents](AGENTS.md) · [whose work we use](THIRD-PARTY.md)
