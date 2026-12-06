# Playwright TypeScript E-Commerce Test Automation Framework

This project is an automated testing framework built with **Playwright** and **TypeScript** for an e-commerce website: **https://automationexercise.com/**. Instead of clicking through the site manually every time a change is made, these tests automatically check authentication, shopping flows, visual layouts, accessibility, and network behavior.

---

## Tech stack

Playwright Test · TypeScript · @axe-core/playwright · @faker-js/faker · dotenv · GitHub Actions

## How the Framework is Designed

The framework is organized into clean, separate layers so it is easy to read, update, and scale:

- **Page Object Model (`pages/`):** Every web page (Home, Login, Signup, Products, Cart, Checkout, Payment, Contact Us) has its own TypeScript file that stores its buttons, inputs, and actions. All pages inherit common actions from `BasePage.ts`. If a button changes on the website, you only update it in one place.
- **Custom Fixtures (`fixtures/index.ts`):** Instead of creating page objects manually inside every test, custom fixtures initialize and pass them straight into the tests automatically.
- **Data-Driven Testing (`testdata/`):** Test inputs—like invalid login details, search terms, payment info, and sample upload files—are stored in separate JSON files rather than hardcoded inside test scripts.
- **Reusable Helpers (`utils/`):** Shared utilities keep the test files clean and focused on assertions:
  - `apiHelper.ts` – Handles API requests for quick test setup and cleanup.
  - `axeHelper.ts` – Runs automated accessibility checks on pages.
  - `dataGenerator.ts` – Generates unique user details on the fly so tests don't clash.
  - `networkHelper.ts` – Intercepts and mocks API responses to test edge cases.
  - `logger.ts` – Logs step-by-step execution details for easier debugging.
- **Environment Config (`config/env.ts`):** Centralizes base URLs and environment settings in one place.
- **Automated CI/CD (`.github/workflows/playwright.yml`):** Automatically runs the test suite on GitHub whenever code is pushed or a pull request is opened.

---

## 🧪 What Gets Tested (`tests/`)

- **`auth.spec.ts`:** New user signup, login, and error messages for wrong passwords or emails.
- **`products-cart.spec.ts`:** Searching for items, viewing products, and adding or removing items from the cart.
- **`checkout.spec.ts`:** Moving from the cart to checkout and completing payment.
- **`contact-us.spec.ts`:** Submitting the contact form, checking required fields, and uploading files.
- **`visual.spec.ts`:** Comparing live screenshots against baseline snapshots (`visual.spec.ts-snapshots/`) for the header, login page, and contact page across Windows and Linux.
- **`accessibility.spec.ts`:** Checking pages against accessibility rules using Axe.
- **`network-mocking.spec.ts`:** Simulating server responses and network changes to verify how the UI reacts.

---

## 📂 Folder Layout

````text
playwright-ecommerce-automation-main/
├── .github/workflows/playwright.yml   # GitHub Actions CI pipeline
├── config/env.ts                      # Environment & URL settings
├── fixtures/index.ts                  # Custom Playwright fixtures
├── pages/                             # Page Object Model classes
├── testdata/                          # JSON test data & sample files
├── tests/                             # Test specs & visual snapshots
├── utils/                             # API, Axe, network & data helpers
├── reports/                           # Generated HTML test reports
├── playwright.config.ts               # Playwright settings (browsers, retries, reporters)
├── tsconfig.json                      # TypeScript settings
└── package.json                       # Dependencies & scripts

## 3. Setup
```bash
git clone https://github.com/sufiyan-akbani/playwright-ecommerce-automation.git
cd playwright-ecommerce-automation
npm install
npx playwright install --with-deps      # downloads Chromium, Firefox, WebKit
npm run test:ui
````

## 4. Running tests

| Goal                                 | Command                                                  |
| ------------------------------------ | -------------------------------------------------------- |
| All tests, all browsers              | `npm test`                                               |
| One browser                          | `npm run test:chromium` / `test:firefox` / `test:webkit` |
| Smoke only                           | `npm run test:smoke`                                     |
| Regression only                      | `npm run test:regression`                                |
| Accessibility                        | `npm run test:a11y`                                      |
| Visual (first time create baselines) | `npm run visual:update` then `npm run test:visual`       |
| One file                             | `npx playwright test tests/auth.spec.ts`                 |
| One test by title                    | `npx playwright test -g "TC05"`                          |
| Headed / UI mode / Debug             | `npm run test:headed` / `test:ui` / `test:debug`         |
| Open HTML report                     | `npm run report`                                         |

## 9. CI/CD

`.github/workflows/playwright.yml` runs the browser matrix on push/PR, retries twice, and uploads the `reports/` folder as an artifact.
