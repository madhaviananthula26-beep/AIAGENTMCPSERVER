import { expect, test } from '@playwright/test';

test('login, add iphone X to cart, checkout and verify cart', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'Learning@830$3mK2');
  await page.click('#signInBtn');

  await page.waitForURL('**/angularpractice/shop');
  await expect(page.locator('app-card', { hasText: 'iphone X' })).toBeVisible();

  const iphoneCard = page.locator('app-card', { hasText: 'iphone X' });
  await iphoneCard.locator('button.btn-info').click();

  const checkoutNav = page.locator('a.nav-link.btn.btn-primary', { hasText: 'Checkout' });
  await expect(checkoutNav).toBeVisible();
  await checkoutNav.click();

  const checkoutTable = page.locator('table');
  await expect(checkoutTable).toBeVisible();

  const firstRowText = await checkoutTable.locator('tbody tr').first().locator('td').first().textContent();
  await expect(firstRowText).toContain('iphone X');

  // Confirm product appears in cart and total is present
  await expect(checkoutTable.locator('tbody tr')).toHaveCount(3);
  await expect(page.locator('text=Checkout')).toBeVisible();
});
