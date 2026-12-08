# solnair-site

The Solnair Automation website, live at https://solnairautomation.com (hosted on Netlify).

## Pages

Each tab in the menu is its own folder with an `index.html`:

| Tab | File | URL |
| --- | --- | --- |
| Home | `index.html` | `/` |
| Systems | `systems/index.html` | `/systems/` |
| Process | `process/index.html` | `/process/` |
| About | `about/index.html` | `/about/` |
| Contact | `contact/index.html` | `/contact/` |

Shared files:

- `assets/site.css`: the look for every page (colors, fonts, buttons, cards)
- `assets/site.js`: booking buttons, Loom videos and the missed-call calculator (sliders synced with number boxes)
- `favicon.svg`, `favicon.ico` and `brand/`: logo kit and icons

## The lines you edit

At the top of `assets/site.js`, under `EDIT THESE LINES`:

- `BOOKING_URL`: the booking page every "Book" button opens
- `LOOM_LIBRARY`: not used on any page right now. The Demos tab was removed on Dec 8, 2026: we send each prospect their own Loom after the discovery call instead. `/demos/` redirects to `/systems/` (see `_redirects`).

## Design

- Background `#FAF9F5`, text `#141413`, signature green `#2F9474` (buttons use the deeper `#247A5F` so white text stays readable)
- Headlines: Source Serif 4 at weight 600. Everything else: Inter. Logo: the logo kit SVGs.

## Publishing

Netlify publishes this repo automatically (no build command, publish directory `/`). Every commit to `main` goes live.
