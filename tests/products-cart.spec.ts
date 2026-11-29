import { test, expect } from '@fixtures';
import searchTerms from '../testdata/searchTerms.json';

test.describe('Product search and cart', () => {
  // TC04 - data driven search
  for (const { term, minResults } of searchTerms) {
    test(`TC04 - Search returns relevant products for "${term}" @smoke @regression`, async ({ productsPage }) => {
      await productsPage.open();
      await productsPage.search(term);

      expect(await productsPage.resultCount()).toBeGreaterThanOrEqual(minResults);
      const names = await productsPage.resultNames();
      expect(names.some((n) => n.toLowerCase().includes(term))).toBeTruthy();
    });
  }

  test('TC04b - Search with no matches returns an empty result @regression', async ({ productsPage }) => {
    await productsPage.open();
    await productsPage.search('zzzz-no-such-product');
    expect(await productsPage.resultCount()).toBe(0);
  });

  test('TC05 - Add multiple products to cart and remove them @smoke @regression',
    async ({ productsPage, cartPage }) => {
      await productsPage.open();
      const first = await productsPage.productNameAt(0);
      const second = await productsPage.productNameAt(1);

      await test.step('Add two products', async () => {
        await productsPage.addToCartAt(0);
        await productsPage.continueShopping();
        await productsPage.addToCartAt(1);
        await productsPage.viewCartFromModal();
      });

      await test.step('Cart contains both products', async () => {
        await cartPage.expectItemCount(2);
        await cartPage.expectContains(first);
        await cartPage.expectContains(second);
      });

      await test.step('Remove products one by one', async () => {
        await cartPage.removeItem(first);
        await cartPage.expectItemCount(1);
        await cartPage.expectContains(second);
        await cartPage.removeItem(second);
        await cartPage.expectEmpty();
      });
    });
});
