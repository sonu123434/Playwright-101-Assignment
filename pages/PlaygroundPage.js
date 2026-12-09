const { BasePage } = require('./BasePage');

class PlaygroundPage extends BasePage {
  constructor(page) {
    super(page);
  }

  async open() {
    await this.navigate('https://www.testmuai.com/selenium-playground/');
  }

  async openSimpleFormDemo() {
    await this.page.getByRole('link', { name: 'Simple Form Demo' }).click();
  }

  async openSliderDemo() {
    await this.page.getByText('Drag & Drop Sliders', { exact: true }).click();
  }

  async openInputForm() {
    await this.page.getByRole('link', { name: 'Input Form Submit' }).click();
  }
}

module.exports = { PlaygroundPage };
