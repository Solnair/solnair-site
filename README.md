# solnair-site

The Solnair Automation website, live at https://solnairautomation.com (hosted on Netlify).

## Pages

Each tab in the menu is its own folder with an `index.html`:

| Tab | File | URL |
| --- | --- | --- |
| Home | `index.html` | `/` |
| Systems | `systems/index.html` | `/systems/` |
| Process | `process/index.html` | `/process/` |
| Demos | `demos/index.html` | `/demos/` |
| About | `about/index.html` | `/about/` |
| Contact | `contact/index.html` | `/contact/` |

Shared files:

- `assets/site.css`: the look for every page (colors, fonts, buttons, cards)
- `assets/site.js`: booking buttons, Loom videos and the missed-call calculator (sliders synced with number boxes)
- `favicon.svg`, `favicon.ico` and `brand/`: logo kit and icons

## The lines you edit

At the top of `assets/site.js`, under `EDIT THESE LINES`:

- `BOOKING_URL`: the booking page every "Book" button opens
- `LOOM_LIBRARY`: one slot per system. Paste a Loom embed link (`https://www.loom.com/embed/VIDEO_ID`) and that video appears on the Demos page. Filling in `missed-call` also shows the demo on the home page.

## Design

- Background `#FAF9F5`, text `#141413`, signature green `#2F9474` (buttons use the deeper `#247A5F` so white text stays readable)
- Headlines: Source Serif 4 at weight 600. Everything else: Inter. Logo: the logo kit SVGs.

## Publishing

Netlify publishes this repo automatically (no build command, publish directory `/`). Every commit to `main` goes live.
