import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { UserData } from "../utils/types";

export class CheckoutPage extends BasePage {
  async expectDeliveryAddress(user: UserData): Promise<void> {
    await expect(this.page).toHaveURL(/checkout/);
    const box = this.page.locator("#address_delivery");
    for (const text of [
      `${user.firstName} ${user.lastName}`,
      user.address1,
      user.city,
      user.zipcode,
      user.mobile,
    ]) {
      await expect(box).toContainText(text);
    }
  }
  async expectOrderContains(productName: string): Promise<void> {
    await expect(this.page.locator("#cart_info")).toContainText(productName);
  }
  async addComment(comment: string): Promise<void> {
    await this.page.locator('textarea[name="message"]').fill(comment);
  }
  async placeOrder(): Promise<void> {
    await this.page.getByRole("link", { name: "Place Order" }).click();
    await expect(this.page).toHaveURL(/payment/);
  }
}
