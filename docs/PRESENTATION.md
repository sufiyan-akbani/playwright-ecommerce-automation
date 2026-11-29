# Framework Presentation (10 slides - speaker notes)

1. **Context & goals** - client needs reliable critical journeys, cross-browser, clear reporting, scalable framework.
2. **Architecture** - tests -> fixtures -> pages -> utils/testdata/config (draw layered diagram). Tests never touch selectors.
3. **Why Playwright + TypeScript** - auto-wait, multi-browser, trace viewer, built-in API testing and mocking, type safety.
4. **POM design** - BasePage inheritance, `expectX` methods, small intention-revealing actions.
5. **Locator & sync strategy** - data-qa test ids > roles > text; web-first assertions, no sleeps.
6. **Fixtures & data** - API-created `testUser` with guaranteed teardown, `loggedInUser`, unique faker data, JSON data-driven tests.
7. **Advanced** - network mocking (4 scenarios), ad blocking at context level, axe-core with baseline ratchet, visual regression.
8. **Reporting & debugging** - HTML/JUnit/JSON, screenshots/video/trace; live demo of Trace Viewer on a failing test.
9. **CI/CD & scalability** - GitHub Actions browser matrix, tags (@smoke/@regression), env config, parallel by default.
10. **AI usage & next steps** - MCP/Copilot with guardrails (docs/AI_USAGE.md); storageState, mobile, Allure, Docker for visual baselines.
