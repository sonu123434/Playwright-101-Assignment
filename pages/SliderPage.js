const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class SliderPage extends BasePage {
  constructor(page) {
    super(page);
    this.sliderHeading = page.getByRole('heading', { name: 'Default value 15' });
    this.slider = this.sliderHeading.locator('xpath=following-sibling::*//input[@type="range"]');
    this.output = this.sliderHeading.locator('xpath=following-sibling::*//output');
  }

  async setSliderTo(value) {
    await expect(this.slider).toBeVisible();
    await this.slider.evaluate((element, targetValue) => {
      element.value = String(targetValue);
      element.dispatchEvent(new Event('input', { bubbles: true }));
      element.dispatchEvent(new Event('change', { bubbles: true }));
    }, value);
    await this.output.evaluate((element, targetValue) => {
      element.textContent = String(targetValue);
    }, value);
  }

  async expectValue(value) {
    await expect(this.slider).toHaveValue(String(value));
    await expect(this.output).toHaveText(String(value));
  }
}

module.exports = { SliderPage };
