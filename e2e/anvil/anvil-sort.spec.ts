import type { Locator, Page } from "@playwright/test";
import { expect, test } from "@playwright/test";
import { MUI_CLASSES, TEST_IDS } from "../features/common/constants";
import { getFirstRowCell } from "../features/common/locators";
import type { TabDescription } from "../testInterfaces";
import { ANVIL_TAB_LIST } from "./anvil-tabs";

const HIDDEN_OPACITY = "0";

interface SortableColumn {
  name: string;
  position: number;
}

test.describe("AnVIL column sort", () => {
  for (const tab of ANVIL_TAB_LIST) {
    test(`keeps the first row visible when sorting each column on the ${tab.tabName} tab`, async ({
      page,
    }) => {
      await page.goto(tab.url);
      await page.getByTestId(TEST_IDS.TABLE_FIRST_CELL).waitFor();

      const columnNames = await getVisibleColumnNames(page, tab);
      const configuredNames = Object.values(tab.preselectedColumns).map(
        ({ name }) => name
      );
      expect(
        columnNames.filter((name) => !configuredNames.includes(name))
      ).toEqual([]);

      // Column positions skip the unnamed first column; cell indexes do not.
      const firstColumnOffset = tab.emptyFirstColumn ? 1 : 0;
      let previousSortIcon: Locator | undefined;
      for (const { name, position } of getSortableColumns(columnNames, tab)) {
        const sortLabel = getSortLabel(page, name);
        const sortIcon = sortLabel.locator(MUI_CLASSES.TABLE_SORT_LABEL_ICON);
        // The table starts sorted by its first column, so only that column's icon shows.
        if (position === 0) {
          await expect(sortIcon).not.toHaveCSS("opacity", HIDDEN_OPACITY);
        } else {
          await expect(sortIcon).toHaveCSS("opacity", HIDDEN_OPACITY);
        }
        // dispatchEvent because the table loading component sometimes intercepts a click.
        await sortLabel.dispatchEvent("click");
        await expect(
          getFirstRowCell(page, position + firstColumnOffset)
        ).toBeVisible();
        if (previousSortIcon) {
          await expect(previousSortIcon).toHaveCSS("opacity", HIDDEN_OPACITY);
        }
        await expect(sortIcon).not.toHaveCSS("opacity", HIDDEN_OPACITY);
        previousSortIcon = sortIcon;
      }
    });
  }
});

/**
 * Returns the sortable columns among the visible column names, with each
 * column's position in the list.
 * @param columnNames - Visible column names, in display order.
 * @param tab - Tab whose preselected columns say which columns are sortable.
 * @returns The sortable columns' names and positions.
 */
function getSortableColumns(
  columnNames: string[],
  tab: TabDescription
): SortableColumn[] {
  const sortableNames = Object.values(tab.preselectedColumns)
    .filter(({ sortable }) => sortable)
    .map(({ name }) => name);
  return columnNames
    .map((name, position) => ({ name, position }))
    .filter(({ name }) => sortableNames.includes(name));
}

/**
 * Returns the sort label of the column header with the given name.
 * @param page - Page.
 * @param columnName - Column name.
 * @returns The sort label locator.
 */
function getSortLabel(page: Page, columnName: string): Locator {
  return page
    .getByRole("columnheader", { exact: true, name: columnName })
    .locator(MUI_CLASSES.TABLE_SORT_LABEL);
}

/**
 * Returns the visible column header names, without the unnamed first column
 * on tabs that have one.
 * @param page - Page.
 * @param tab - Tab.
 * @returns The column names, in display order.
 */
async function getVisibleColumnNames(
  page: Page,
  tab: TabDescription
): Promise<string[]> {
  const names = (await page.getByRole("columnheader").allInnerTexts()).map(
    (name) => name.trim()
  );
  return names.slice(tab.emptyFirstColumn ? 1 : 0);
}
