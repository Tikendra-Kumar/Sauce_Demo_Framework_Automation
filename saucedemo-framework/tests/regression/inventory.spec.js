const { test, expect, data } = require('../../fixtures/test');

test.describe('Inventory', { tag: '@regression' }, () => {
  test.beforeEach(async ({ loggedIn, inventoryPage }) => {
    await expect(loggedIn).toHaveURL(/inventory/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('sorts by price low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    const prices = await inventoryPage.getPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('sorts by name Z to A', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('za');
    const names = await inventoryPage.names.allTextContents();
    expect(names).toEqual([...names].sort((a, b) => b.localeCompare(a)));
  });

  test('add then remove updates the cart badge', async ({ inventoryPage }) => {
    await inventoryPage.addToCart(data.products.backpack);
    await inventoryPage.addToCart(data.products.bikeLight);
    await expect(inventoryPage.cartBadge).toHaveText('2');
    await inventoryPage.remove(data.products.backpack);
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });
});
