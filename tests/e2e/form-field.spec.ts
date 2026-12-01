import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('form-field：标签、提示、错误与可访问性关联', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);
  await captureStep(page, testInfo, '01-entry');

  const basic = page.locator('#app');
  const appId = basic.locator('#app-id');
  const appField = appId.locator('xpath=ancestor::*[contains(@class,"u-form-field")]');
  await expect(appField.locator('.u-form-field__label')).toContainText('应用 ID：');
  await expect(appId).toHaveAttribute(
    'aria-describedby',
    await appField.locator('.u-form-field__message').getAttribute('id'),
  );

  const email = basic.locator('#email');
  const emailField = email.locator('xpath=ancestor::*[contains(@class,"u-form-field")]');
  await expect(email).toHaveAttribute('required', '');
  await expect(emailField.locator('.u-form-field__required')).toHaveText('必填');

  const callback = basic.locator('#callback');
  const callbackField = callback.locator('xpath=ancestor::*[contains(@class,"u-form-field")]');
  await expect(callback).toHaveAttribute('aria-invalid', 'true');
  await expect(callbackField.locator('.u-form-field__message')).toHaveAttribute('role', 'alert');
  await expect(callback).toHaveAttribute(
    'aria-describedby',
    await callbackField.locator('.u-form-field__message').getAttribute('id'),
  );
  await captureStep(page, testInfo, '02-basic');

  const features = page.locator('#features');
  const custom = features.locator('#custom-label');
  const customField = custom.locator('xpath=ancestor::*[contains(@class,"u-form-field")]');
  await expect(custom).toHaveAttribute(
    'aria-labelledby',
    await customField.locator('.u-form-field__label').getAttribute('id'),
  );
  const textarea = features.locator('textarea');
  const textareaField = textarea.locator('xpath=ancestor::*[contains(@class,"u-form-field")]');
  await expect(textarea).toHaveAttribute(
    'aria-describedby',
    await textareaField.locator('.u-form-field__message').getAttribute('id'),
  );
  const fieldName = features.locator('#field-name');
  const nameField = fieldName.locator('xpath=ancestor::*[contains(@class,"u-form-field")]');
  await expect(fieldName).toHaveAttribute('aria-invalid', 'true');
  await expect(fieldName).toHaveAttribute('required', '');
  await expect(fieldName).toHaveAttribute(
    'aria-describedby',
    await nameField.locator('.u-form-field__message').getAttribute('id'),
  );
  await captureStep(page, testInfo, '03-features');

  expect(errors).toEqual([]);
});
