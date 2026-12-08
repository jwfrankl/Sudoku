# Mini Sudoku: React app with a Playwright test suite

**[▶ Play it live](https://jwfrankl.github.io/Sudoku/)**

<img src="docs/screenshot.png" alt="Mini Sudoku game board" width="320">

## About

Mini Sudoku is a 6×6 Sudoku game. It has three difficulty levels, a timer, hints, notes, undo, and keyboard controls.

This project shows two things:

1. **AI-assisted development.** Created with Google AI Studio and extended with Claude Code. I then refined it locally: cleaned up the code, removed features, added element IDs for testing, and fixed dependency vulnerabilities.
2. **End-to-end testing with Playwright.** I designed the test suite in [`tests/`](tests/) to cover some key user flows.

### Future improvements
* The Erase button is always enabled. It could be disabled unless the selected cell has a value the player entered.

## Running locally

**Prerequisites:** Node.js (LTS)

```bash
npm install
npm run dev                 # app at http://localhost:3000
```

### Run the Playwright tests

```bash
npx playwright install      # first time only: downloads browsers
npx playwright test         # starts the dev server automatically
npx playwright show-report  # open the HTML report
```

### Build and deploy (GitHub Pages)

```bash
npm run build     # build to dist/
npm run preview   # check the production build locally
npm run deploy    # build and publish to the gh-pages branch
```