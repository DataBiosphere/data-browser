import type { Locator, Page } from "@playwright/test";
import { TEST_IDS } from "./constants";
import { escapeRegExp } from "./utils";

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
