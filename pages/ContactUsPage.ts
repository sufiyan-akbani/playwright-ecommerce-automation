import path from 'path';
import { expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { ContactData } from '../utils/types';

type ContactField = 'name' | 'email' | 'subject' | 'message';

export class ContactUsPage extends BasePage {
  async open(): Promise<void> {
    await this.goto('/contact_us');
    await expect(this.page.getByRole('heading', { name: 'Get In Touch' })).toBeVisible();
  }

  async fill(data: ContactData, attachment = false): Promise<void> {
    await this.page.getByTestId('name').fill(data.name);
    await this.page.getByTestId('email').fill(data.email);
    await this.page.getByTestId('subject').fill(data.subject);
    await this.page.getByTestId('message').fill(data.message);
    if (attachment) {
      await this.page.locator('input[name="upload_file"]').setInputFiles(
        path.resolve(__dirname, '../testdata/files/sample.txt'),
      );
    }
  }

  /** Valid submit: the site shows a native confirm() dialog which we must accept. */
  async submit(): Promise<void> {
    this.page.once('dialog', (dialog) => dialog.accept());
    await this.page.getByTestId('submit-button').click();
  }

  /** Invalid submit: the browser blocks it before any dialog, so no dialog handler is needed. */
  async submitExpectingValidationError(): Promise<void> {
    await this.page.getByTestId('submit-button').click();
  }

  async expectSuccess(): Promise<void> {
    await expect(this.page.locator('.status.alert-success')).toContainText(
      'Success! Your details have been submitted successfully.',
    );
  }

  async expectNoSuccess(): Promise<void> {
    await expect(this.page.locator('.status.alert-success')).toHaveCount(0);
  }

  /** Uses the browser's own HTML5 constraint validation API. */
  async isFieldValid(field: ContactField): Promise<boolean> {
    return this.page.getByTestId(field).evaluate((el) => (el as HTMLInputElement).validity.valid);
  }
}
