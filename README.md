# Playwright TypeScript E-Commerce Automation Framework

Production-style test automation framework for **https://automationexercise.com/** built with
**Playwright + TypeScript**. Covers critical customer journeys, cross-browser execution, API-assisted test data,
network mocking, accessibility (axe-core), visual regression and CI reporting.

## 1. Tech stack
Playwright Test · TypeScript · @axe-core/playwright · @faker-js/faker · dotenv · GitHub Actions

## 2. Folder structure
```
pages/       Page Objects (BasePage + one class per page)  -> locators & user actions
fixtures/    Custom fixtures: page objects, testUser (API created), loggedInUser, ad blocking
tests/       Spec files (only orchestration + assertions)
utils/       apiHelper, dataGenerator, networkHelper, axeHelper, logger, types
testdata/    JSON test data (invalid logins, search terms, payment, contact cases, a11y baseline)
config/      Environment management (env.ts) - used by playwright.config.ts
reports/     HTML / JUnit / JSON reports, screenshots, videos, traces (git-ignored output)
docs/        Architecture presentation + AI usage notes
.github/     CI workflow + Copilot instructions
.vscode/     Playwright MCP server config
```

## 3. Setup
```bash
# prerequisites: Node.js 18+ (20 recommended), Git
git clone https://github.com/<your-username>/playwright-ts-ecommerce-automation-framework.git
cd playwright-ts-ecommerce-automation-framework
npm install
npx playwright install --with-deps      # downloads Chromium, Firefox, WebKit
npm run typecheck                       # optional sanity check
```

## 4. Running tests
| Goal | Command |
|---|---|
| All tests, all browsers | `npm test` |
| One browser | `npm run test:chromium` / `test:firefox` / `test:webkit` |
| Smoke only | `npm run test:smoke` |
| Regression only | `npm run test:regression` |
| Accessibility | `npm run test:a11y` |
| Visual (first time create baselines) | `npm run visual:update` then `npm run test:visual` |
| One file | `npx playwright test tests/auth.spec.ts` |
| One test by title | `npx playwright test -g "TC05"` |
| Headed / UI mode / Debug | `npm run test:headed` / `test:ui` / `test:debug` |
| Open HTML report | `npm run report` |

## 5. Test inventory
| ID | Scenario | Tags |
|---|---|---|
| TC01 | Register -> verify login -> logout -> re-login -> delete account | smoke |
| TC02 | Login with valid credentials and logout | smoke |
| TC03 | Invalid login (data-driven, 3 rows + wrong password) | regression |
| TC04 | Product search (data-driven, 4 terms + no-result case) | smoke |
| TC05 | Add multiple products to cart and remove them | smoke |
| TC06 | End-to-end checkout and order placement validation (+ guest checkout prompt) | smoke |
| TC07 | Contact Us valid submit with file upload (+ 5 data-driven validation cases) | smoke |
| TC08 | Network interception: mock API, simulate 500, modify real response, block images | regression |
| A11Y | axe-core scan of 4 pages | a11y |
| VIS | Visual regression: 2 pages + header component | visual |

8 functional test cases (TC01-TC08) + 2 modern-practice suites. Data-driven rows expand into more executed tests.

## 6. Design decisions (the "why")
**Page Object Model** - locators and actions live only in `pages/`. `BasePage` holds the header (login state, logout, delete account)
shared by every page. Tests read like business steps; a UI change is fixed in one place.

**Locator strategy** (priority order): `getByTestId` (mapped to the app's `data-qa` via `testIdAttribute`) > `getByRole` >
`getByText`/`getByLabel` > CSS id/class only when the app offers nothing better (e.g. `#cartModal`). No XPath, no index-based DOM paths.
User-facing locators survive refactors and double as accessibility checks.

**Synchronization** - zero `waitForTimeout`. We rely on Playwright auto-waiting and *web-first assertions*
(`expect(locator).toBeVisible()/toHaveCount()`), which retry until timeout. Example: after deleting a cart row we assert
the row count, which waits for the AJAX removal. Timeouts are centralized in `playwright.config.ts`.

**Fixtures** - `testUser` creates a unique user through the site's REST API before the test and deletes it afterwards (even on failure).
`loggedInUser` builds on it and logs in. Page objects are injected, so no `new LoginPage(page)` boilerplate. The `context` fixture is
overridden to block ad/analytics hosts that otherwise cause overlay-related flakiness.

**Test data separation** - static data in `testdata/*.json`, dynamic unique data from `dataGenerator.ts` (faker). No shared accounts,
so tests are independent and `fullyParallel` is safe.

**Reporting & diagnostics** - HTML + JUnit + JSON reporters; screenshot on failure; video and trace retained on failure
(`on-first-retry` in CI); axe JSON results attached to the report.

**Cross-browser** - Chromium, Firefox, WebKit projects; CI runs them as a matrix.

**Accessibility** - `utils/axeHelper.ts` runs WCAG 2.0 A/AA rules. 
Known issues are recorded in `testdata/a11yBaseline.json` (ratchet approach: existing debt is tracked, new regressions fail the build).

**Visual regression** - `toHaveScreenshot` for pages and a component, Chromium only (baselines are OS/browser specific), iframes masked.
Create baselines once with `npm run visual:update` and commit them; generate them in the same OS as CI (or Docker) to avoid false diffs.

**Network mocking** - `page.route` used to (a) fulfill an API with a mock, (b) simulate a 500, (c) modify a real response and
assert the UI shows it, (d) abort image requests. Context-level routing blocks ads.

## 7. Debugging a failure
1. `npm run report` and open the failed test: see error, steps, screenshot, video, attachments.
2. Open the trace: click the *Trace* attachment, or `npx playwright show-trace reports/test-results/<test-folder>/trace.zip`.
   Use the timeline, the DOM snapshot before/after each action, Network and Console tabs.
3. Reproduce locally: `npx playwright test -g "TC06" --headed --project=chromium` or `--debug` (Inspector), or `--ui`.
4. Force a trace on a passing run: `npx playwright test --trace on`.
5. Generate locators: `npm run codegen` or the Inspector's "Pick locator".

## 8. AI-assisted testing (Copilot / Playwright MCP)
- `.vscode/mcp.json` registers the **Playwright MCP server**, so Copilot Agent mode / Claude can drive a real browser, explore the app
  and draft tests.
- `.github/copilot-instructions.md` encodes our conventions so AI output follows POM, locator rules and fixtures.
- Workflow used: prompt AI to explore a flow -> review generated script -> refactor into page objects/fixtures, replace brittle
  selectors with `data-qa`/role locators, remove sleeps, externalize data, add `test.step` and assertions. See `docs/AI_USAGE.md`.

## 9. CI/CD
`.github/workflows/playwright.yml` runs the browser matrix on push/PR, retries twice, and uploads the `reports/` folder as an artifact.

## 10. Known limitations / next steps
- Runs against a public shared site: occasional slowness or data changes can affect tests; retries are enabled in CI.
- Login is done via UI for `loggedInUser`; for large suites switch to `storageState` created once per worker.
- Mobile viewports are not enabled because the header collapses; add a mobile page-object variant to extend.
- Add Allure or Slack/Teams notifications for enterprise dashboards.
