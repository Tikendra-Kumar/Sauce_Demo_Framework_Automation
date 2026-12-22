# SauceDemo Playwright Framework (JavaScript, Page Object Model)

## Setup
    npm install
    npx playwright install

## Run
| Command | Runs |
|---|---|
| `npm test` | Everything on Chromium, Firefox, WebKit |
| `npm run test:smoke` | Is the app alive? |
| `npm run test:sanity` | Do the key features work? |
| `npm run test:functional` | Login and checkout rules |
| `npm run test:regression` | Full login, checkout and inventory checks |
| `npm run test:a11y` | Accessibility (axe, WCAG 2 A/AA) |
| `npm run report` | Open the HTML report |

Add `-- --project=chromium` to run one browser.

## Structure
- `pages/`: locators and actions for each screen
- `fixtures/`: creates page objects and handles login
- `data/`: users, products, customer details
- `tests/`: one folder per test type
- `playwright.config.js`: browsers, base URL, screenshots, traces
