import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('form-field：labelWidth 数值与字符串宽度变量', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');
  const scope = page.locator('#coverage-form-field');
  await expect(scope.locator('.u-form-field')).toHaveCount(2);

  const numeric = scope.locator('#coverage-form-field-numeric');
  const stringField = scope.locator('#coverage-form-field-string');
  await expect(numeric.locator('.u-form-field__label')).toHaveText('数值宽度');
  await expect(stringField.locator('.u-form-field__label')).toHaveText('字符串宽度');

  const numericWidth = await numeric.evaluate((element) =>
    (element as HTMLElement).style.getPropertyValue('--uilo-form-label-width'),
  );
  const stringWidth = await stringField.evaluate((element) =>
    (element as HTMLElement).style.getPropertyValue('--uilo-form-label-width'),
  );
  expect(numericWidth).toBe('calc(120 * var(--uilo-unit))');
  expect(stringWidth).toBe('160px');

  await scope.scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '01-label-width', {
    selector: '#coverage-form-field-numeric',
  });

  expect(errors).toEqual([]);
});
