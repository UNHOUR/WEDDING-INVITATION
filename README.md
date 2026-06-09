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

**1. Pull the latest code** (the site files are on the `main` branch):

```bash
git pull origin main
```

**2. Start a local server** from the project folder:

```bash
# Mac / Linux
chmod +x start.sh
./start.sh

# Windows
start.bat

# Or with npm
npm start

# Or manually (use python on Windows if python3 is not found)
python3 -m http.server 8080
```

**3. Open in your browser:** [http://localhost:8080](http://localhost:8080)

Click the envelope to open the invitation.

### No server? Open the file directly

You can also double-click `index.html` in your file browser. The envelope will auto-open after a moment.

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Blank page or directory listing | Run the server **from the project folder** that contains `index.html` |
| `index.html` not found | Run `git pull origin main` — site files must be on `main` |
| `python3` not found (Windows) | Use `python -m http.server 8080` or run `start.bat` |
| Page stuck on envelope | Click the envelope, or press Enter while it is focused |
| Port already in use | Use a different port: `./start.sh 3000` |

## Customize your text

**All invitation text lives in one file:** `js/content.js`

Open it in any text editor, change the names, dates, venues, story, schedule, etc., save, and refresh your browser.

```js
couple: {
  name1: 'Victoria',
  name2: 'James',
  ...
},
weddingDate: {
  iso: '2026-06-14T16:00:00',  // countdown date & time
  heroLine1: 'Saturday, the Fourteenth of June',
  ...
},
```

Use `\n` inside strings for line breaks (e.g. addresses).

### Change colors & design

Edit `css/styles.css` (`:root` variables at the top).

## File Structure

```
├── index.html          # Main invitation page
├── css/styles.css      # Lace theme & animations
├── js/content.js       # ✏️ Edit all invitation text here
├── js/main.js          # Envelope, countdown, RSVP, music
├── assets/             # Lace SVG decorations
├── start.sh            # Mac/Linux start script
├── start.bat           # Windows start script
└── package.json        # npm start alternative
```
