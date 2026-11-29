import { test as base, expect } from '@playwright/test';
import { ENV } from '../config/env';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { SignupPage } from '../pages/SignupPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { PaymentPage } from '../pages/PaymentPage';
import { ContactUsPage } from '../pages/ContactUsPage';
import { createUserViaApi, deleteUserViaApi } from '../utils/apiHelper';
import { generateUser } from '../utils/dataGenerator';
import { blockAds } from '../utils/networkHelper';
import { UserData } from '../utils/types';

type PageFixtures = {
  homePage: HomePage;
  loginPage: LoginPage;
  signupPage: SignupPage;
  productsPage: ProductsPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  paymentPage: PaymentPage;
  contactUsPage: ContactUsPage;
};

type DataFixtures = {
  /** A brand-new registered user (created via API, deleted after the test). Browser is NOT logged in. */
  testUser: UserData;
  /** Same as testUser but the browser session is already logged in via the UI. */
  loggedInUser: UserData;
};

export const test = base.extend<PageFixtures & DataFixtures>({
  // Override the built-in context: every test automatically blocks flaky 3rd-party ad traffic.
  context: async ({ context }, use) => {
    if (ENV.blockAds) await blockAds(context);
    await use(context);
  },

  homePage: async ({ page }, use) => use(new HomePage(page)),
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  signupPage: async ({ page }, use) => use(new SignupPage(page)),
  productsPage: async ({ page }, use) => use(new ProductsPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  paymentPage: async ({ page }, use) => use(new PaymentPage(page)),
  contactUsPage: async ({ page }, use) => use(new ContactUsPage(page)),

  testUser: async ({ request }, use) => {
    const user = generateUser();
    await createUserViaApi(request, user); // setup
    await use(user);
    await deleteUserViaApi(request, user.email, user.password); // teardown (always runs)
  },

  loggedInUser: async ({ testUser, loginPage }, use) => {
    await loginPage.open();
    await loginPage.login(testUser.email, testUser.password);
    await loginPage.expectLoggedInAs(testUser.name);
    await use(testUser);
  },
});

export { expect };
