const { test, expect } = require('../fixtures/test-fixtures');

const message = 'Welcome to TestMu AI';

test('Scenario 1 - Simple Form Demo', async ({ playgroundPage, simpleFormPage, page }) => {
  await playgroundPage.open();
  await playgroundPage.openSimpleFormDemo();
  await simpleFormPage.expectUrl(/simple-form-demo/);

  await simpleFormPage.submitMessage(message);
  await simpleFormPage.expectMessage(message);
  await expect(page).toHaveURL(/simple-form-demo/);
});
