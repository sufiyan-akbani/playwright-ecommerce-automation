# Instructions for GitHub Copilot / AI agents working in this repo
- Language: TypeScript, Playwright Test. Never use `waitForTimeout` / hard sleeps.
- Follow Page Object Model: selectors and actions live in `pages/`, assertions on page state may live there too (`expectX`), tests only orchestrate.
- Locator priority: `getByTestId` (data-qa) > `getByRole` > `getByLabel`/`getByText` > CSS. Never XPath.
- Import `test`/`expect` from `@fixtures`, not from `@playwright/test`.
- Test data comes from `testdata/*.json` or `utils/dataGenerator.ts`; no hard-coded credentials.
- Use web-first assertions (`await expect(locator).toBeVisible()`), and wrap logical phases in `test.step`.
- Tag tests with `@smoke`, `@regression`, `@a11y`, `@visual`.
