# Carolina Running Club Website

A polished, responsive landing page for Carolina Running Club — a welcoming social running club in Alba Iulia, Romania.

## What is included

- Homepage: next run with countdown and live forecast, RSVP form, winter/summer schedule, interactive moat route, first-time guide, photos, latest runs, FAQ
- Pages for the Saturday and Wednesday runs, and past runs (`archive.html`)
- Romanian by default with an RO/EN switch. Romanian text lives in the HTML, English in `EN` in `script.js`

## Changing the schedule

Edit `data/runs.json`:

- `winter` / `summer`: start time per season, or `null` for no run
- `summerStart` / `summerEnd`: `"auto"` follows the clock change (last Sunday of March and October); or set `"MM-DD"`
- `exceptions`: one-off changes, for example
  `{ "date": "2027-01-09", "run": "sambata", "place": "Stadion Cetate", "mapUrl": "https://...", "placeConfirmed": true }`
  or `{ "date": "2027-01-02", "run": "sambata", "cancelled": true }`

If the regular times change, also update the texts on the run pages in `runs/`.

## Photos

Originals are in `assets/photos/`. The site loads only the optimised WebP files in `assets/img/`.
Route geometry is from OpenStreetMap (ODbL); keep the credit under the map.

## Local preview

You do **not** need Python to view this site.

### Option 1: easiest preview

Open `index.html` directly in your browser. This is enough to see the page design, links, and responsive layout.

### Option 2: Visual Studio / C# preview

This repo includes a small ASP.NET Core static-file server so you can run the site from Visual Studio or with `dotnet`:

```powershell
dotnet run --project CarolinaRunningClub.Web.csproj
```

Then open <http://localhost:5173>.

In Visual Studio:

1. Open the project folder.
2. Select `CarolinaRunningClub.Web` as the startup project/item.
3. Press the green Run button or `Ctrl+F5`.
4. Visual Studio should open <http://localhost:5173> automatically.

### Option 3: Python preview, only if Python is installed

```bash
python3 -m http.server 4173
```

Then open <http://localhost:4173>.

## Current club details

- Location: Alba Iulia, Romania
- Winter: Saturday 10:00
- Summer: Saturday 9:00 and Wednesday 20:00 (Framm's Coffee)
- Default meetup: Obelisc, confirmed weekly on Instagram
- Route: 1 or 2 loops of Șanțurile Cetății / Cetatea Alba Carolina
- Distance: about 3 km or 6 km
- Pace: all paces welcome
- Social: regroup before and after the run, then coffee at Framm's
- Updates: Instagram first; WhatsApp group kept private through Instagram DM or after runs

## Netlify deployment

This project is ready for Netlify as a static site.

### Deploy checklist

1. Push or merge the latest code to GitHub.
2. Go to <https://app.netlify.com/> and sign in.
3. Select **Add new site** → **Import an existing project**.
4. Choose GitHub and select this repository.
5. Keep the build command empty. This is a static site.
6. Use the repo root as the publish directory. The included `netlify.toml` sets `publish = "."`.
7. Deploy the site.
8. Open the deployed Netlify URL and test the homepage links.
9. Submit the `run-updates` form once.
10. In Netlify, open **Forms** and confirm the submission appears.
11. Add the Netlify URL to the Instagram bio.
12. When ready, connect the custom domain, for example `carolinarunningclub.ro`.

The C# project is only for local preview. Netlify still deploys the static files from the repo root.

## Dynamic runs

Recurring runs live in `data/runs.json`. The homepage uses that file to:

- calculate the next upcoming meetup
- rotate/shuffle the recurring run cards
- update the sticky mobile next-run CTA
- generate Google Calendar and Apple/ICS calendar links

Current detail pages:

- `runs/saturday-cetate-run.html`
- `runs/wednesday-evening-run.html`
- `archive.html` is a prepared archive preview for future special runs

## Content to customize before launch

- Add approved run photos to `assets/photos` using the expected filenames in `assets/photos/README.md`
- Replace placeholder testimonials with real member quotes later
- Add a domain once you choose one, likely `carolinarunningclub.ro`
- Keep WhatsApp private through Instagram DM or after runs unless you decide to publish an invite link
- Add special one-off runs to `data/runs.json` or create new detail/archive pages when the club starts hosting events beyond the weekly schedule
