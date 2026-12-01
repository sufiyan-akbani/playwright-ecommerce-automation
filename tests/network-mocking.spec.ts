import { test, expect } from "@fixtures";

test.describe("Network interception and mocking", () => {
  test("TC08a - Mock the products API with a custom payload @regression", async ({
    page,
    homePage,
  }) => {
    await homePage.open();
    await page.route("**/api/productsList", (route) =>
      route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          responseCode: 200,
          products: [{ id: 999, name: "Mock Product", price: "Rs. 1" }],
        }),
      }),
    );

    const data = await page.evaluate(async () =>
      (await fetch("/api/productsList")).json(),
    );
    expect(data.products).toHaveLength(1);
    expect(data.products[0].name).toBe("Mock Product");
  });

  test("TC08b - Simulate a 500 backend failure @regression", async ({
    page,
    homePage,
  }) => {
    await homePage.open();
    await page.route("**/api/productsList", (route) =>
      route.fulfill({
        status: 500,
        contentType: "application/json",
        body: '{"error":"boom"}',
      }),
    );

    const status = await page.evaluate(
      async () => (await fetch("/api/productsList")).status,
    );
    expect(status).toBe(500);
  });

  test("TC08c - Modify a real server response and verify the UI reflects it @regression", async ({
    page,
  }) => {
    await page.route("**/products", async (route) => {
      const response = await route.fetch(); // call the real server...
      const body = (await response.text()).replace(
        /Blue Top/g,
        "Mocked Blue Top",
      ); // ...tweak the HTML
      await route.fulfill({
        response,
        body,
        headers: { ...response.headers() },
      });
    });

    await page.goto("/products");
    await expect(page.getByText("Mocked Blue Top").first()).toBeVisible();
  });

  test("TC08d - Page remains usable when images are blocked @regression", async ({
    page,
    productsPage,
  }) => {
    await page.route("**/*.{png,jpg,jpeg,webp,svg}", (route) => route.abort());
    await productsPage.open();
    expect(await productsPage.resultCount()).toBeGreaterThan(0);
  });
});
