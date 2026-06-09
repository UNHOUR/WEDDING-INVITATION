# Victoria & James — Lace Wedding Invitation

An elegant, burgundy-and-lace wedding invitation website inspired by classic Canva wedding templates. Features an interactive envelope reveal, countdown timer, and full wedding details.

## Features

- **Interactive envelope reveal** — guests click to open a wax-sealed envelope
- **Lace aesthetic** — ornate borders, corner flourishes, ivory & burgundy palette
- **Countdown timer** — live countdown to the wedding day
- **Full sections** — love story, ceremony & reception details, day-of schedule, dress code, RSVP form
- **Ambient music toggle** — optional soft background music
- **Fully responsive** — beautiful on mobile, tablet, and desktop

## Quick Start

Open `index.html` in a browser, or serve locally:

```bash
python3 -m http.server 8080
```

Then visit [http://localhost:8080](http://localhost:8080).

## Customization

Edit `index.html` to change:

- Couple names (search for "Victoria" and "James")
- Wedding date (update the date in HTML and `WEDDING_DATE` in `js/main.js`)
- Venue addresses and schedule
- Colors in `css/styles.css` (`:root` variables)

## File Structure

```
├── index.html          # Main invitation page
├── css/styles.css      # Lace theme & animations
├── js/main.js          # Envelope, countdown, RSVP, music
└── assets/             # Lace SVG decorations
```
