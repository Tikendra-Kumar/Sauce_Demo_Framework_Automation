const { test, expect } = require('../../fixtures/test');
const { default: AxeBuilder } = require('@axe-core/playwright');

async function seriousViolations(page) {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa'])
    .analyze();

  return results.violations
    .filter((v) => ['serious', 'critical'].includes(v.impact))
    .map((v) => `${v.id}: ${v.help} (${v.nodes.length} nodes)`);
}

test.describe('Accessibility', { tag: '@a11y' }, () => {
  test('login page', async ({ page, loginPage }) => {
    await loginPage.goto();
    const violations = await seriousViolations(page);
    expect(violations).toEqual([]);
  });

  test('inventory page', async ({ loggedIn }) => {
    // Use the `loggedIn` page returned by your fixture (or `page`)
    const violations = await seriousViolations(loggedIn);
    expect(violations).toEqual([]);
  });
});