import { test, expect } from "@fixtures";

// Visual baselines are rendered per-browser/per-OS, so we pin them to Chromium.
test.describe("Visual regression @visual", () => {
  test.skip(
    ({ browserName }) => browserName !== "chromium",
    "Visual baselines are Chromium-only",
  );

  test("VIS01 - Login page layout", async ({ page, loginPage }) => {
    await loginPage.open();
    await expect(page).toHaveScreenshot("login-page.png", {
      fullPage: true,
      mask: [page.locator("iframe")],
    });
  });

  test("VIS02 - Contact Us page layout", async ({ page, contactUsPage }) => {
    await contactUsPage.open();
    await expect(page).toHaveScreenshot("contact-us-page.png", {
      fullPage: true,
      mask: [page.locator("iframe")],
    });
  });

  test("VIS03 - Header component", async ({ page, loginPage }) => {
    await loginPage.open();
    await expect(page.locator("header#header")).toHaveScreenshot("header.png");
  });
});
