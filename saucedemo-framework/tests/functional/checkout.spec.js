const { test, expect, data } = require('../../fixtures/test');

test.describe('Checkout', { tag: '@regression' }, () => {
  test.beforeEach(async ({ loggedIn, inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(data.products.backpack);
    await inventoryPage.cartLink.click();
    await cartPage.checkout();
    await expect(loggedIn).toHaveURL(/checkout-step-one/);
  });

  test('completes an order', async ({ checkoutPage }) => {
    await checkoutPage.fillDetails(data.customer);
    await checkoutPage.finishButton.click();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('requires a first name', async ({ checkoutPage }) => {
    await checkoutPage.fillDetails({ ...data.customer, firstName: '' });
    await expect(checkoutPage.error).toContainText('First Name is required');
  });
});
