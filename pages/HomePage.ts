import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  async open(): Promise<void> {
    await this.goto('/');
    await expect(this.page).toHaveTitle(/Automation Exercise/);
  }

  async openContactUsFromHeader(): Promise<void> {
    await this.nav.getByRole('link', { name: 'Contact us' }).click();
    await expect(this.page).toHaveURL(/contact_us/);
  }
}
