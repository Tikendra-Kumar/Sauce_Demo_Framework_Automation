// const { test, expect, data } = require('../../fixtures/test');

// const cases = [
//   { title: 'locked out user', user: data.users.locked, pass: data.password, error: 'locked out' },
//   { title: 'wrong password', user: data.users.standard, pass: 'wrong', error: 'do not match' },
//   { title: 'empty username', user: '', pass: data.password, error: 'Username is required' },
//   { title: 'empty password', user: data.users.standard, pass: '', error: 'Password is required' },
// ];

// test.describe('Login', { tag: '@regression' }, () => {
//   for (const c of cases) {
//     test(`shows error for ${c.title}`, async ({ loginPage }) => {
//       await loginPage.goto();
//       await loginPage.login(c.user, c.pass);
//       await expect(loginPage.error).toContainText(c.error);
//     });
//   }
// });
const path = require('path');
const XLSX = require('xlsx');
const { test, expect } = require('../../fixtures/test');

// Load test cases from Excel
const workbook = XLSX.readFile(path.join(__dirname, '../../data/login_test_data.xlsx'));
const sheet = workbook.Sheets['LoginTestData'];
const cases = XLSX.utils.sheet_to_json(sheet, { defval: '' });

test.describe('Login', { tag: '@regression' }, () => {
  for (const c of cases) {
    test(`shows error for ${c.title}`, async ({ loginPage }) => {
      await loginPage.goto();
      await loginPage.login(String(c.user), String(c.pass));
      await expect(loginPage.error).toContainText(c.error);
    });
  }
});
