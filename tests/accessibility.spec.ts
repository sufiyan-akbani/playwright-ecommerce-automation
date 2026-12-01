import { test, expect } from "@fixtures";
import { scanAccessibility, blockingViolations } from "../utils/axeHelper";
import pages from "../testdata/pages.json";

test.describe("Accessibility @a11y", () => {
  for (const { name, path } of pages) {
    test(`A11Y - ${name} page has no blocking violations`, async ({
      page,
    }, testInfo) => {
      await page.goto(path);
      await page.waitForLoadState("domcontentloaded");

      const violations = await scanAccessibility(page, testInfo, name);
      const blocking = blockingViolations(violations);
      console.log(`Blocking a11y violations on ${path}:`, blocking);
      expect(blocking, `Blocking a11y violations on ${path}`).toEqual([]);
    });
  }
});
