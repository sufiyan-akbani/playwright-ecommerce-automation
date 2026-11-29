import { Page, expect } from '@playwright/test';

/**
 * Parent of every page object. Holds behaviour shared by all pages: navigation and the site header
 * (login state, logout, delete account). Child pages only add what is unique to them.
 */
export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  protected get nav() {
    return this.page.locator('.navbar-nav');
  }

  async goto(path: string): Promise<void> {
    await this.page.goto(path);
  }

  async expectLoggedInAs(name: string): Promise<void> {
    await expect(this.nav.getByText('Logged in as')).toContainText(name);
  }

  async expectLoggedOut(): Promise<void> {
    await expect(this.nav.getByRole('link', { name: 'Signup / Login' })).toBeVisible();
  }

  async logout(): Promise<void> {
    await this.nav.getByRole('link', { name: 'Logout' }).click();
    await expect(this.page).toHaveURL(/\/login/);
  }

  async deleteAccount(): Promise<void> {
    await this.nav.getByRole('link', { name: 'Delete Account' }).click();
    await expect(this.page.getByTestId('account-deleted')).toBeVisible();
  }

  async openCartFromHeader(): Promise<void> {
    await this.nav.getByRole('link', { name: 'Cart' }).click();
    await expect(this.page).toHaveURL(/view_cart/);
  }
}
