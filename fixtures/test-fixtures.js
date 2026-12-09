const { test: base, expect } = require('@playwright/test');
const { PlaygroundPage } = require('../pages/PlaygroundPage');
const { SimpleFormPage } = require('../pages/SimpleFormPage');
const { SliderPage } = require('../pages/SliderPage');
const { InputFormPage } = require('../pages/InputFormPage');

const test = base.extend({
  playgroundPage: async ({ page }, use) => {
    await use(new PlaygroundPage(page));
  },
  simpleFormPage: async ({ page }, use) => {
    await use(new SimpleFormPage(page));
  },
  sliderPage: async ({ page }, use) => {
    await use(new SliderPage(page));
  },
  inputFormPage: async ({ page }, use) => {
    await use(new InputFormPage(page));
  },
});

module.exports = { test, expect };
