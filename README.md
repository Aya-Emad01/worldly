# WORLDLY

An interactive atlas of the world: a flat map and a draggable globe of the same
country outlines, side-by-side comparison of any two countries, and a written
profile for every country in Arabic and English, each fact carrying its source.

The site is plain static files. There is no build step, no framework and no
network request at runtime: open `index.html` and it works, including offline.

## Structure

```
index.html            single page, hash routing (#/ , #/country/<slug> , #/compare , #/quiz , #/about)
styles.css            all styling, dark theme, RTL-aware
app.js                routing, flat map, search, comparison, quiz, language switch
globe.js              orthographic globe drawn from the same geometry as the flat map
data/geo.js           country outlines (Natural Earth), Arabic and English names, population
data/numbers.js       World Bank indicators: value, year, world rank and ranked countries
data/facts.js         at-a-glance facts for every map unit (Wikidata statements and labels)
data/profiles-*.js    written country profiles, Arabic and English
assets/flags/*.svg    national flags (local files)
assets/fonts/         IBM Plex Sans Arabic (woff2, OFL 1.1) served locally for Arabic
.nojekyll             keeps GitHub Pages from running Jekyll over the files
```

### Routing

| Hash | View |
| --- | --- |
| `#/` | home: map or globe, search, featured profiles |
| `#/countries` | full country list by continent |
| `#/country/<slug>` | one country profile |
| `#/compare/<a>/<b>` | two countries side by side (keys are profile slugs) |
| `#/quiz` | quiz |
| `#/about` | what the site is, and its sources |

## Run it locally

Open `index.html` in a browser. Nothing else is needed. Because the site reads
its data from local files with ordinary `<script>` tags, it also works straight
from the filesystem (`file://`), not only from a web server.

## Deploy

The site is hosted on GitHub Pages from the `main` branch, folder `/ (root)`:

1. Repository Settings → Pages → Source: *Deploy from a branch*.
2. Branch `main`, folder `/ (root)`.
3. The published address is `https://<user>.github.io/worldly/`.

Every push to `main` is live within a minute. `.nojekyll` must stay in the root
so Pages serves the `data/` and `assets/` folders untouched.

## Data and licences

- **Borders** — Natural Earth 1:110m admin-0 countries, simplified and projected
  to a 1000×500 equirectangular grid. Public domain.
  <https://www.naturalearthdata.com/>
- **Numbers** — World Bank Open Data, CC BY 4.0. Indicators are listed with their
  code in the profile data; every figure stores its own year and links to the
  indicator page on data.worldbank.org.
- **At-a-glance facts** — capitals, currencies, official languages, time zones,
  government form, calling codes and internet domains come from Wikidata
  statements and labels (CC0), with the Wikipedia article linked on each page.
- **Written sections** — condensed from each country's English Wikipedia article
  in the editor's own words; every section links to the article it came from.
  Wikipedia text is CC BY-SA 4.0, and reuse of it must keep that licence.
  <https://www.wikipedia.org/>
- **Flags** — Wikimedia Commons SVG files. National flags are public domain or
  PD-ineligible.
- **Type** — IBM Plex Sans Arabic, bundled as local woff2 files under
  `assets/fonts/` (SIL Open Font License 1.1, `assets/fonts/OFL.txt`). The Latin
  text uses the system sans, so the page never fetches a font.

The Arabic text is written, not machine-translated.

## Accessibility

The map is an SVG with focusable countries and keyboard access, the globe takes
arrow keys, the country list and search give a second route to every country,
and the layout respects `prefers-reduced-motion`.
