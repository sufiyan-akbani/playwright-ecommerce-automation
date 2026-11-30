import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { PaymentData } from "../utils/types";

export class PaymentPage extends BasePage {
  async pay(card: PaymentData): Promise<void> {
    await expect(this.page).toHaveURL(/payment/);
    await this.page.getByTestId("name-on-card").fill(card.nameOnCard);
    await this.page.getByTestId("card-number").fill(card.cardNumber);
    await this.page.getByTestId("cvc").fill(card.cvc);
    await this.page.getByTestId("expiry-month").fill(card.expiryMonth);
    await this.page.getByTestId("expiry-year").fill(card.expiryYear);
    await this.page.getByTestId("pay-button").click();
  }

  async expectOrderPlaced(): Promise<void> {
    await expect(this.page.getByTestId("order-placed")).toContainText(
      "Order Placed",
    );
    await expect(
      this.page.getByText("Congratulations! Your order has been confirmed!"),
    ).toBeVisible();
  }
}
