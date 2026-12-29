# Little Excel School

A free, self-paced Excel course for complete beginners, with a guided path from workbook basics and formulas to data tools, analysis, automation, and reporting.

## What’s inside

- 46 short lessons across six stages, from workbook basics to a small reporting workflow
- Step-by-step spreadsheet diagrams with highlighted cells and formula examples
- Quick checks at the end of each lesson, with explanations when an answer is incorrect
- Sequential lesson unlocking and progress saved locally in the learner’s browser
- Responsive layout and reduced-motion support

The spreadsheet is a teaching simulator made from scripted examples. It is not a full Excel replacement and does not calculate arbitrary formulas.

## Run locally

No build tools, package installation, account, or backend are required. Open `index.html` in a modern browser, or serve this folder with any static web server.

For example, from this directory:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Deploy on Vercel

The repository includes `vercel.json` and a dependency-free build script. Vercel runs `npm run build` and publishes the generated `dist/` folder. Import this Git repository into Vercel and use the project root as its Root Directory; the build and output settings are already defined.

To create the same deployment folder locally, run:

```sh
npm run build
```

## Project files

- `index.html` — course page structure
- `style.css` — layout, responsive styles, and animations
- `app.js` — lesson navigation, spreadsheet rendering, answer checks, and local progress
- `curriculum.js` and `extra-lessons.js` — lesson content and examples

## Progress and privacy

Progress is stored in the browser’s `localStorage` on the current device. There is no user account, server, analytics, or progress sync. Clearing this browser’s site data or using another browser/device will reset or separate progress.

## Editing the course

Lesson behavior lives in `app.js`; lesson content lives in `curriculum.js` and `extra-lessons.js`. Each lesson includes steps, spreadsheet data, and a quick check. Keep cell references consistent with the column labels and row numbers shown in each example. The app validates saved progress before using it and builds lesson content as text rather than interpreting it as HTML.
