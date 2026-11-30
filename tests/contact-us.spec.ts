import { test, expect } from '../fixtures';
import { faker } from '@faker-js/faker';
import { ContactData } from '../utils/types';
import validationCases from '../testdata/contactValidation.json';

const validData = (): ContactData => ({
  name: faker.person.fullName(),
  email: faker.internet.email({ provider: 'example.com' }),
  subject: 'Order enquiry',
  message: 'Hello, I would like to know the status of my order.',
});

test.describe('Contact Us form', () => {
  test('TC07 - Submit the form with valid data and an attachment @smoke @regression',
    async ({ homePage, contactUsPage }) => {
      await homePage.open();
      await homePage.openContactUsFromHeader();
      await contactUsPage.fill(validData(), true);
      await contactUsPage.submit();
      await contactUsPage.expectSuccess();
    });

  // TC07b - data driven negative validation (HTML5 required / email format)
  for (const c of validationCases) {
    test(`TC07b - Form is blocked when ${c.scenario} @regression`, async ({ contactUsPage }) => {
      await contactUsPage.open();
      await contactUsPage.fill({ ...validData(), ...c.override });
      await contactUsPage.submitExpectingValidationError();

      await contactUsPage.expectNoSuccess();
      expect(await contactUsPage.isFieldValid(c.field as 'name' | 'email' | 'subject' | 'message')).toBe(false);
    });
  }
});
