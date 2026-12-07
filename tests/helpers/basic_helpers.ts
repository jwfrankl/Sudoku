import { Page, Locator} from '@playwright/test';

const SELECTED_BG_CLASS = 'bg-[#E8F3FF]';

/**
 * Returns true if the cell is selected, false otherwise.
 */
export async function isCellSelected(page: Page, row: number, col: number): Promise<boolean> {
  // Intentionally using class to identify selection state to simulate testing app not designed for testability.
  const cell: Locator = page.locator(`#cell-${row}-${col}`);
  const classAttribute = await cell.getAttribute('class');
  if (!classAttribute) {
    return false;
  }

  const classes = classAttribute.split(/\s+/);
  return classes.includes(SELECTED_BG_CLASS);
}

/**
 * Returns the solved number as a string (e.g., "2"), or "" if the cell is blank or only has hints.
 */
export async function getCellValue(page: Page, row: number, col: number): Promise<string> {
  const valueSpan = page.locator(`#cell-${row}-${col} > span`);

  if ((await valueSpan.count()) === 0) {
    return '';
  }

  return (await valueSpan.innerText()).trim();
}

/**
 * Scans the board row by row and returns the first empty cell's coordinates.
 */
export async function findEmptyCell(page: Page): Promise<{ row: number; col: number }> {
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 6; col++) {
      const value = await getCellValue(page, row, col);
      if (value === '') {
        return { row, col };
      }
    }
  }

  throw new Error('No empty cells found on the board');
}

/**
 * Scans the board row by row determines the number of empty cells and returns the count.
 */
export async function getEmptyCellCount(page: Page, gridSize: number = 6): Promise<number> {
  let emptyCount = 0;

  for (let row = 0; row < gridSize; row++) {
    for (let col = 0; col < gridSize; col++) {
      const value = await getCellValue(page, row, col);
      if (value === '') {
        emptyCount++;
      }
    }
  }

  return emptyCount;
}

/**
 * Returns an array of active hint numbers (e.g., ["1", "3"]), or [] if none exist.
 */
export async function getCellHints(page: Page, row: number, col: number): Promise<string[]> {
  const hintSlots = page.locator(`#cell-${row}-${col} .grid-cols-3 > div`);

  // If the cell has a solved value, the hint grid isn't rendered
  if ((await hintSlots.count()) === 0) {
    return [];
  }

  // Grabs all 6 hints
  const allTexts = await hintSlots.allInnerTexts();
  return allTexts.map((text) => text.trim()).filter((text) => text !== '');
}
