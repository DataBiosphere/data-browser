import { expect, test } from "@playwright/test";
import { TEST_IDS } from "../features/common/constants";
import {
  getColumnHeader,
  getFirstRowCell,
  getTab,
} from "../features/common/locators";
import type { TabDescription } from "../testInterfaces";
import { ANVIL_TAB_LIST, ANVIL_TABS } from "./anvil-tabs";

test.describe("AnVIL tab navigation", () => {
  for (const tab of ANVIL_TAB_LIST) {
    test(`shows the ${tab.tabName} columns after clicking its tab`, async ({
      page,
    }) => {
      await page.goto(getStartTab(tab).url);
      await page.getByTestId(TEST_IDS.TABLE_FIRST_CELL).waitFor();
      await expect(getFirstRowCell(page, 1)).toBeVisible();

      await getTab(page, tab.tabName).click();
      await expect(page).toHaveURL(tab.url);
      await expect(getTab(page, tab.tabName)).toHaveAttribute(
        "aria-selected",
        "true"
      );
      await expect(page.getByTestId(TEST_IDS.ENTITY_SUMMARY)).toBeVisible();

      const columns = Object.values(tab.preselectedColumns);
      for (const column of columns) {
        await expect(getColumnHeader(page, column.name)).toBeVisible();
      }
      // A tab with an empty first column has one header with no column description.
      await expect(page.getByRole("columnheader")).toHaveCount(
        columns.length + (tab.emptyFirstColumn ? 1 : 0)
      );
    });
  }
});

/**
 * Returns the tab to start on before clicking the given tab: Datasets, or
 * Activities when the given tab is Datasets.
 * @param tab - Tab to click.
 * @returns The tab to start on.
 */
function getStartTab(tab: TabDescription): TabDescription {
  return tab === ANVIL_TABS.DATASETS
    ? ANVIL_TABS.ACTIVITIES
    : ANVIL_TABS.DATASETS;
}
