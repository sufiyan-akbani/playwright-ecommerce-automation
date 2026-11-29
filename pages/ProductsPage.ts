import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  private get cards() { return this.page.locator('.features_items .product-image-wrapper'); }
  private get cartModal() { return this.page.locator('#cartModal'); }

  async open(): Promise<void> {
    await this.goto('/products');
    await expect(this.page.getByRole('heading', { name: 'All Products' })).toBeVisible();
  }

  async search(term: string): Promise<void> {
    await this.page.locator('#search_product').fill(term);
    await this.page.locator('#submit_search').click();
    await expect(this.page.getByRole('heading', { name: 'Searched Products' })).toBeVisible();
  }

  async resultCount(): Promise<number> {
    return this.cards.count();
  }

  async resultNames(): Promise<string[]> {
    return this.cards.locator('.productinfo p').allTextContents();
  }

  async productNameAt(index: number): Promise<string> {
    return (await this.cards.nth(index).locator('.productinfo p').innerText()).trim();
  }

  /** The "Add to cart" button lives in a hover overlay, so hover first (mimics a real user). */
  async addToCartAt(index: number): Promise<void> {
    const card = this.cards.nth(index);
    await card.hover();
    await card.locator('.product-overlay .add-to-cart').click();
    await expect(this.cartModal).toBeVisible();
  }

  async continueShopping(): Promise<void> {
    await this.cartModal.getByRole('button', { name: 'Continue Shopping' }).click();
    await expect(this.cartModal).toBeHidden();
  }

  async viewCartFromModal(): Promise<void> {
    await this.cartModal.getByRole('link', { name: 'View Cart' }).click();
    await expect(this.page).toHaveURL(/view_cart/);
  }
}
