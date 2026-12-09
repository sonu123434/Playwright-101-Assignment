const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class InputFormPage extends BasePage {
  constructor(page) {
    super(page);
    this.submitButton = page.getByRole('button', { name: 'Submit', exact: true });
    this.name = page.getByRole('textbox', { name: 'Name', exact: true });
    this.email = page.getByRole('textbox', { name: 'Email*' });
    this.password = page.getByPlaceholder('Password');
    this.company = page.getByRole('textbox', { name: 'Company', exact: true });
    this.website = page.getByRole('textbox', { name: 'Website', exact: true });
    this.country = page.getByRole('combobox');
    this.city = page.getByRole('textbox', { name: 'City', exact: true });
    this.addressOne = page.getByRole('textbox', { name: 'Address 1' });
    this.addressTwo = page.getByRole('textbox', { name: 'Address 2' });
    this.state = page.getByPlaceholder('State');
    this.zipCode = page.getByPlaceholder('Zip code');
    this.successMessage = page.getByText('Thanks for contacting us, we will get back to you shortly.', { exact: true });
  }

  async submitEmptyForm() {
    await this.submitButton.click();
  }

  async expectEmptyFormValidation() {
    const nameIsInvalid = await this.name.evaluate((element) => !element.checkValidity());
    expect(nameIsInvalid).toBe(true);
  }

  async fillForm(data) {
    await this.name.fill(data.name);
    await this.email.fill(data.email);
    await this.password.fill(data.password);
    await this.company.fill(data.company);
    await this.website.fill(data.website);
    await this.country.selectOption({ label: data.country });
    await this.city.fill(data.city);
    await this.addressOne.fill(data.addressOne);
    await this.addressTwo.fill(data.addressTwo);
    await this.state.fill(data.state);
    await this.zipCode.fill(data.zipCode);
  }

  async submitForm() {
    await this.submitButton.click();
  }

  async expectSuccess() {
    await expect(this.successMessage).toBeVisible({ timeout: 10_000 });
  }
}

module.exports = { InputFormPage };
