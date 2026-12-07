import { test, expect } from '@playwright/test';
import { isCellSelected, getCellValue, findEmptyCell, getEmptyCellCount } from './helpers/basic_helpers';

test('select difficulty and start new game', async ({ page }) => {
  await page.goto('/')

  // Get initial difficulty and determine a new difficulty
  const initialDifficulty = await page.getByTestId('current-difficulty-value').textContent();
  const newDifficulty = initialDifficulty === 'Easy' ? 'Medium' : 'Easy';

  // Select difficulty level from dropdown and click the start button
  await page.getByTestId('difficulty-select').selectOption(newDifficulty);
  await page.getByRole('button', { name: 'Start' }).click();
  await expect(
    page.getByTestId('current-difficulty-value'),
    `Difficulty display should update to "${newDifficulty}"`
  ).toContainText(newDifficulty);
});

test('select and unselect cell', async ({ page }) => {
  await page.goto('/')
  expect(await isCellSelected(page, 1, 1), 'Cell should not be initially selected').toBe(false);
  await page.locator('#cell-1-1').click();
  expect(await isCellSelected(page, 1, 1), 'Cell should be selected after click').toBe(true);
  await page.locator('#cell-1-1').click();
  expect(await isCellSelected(page, 1, 1), 'Cell should not be selected after clicking again').toBe(false);
});

test('enter cell value with softkeys', async ({ page }) => {
  await page.goto('/')

  // Find and select an empty cell
  const { row, col } = await findEmptyCell(page);
  await page.locator(`#cell-${row}-${col}`).click();
  expect(await isCellSelected(page, row, col), 'Cell should be selected after click').toBe(true);
  
  // Enter a value using the softkeys
  await page.getByRole('button', { name: '1' }).click();

  //  Verify cell value is updated
  await expect
    .poll(() => getCellValue(page, row, col), {
      message: `Cell (${row}, ${col}) should update to "1"`,
    })
    .toBe('1');
});

test('enter cell value with hardkeys', async ({ page }) => {
  await page.goto('/')

  // Find and select an empty cell
  const { row, col } = await findEmptyCell(page);
  await page.locator(`#cell-${row}-${col}`).click();
  expect(await isCellSelected(page, row, col), 'Cell should be selected after click').toBe(true);
  
  // Enter a value using the hardkeys
  await page.keyboard.type('2');

  //  Verify cell value is updated
  await expect
    .poll(() => getCellValue(page, row, col), {
      message: `Cell (${row}, ${col}) should update to "2"`,
    })
    .toBe('2');
});

test('complete a game flow using hints', async ({ page }) => {
  await page.goto('/')

  // Verify puzzle solved popup is not displayed initially
  const winModal = page.getByTestId('win-modal-popup');
  await expect(winModal, 'Puzzle solved popup should not be visible initially').toBeHidden();

  // Fill empty cells using hints until the puzzle is solved
  const initialEmptyCount = await getEmptyCellCount(page);
  expect(initialEmptyCount, 'Initial empty cell count should be greater than 0').toBeGreaterThan(0);
  const hintButton = page.getByRole('button', { name: 'Hint' });
  for (let i = 0; i < initialEmptyCount; i++) {
    await hintButton.click();
  }

  // Verify puzzle solved popup is displayed and close it
  await expect(winModal, 'Puzzle solved popup should be visible after solving').toBeVisible();
  await expect(winModal.getByTestId('win-modal-title'), 'Puzzle solved popup title should be correct').toHaveText('Puzzle Solved!');
  await page.getByRole('button', { name: 'Close' }).click();
  await expect(winModal, 'Puzzle solved popup should not be visible after closing').toBeHidden();
});