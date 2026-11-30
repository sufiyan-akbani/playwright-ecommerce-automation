import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
  private get loginHeading() {
    return this.page.getByRole("heading", { name: "Login to your account" });
  }
  private get signupHeading() {
    return this.page.getByRole("heading", { name: "New User Signup!" });
  }

  async open(): Promise<void> {
    await this.goto("/login");
    await expect(this.loginHeading).toBeVisible();
    await expect(this.signupHeading).toBeVisible();
  }

  async login(email: string, password: string): Promise<void> {
    await this.page.getByTestId("login-email").fill(email);
    await this.page.getByTestId("login-password").fill(password);
    await this.page.getByTestId("login-button").click();
  }

  async startSignup(name: string, email: string): Promise<void> {
    await this.page.getByTestId("signup-name").fill(name);
    await this.page.getByTestId("signup-email").fill(email);
    await this.page.getByTestId("signup-button").click();
  }

  async expectLoginError(message: string): Promise<void> {
    await expect(this.page.getByText(message)).toBeVisible();
  }
}
