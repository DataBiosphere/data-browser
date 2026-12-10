import type { Locator, Page } from "@playwright/test";
import { TEST_IDS } from "./constants";
import { columnHeaderName, escapeRegExp, stripSortText } from "./utils";

/**
 * Returns the link of the export method card with the given title.
 * @param page - Page.
 * @param title - Card title, which is also the link's accessible name.
 * @returns The card link locator.
 */
export function getCard(page: Page, title: string): Locator {
  return page.getByRole("link", { exact: true, name: title });
}

/**
 * Returns the column header with the given name, whether or not the column is sorted: the sorted column's accessible
 * name ends with visually hidden sort text.
 * @param page - Page.
 * @param name - Column name.
 * @returns The column header locator.
 */
export function getColumnHeader(page: Page, name: string): Locator {
  return page.getByRole("columnheader", { name: columnHeaderName(name) });
}

/**
 * Returns the column header names, in display order, without the sorted column's sort text.
 * @param page - Page.
 * @returns The column names.
 */
export async function getColumnHeaderNames(page: Page): Promise<string[]> {
  return (await page.getByRole("columnheader").allInnerTexts()).map(
    stripSortText
  );
}

/**
 * Returns the cell at the given column index in the table body's first row,
 * the row that holds the `table-first-cell` test ID.
 * @param page - Page.
 * @param columnIndex - Zero-indexed column position.
 * @returns The first-row cell locator.
 */
export function getFirstRowCell(page: Page, columnIndex: number): Locator {
  return page
    .getByRole("row")
    .filter({ has: page.getByTestId(TEST_IDS.TABLE_FIRST_CELL) })
    .getByRole("cell")
    .nth(columnIndex);
}

/**
 * Returns the level 3 heading whose text is exactly the given text.
 * @param page - Page.
 * @param headingText - Heading text.
 * @returns The heading locator.
 */
export function getHeadingWithText(page: Page, headingText: string): Locator {
  return page.getByRole("heading", {
    exact: true,
    level: 3,
    name: headingText,
  });
}

/**
 * Returns the tab whose visible text is exactly the given tab name. Matches on
 * text, not accessible name, because a selected tab's tooltip replaces its
 * accessible name with the tab description.
 * @param page - Page.
 * @param tabName - Tab name.
 * @returns The tab locator.
 */
export function getTab(page: Page, tabName: string): Locator {
  return page
    .getByRole("tab")
    .filter({ hasText: new RegExp(`^${escapeRegExp(tabName)}$`) });
}
