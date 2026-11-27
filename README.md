# indonesia-in-numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Uwihz35/indonesia-in-numbers/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Uwihz35/indonesia-in-numbers/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Indonesia in Numbers is a national statistics site for Indonesia: six headline indicators, charts for population, GDP growth, inflation, jobs, poverty and inequality, a searchable 2020-census province table, a two-province compare tool, and a sources page naming the BPS release behind every figure. It is a static site under `app/` with no build step and no network loads.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
node serve.ts --port 8093
```

Then open http://localhost:8093 — or serve `app/` with any static file server.

## Layout

- `main.ts` — hand-in program: copies `app/` and `screenshots/` to the output and writes `dossier.json`
- `app/index.html` — page shell and navigation
- `app/data.js` — every figure on the site, each with its BPS source and year
- `app/charts.js` — inline-SVG line charts and share bars
- `app/views.js` — one render function per route
- `app/main.js` — hash routing plus the search, filter, sort and compare controls
- `app/style.css` — the site's design
- `screenshots/` — desktop and phone captures of the site itself
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged

MIT licensed (see `LICENSE`).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
