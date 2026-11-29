import { test } from '@fixtures';
import payment from '../testdata/payment.json';

test.describe('Checkout and order placement', () => {
  test('TC06 - Logged-in user places an order end-to-end @smoke @regression',
    async ({ loggedInUser, productsPage, cartPage, checkoutPage, paymentPage }) => {
      await productsPage.open();
      const product = await productsPage.productNameAt(0);

      await test.step('Add product and go to cart', async () => {
        await productsPage.addToCartAt(0);
        await productsPage.viewCartFromModal();
        await cartPage.expectItemCount(1);
        await cartPage.expectContains(product);
      });

      await test.step('Review delivery address and order', async () => {
        await cartPage.proceedToCheckout();
        await checkoutPage.expectDeliveryAddress(loggedInUser);
        await checkoutPage.expectOrderContains(product);
        await checkoutPage.addComment('Automated order - please do not ship');
      });

      await test.step('Pay and validate order confirmation', async () => {
        await checkoutPage.placeOrder();
        await paymentPage.pay(payment);
        await paymentPage.expectOrderPlaced();
      });
    });

  test('TC06b - Guest user is asked to login before checkout @regression',
    async ({ productsPage, cartPage }) => {
      await productsPage.open();
      await productsPage.addToCartAt(0);
      await productsPage.viewCartFromModal();
      await cartPage.proceedToCheckout();
      await cartPage.expectLoginPromptForGuest();
    });
});
