# Responsible AI usage log

| Area | AI generated | Human improvement |
|---|---|---|
| Registration flow | Raw codegen script with absolute XPath & fixed waits | Moved to `SignupPage`, `getByTestId`, removed waits, unique data via faker |
| Cart tests | Linear script, hard-coded product name | Names read dynamically, web-first assertions, `test.step` |
| Network tests | Mocked endpoint but never asserted | Added assertions and a real-response-modification scenario |
| a11y | Simple "expect 0 violations" | Impact-level config + baseline ratchet + report attachment |
| Review | - | Every AI change reviewed, type-checked (`npm run typecheck`) and executed before commit |

## Prompt that works well with Playwright MCP
"Using the Playwright MCP server, open https://automationexercise.com, explore the Contact Us flow, then draft a Playwright TypeScript test
following the rules in .github/copilot-instructions.md. Use getByTestId (data-qa) locators and no waitForTimeout."

## Guardrails
Never accept AI code blindly; verify locators exist, remove hard-coded secrets/data, ensure tests are independent and deterministic.
