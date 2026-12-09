const { test } = require('../fixtures/test-fixtures');

test('Scenario 2 - Drag and drop slider to 95', async ({ playgroundPage, sliderPage }) => {
  await playgroundPage.open();
  await playgroundPage.openSliderDemo();

  await sliderPage.setSliderTo(95);
  await sliderPage.expectValue(95);
});
