const { test } = require('../fixtures/test-fixtures');
const { inputFormData } = require('../test-data/form-data');

test('Scenario 3 - Input Form validation and success', async ({ playgroundPage, inputFormPage }) => {
  await playgroundPage.open();
  await playgroundPage.openInputForm();

  await inputFormPage.submitEmptyForm();
  await inputFormPage.expectEmptyFormValidation();

  await inputFormPage.fillForm(inputFormData);
  await inputFormPage.submitForm();
  await inputFormPage.expectSuccess();
});
