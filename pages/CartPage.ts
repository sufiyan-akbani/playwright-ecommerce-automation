import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CartPage extends BasePage {
  private get cartItemRows() {
    return this.page.locator("#cart_info_table tbody tr");
  }
  async open(): Promise<void> {
    await this.goto("/view_cart");
  }
  async expectItemCount(count: number): Promise<void> {
    await expect(this.cartItemRows).toHaveCount(count);
  }
  async expectContains(productName: string): Promise<void> {
    await expect(this.cartItemRows.filter({ hasText: productName })).toHaveCount(1);
  }
  async expectNotContains(productName: string): Promise<void> {
    await expect(this.cartItemRows.filter({ hasText: productName })).toHaveCount(0);
  }
  async removeItem(productName: string): Promise<void> {
    await this.cartItemRows
      .filter({ hasText: productName })
      .locator(".cart_quantity_delete")
      .click();
    await this.expectNotContains(productName); // web-first assertion = built-in wait for the AJAX removal
  }
  async expectEmpty(): Promise<void> {
    await expect(this.page.locator("#empty_cart")).toContainText(
      "Cart is empty!",
    );
  }
  async proceedToCheckout(): Promise<void> {
    await this.page.locator("a.check_out").click();
  }
  async expectLoginPromptForGuest(): Promise<void> {
    await expect(
      this.page.getByRole("link", { name: "Register / Login" }),
    ).toBeVisible();
  }
}
