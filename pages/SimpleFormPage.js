const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class SimpleFormPage extends BasePage {
  constructor(page) {
    super(page);
    this.messageInput = page.getByRole('textbox', { name: 'Please enter your Message' });
    this.submitButton = page.getByRole('button', { name: 'Get Checked Value' });
    this.output = page.locator('#message');
  }

  async submitMessage(message) {
    await expect(this.messageInput).toBeVisible();
    await this.messageInput.fill(message);

    for (let attempt = 0; attempt < 2; attempt += 1) {
      await expect(this.submitButton).toBeEnabled();
      await this.submitButton.click();

      const displayed = await this.output.textContent().catch(() => '');
      if (displayed?.trim() === message) return;
      await this.page.waitForTimeout(500);
    }

    await expect(this.output).toHaveText(message, { timeout: 10_000 });
  }

  async expectMessage(message) {
    await expect.poll(async () => this.output.textContent(), { timeout: 10_000 }).toBe(message);
  }
}

module.exports = { SimpleFormPage };
