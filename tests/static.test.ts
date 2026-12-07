import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('/')

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle('Mini Sudoku App');
});

test('start button is visible', async ({ page }) => {
  await page.goto('/')

  // Expects page to have a visible Start button.
  await expect(page.getByRole('button', { name: 'Start' })).toBeVisible();
});

test('undo initially disabled', async ({ page }) => {
  await page.goto('/')

  // Expects page to have an Undo button that is initially disabled.
  await expect(page.locator('#undo')).toBeDisabled();
});

// Marking this test as fixme because the erase button enable/disable functionality is not yet implemented.
test.fixme('erase initially disabled', async ({ page }) => {
  await page.goto('/')

  // Expects page to have an Erase button that is initially disabled.
  await expect(page.locator('#erase-button')).toBeDisabled();
});

test('timer increments', async ({ page }) => {
  await page.goto('/')

  // Expects page to have a timer that increments every second.
  const timerValue = page.getByTestId('timer-value');
  const initialTime = await timerValue.textContent();
  await page.waitForTimeout(1100);
  const newTime = await timerValue.textContent();
  expect(newTime, 'Timer should advance from the initial time').not.toBe(initialTime);
});

