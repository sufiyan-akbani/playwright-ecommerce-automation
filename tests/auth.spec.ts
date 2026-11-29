import { test, expect } from '@fixtures';
import { generateUser } from '../utils/dataGenerator';
import { deleteUserViaApi } from '../utils/apiHelper';
import invalidLogins from '../testdata/invalidLogins.json';

test.describe('Authentication', () => {
  test('TC01 - Register, verify login, logout, re-login and delete account @smoke @regression',
    async ({ loginPage, signupPage, homePage, request }) => {
      const user = generateUser();
      try {
        await test.step('Register a new user through the UI', async () => {
          await loginPage.open();
          await loginPage.startSignup(user.name, user.email);
          await signupPage.fillAccountInformation(user);
          await signupPage.expectAccountCreated();
          await signupPage.continueToHome();
        });
        await test.step('User is logged in after registration', async () => {
          await homePage.expectLoggedInAs(user.name);
        });
        await test.step('Logout, then login again with the new credentials', async () => {
          await homePage.logout();
          await loginPage.login(user.email, user.password);
          await homePage.expectLoggedInAs(user.name);
        });
        await test.step('Delete the account', async () => {
          await homePage.deleteAccount();
        });
      } finally {
        await deleteUserViaApi(request, user.email, user.password); // safety net if a step failed mid-way
      }
    });

  test('TC02 - Login with valid credentials and logout @smoke @regression', async ({ testUser, loginPage }) => {
    await loginPage.open();
    await loginPage.login(testUser.email, testUser.password);
    await loginPage.expectLoggedInAs(testUser.name);
    await loginPage.logout();
    await loginPage.expectLoggedOut();
  });

  // TC03 - data driven: one test definition, one generated test per row in testdata/invalidLogins.json
  for (const data of invalidLogins) {
    test(`TC03 - Login rejected: ${data.scenario} @regression`, async ({ page, loginPage }) => {
      await loginPage.open();
      await loginPage.login(data.email, data.password);
      await loginPage.expectLoginError(data.expectedError);
      await expect(page).toHaveURL(/\/login/);
    });
  }

  test('TC03b - Login rejected: wrong password for an existing user @regression', async ({ testUser, loginPage }) => {
    await loginPage.open();
    await loginPage.login(testUser.email, 'definitely-wrong');
    await loginPage.expectLoginError('Your email or password is incorrect!');
  });
});
