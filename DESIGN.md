---
name: Carolina Running Club
colors:
  ink: "#130d0d"
  ink-2: "#1e1515"
  red: "#c4171d"
  red-press: "#a51116"
  red-deep: "#4d0a0d"
  route: "#ff4a4f"
  white: "#ffffff"
  mute-on-ink: "#d6c9c7"
  mute-on-white: "#5f4f4e"
  hairline-on-white: "#cdbfbd"
  control-border: "#8d7a78"
  button-light-hover: "#ffe3e0"
  slider-track: "#6d5553"
  map-walls: "#8a6d6a"
  map-moat: "#5c1518"
  lightbox: "#0b0606f2"
typography:
  text-and-display: Archivo (variable, self-hosted, latin + latin-ext)
  wordmark: Young Serif, subset to the letters of "carolina"
rounded: { control: 6px, photo: 4px, form: 10px }
---

# Design

The running-club standard, played straight: the club's own people at full size, a large white headline, a red action. Chosen by the owner on 2026-12-31 over two more unusual directions. Craft bar: Nike Run Club, Strava, Tracksmith. The owner later named runningclub.si as inspiration: whole-group hero, condensed capitals, figures strip, upcoming list and monochrome photo strip come from there, in Carolina's own red and data.

- **Colour:** whole sections are one field: warm black, club red or white. Red marks the next run and primary actions. The footer repeats the logo's black-to-red fade; no other gradients except photo legibility.
- **Type:** Archivo 800 at 72% width, uppercase, for headings and the quote; 400 to 700 for text. The serif is only for the club name, never for headings.
- **Layout:** 1440px container, `--section` vertical rhythm, hairline-separated rows instead of card grids. The RSVP form is the only panel.
- **Controls:** 54px buttons, segmented switches for two or three choices, 44px minimum targets.
- **Motion:** one authored moment, the runner drawing the moat lap. All motion stops under `prefers-reduced-motion`.
- **Imagery:** real club photos only, darkened only behind text. The strip is monochrome and turns to colour on hover; touch screens show colour.
- **Copy:** Romanian first, informal plural. No invented quotes, numbers or roles.

Tokens live in `:root` in `styles.css`.
