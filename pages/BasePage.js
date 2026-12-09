const { expect } = require('@playwright/test');

class BasePage {
  constructor(page) {
    this.page = page;
  }

  async navigate(url) {
    await this.page.goto(url, { waitUntil: 'networkidle', timeout: 45_000 });
  }

  async expectUrl(pattern) {
    await expect(this.page).toHaveURL(pattern);
  }
}

module.exports = { BasePage };
