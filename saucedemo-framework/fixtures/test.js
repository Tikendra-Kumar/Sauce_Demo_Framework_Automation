const base = require('@playwright/tests');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const data = require('../data/testData');

const test = base.test.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  // Starts a test already logged in
  loggedIn: async ({ loginPage, page }, use) => {
    await loginPage.goto();
    await loginPage.login(data.users.standard, data.password);
    await base.expect(page).toHaveURL(/inventory/);
    await use(page); // Pass a value (like page) so the fixture resolves cleanly
  },
});

module.exports = { test, expect: base.expect, data };
