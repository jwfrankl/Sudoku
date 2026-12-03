import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('http://localhost:3000');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle('Mini Sudoku App');
});

test('start button', async ({ page }) => {
  await page.goto('http://localhost:3000');

  // Expects page to have a Start button.
  await expect(page.getByRole('button', { name: 'Start' })).toBeVisible();
});
