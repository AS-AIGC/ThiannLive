import { expect, test } from '@playwright/test';

test('ThiannLive branding is visible on the sign-in screen', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle('ThiannLive — Speak Freely. Understand Instantly.');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    'Real-time multilingual captioning and AI translation for seamless global dialogue'
  );
  await expect(page.locator('.auth-brand')).toHaveText('ThiannLive');
  await expect(page.locator('.auth-product-panel h2')).toHaveText('Speak Freely. Understand Instantly.');
  await expect(page.locator('.auth-product-copy')).toHaveText(
    'Real-time multilingual captioning and AI translation for seamless global dialogue'
  );
  await expect(page.locator('.auth-product-panel h2')).toBeVisible();
});
