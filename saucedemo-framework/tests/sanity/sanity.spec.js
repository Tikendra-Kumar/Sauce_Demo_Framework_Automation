const { test, expect, data } = require('../../fixtures/test');

test.describe('Sanity', { tag: '@sanity' }, () => {
  test.beforeEach(async ({ loggedIn, inventoryPage }) => {
    await expect(loggedIn).toHaveURL(/inventory/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('add a product to the cart', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(data.products.backpack);
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await inventoryPage.cartLink.click();
    await expect(cartPage.items).toContainText(data.products.backpack);
  });

  test('logout returns to login page', async ({ inventoryPage, loginPage }) => {
    await inventoryPage.logout();
    await expect(loginPage.loginButton).toBeVisible();
  });
});
