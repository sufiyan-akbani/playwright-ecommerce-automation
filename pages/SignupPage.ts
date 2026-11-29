import { expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { UserData } from '../utils/types';

export class SignupPage extends BasePage {
  async fillAccountInformation(user: UserData): Promise<void> {
    const p = this.page;
    await expect(p.getByText('Enter Account Information')).toBeVisible();

    await p.locator(user.title === 'Mr' ? '#id_gender1' : '#id_gender2').check();
    await p.getByTestId('password').fill(user.password);
    await p.getByTestId('days').selectOption(user.birthDay);
    await p.getByTestId('months').selectOption(user.birthMonth);
    await p.getByTestId('years').selectOption(user.birthYear);
    await p.locator('#newsletter').check();

    await p.getByTestId('first_name').fill(user.firstName);
    await p.getByTestId('last_name').fill(user.lastName);
    await p.getByTestId('company').fill(user.company);
    await p.getByTestId('address').fill(user.address1);
    await p.getByTestId('address2').fill(user.address2);
    await p.getByTestId('country').selectOption(user.country);
    await p.getByTestId('state').fill(user.state);
    await p.getByTestId('city').fill(user.city);
    await p.getByTestId('zipcode').fill(user.zipcode);
    await p.getByTestId('mobile_number').fill(user.mobile);

    await p.getByTestId('create-account').click();
  }

  async expectAccountCreated(): Promise<void> {
    await expect(this.page.getByTestId('account-created')).toHaveText('Account Created!');
  }

  async continueToHome(): Promise<void> {
    await this.page.getByTestId('continue-button').click();
  }
}
