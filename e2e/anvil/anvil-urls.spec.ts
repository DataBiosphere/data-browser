import { expect, test } from "@playwright/test";
import { getTab } from "../features/common/locators";
import { ANVIL_TAB_LIST } from "./anvil-tabs";

test.describe("AnVIL tab urls", () => {
  for (const tab of ANVIL_TAB_LIST) {
    test(`selects the ${tab.tabName} tab when its url is loaded`, async ({
      page,
    }) => {
      await page.goto(tab.url);
      await expect(getTab(page, tab.tabName)).toHaveAttribute(
        "aria-selected",
        "true"
      );
      for (const otherTab of ANVIL_TAB_LIST.filter((t) => t !== tab)) {
        await expect(getTab(page, otherTab.tabName)).toHaveAttribute(
          "aria-selected",
          "false"
        );
      }
    });
  }
});
