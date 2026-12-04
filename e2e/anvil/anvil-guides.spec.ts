import { expect, test } from "@playwright/test";
import { GUIDES_NAVIGATION } from "../../site-config/anvil-cmg/dev/layout/navigationItem";

test.describe("AnVIL guides", () => {
  for (const guide of GUIDES_NAVIGATION) {
    test(`lists every guide in the sidebar and selects ${guide.label} on its page`, async ({
      page,
    }) => {
      await page.goto(guide.url);
      // The sidebar's links are its list item buttons; guide content can link to the same guides.
      const sidebarLinks = page.locator("a.MuiListItemButton-root");
      await expect(sidebarLinks).toHaveText(
        GUIDES_NAVIGATION.map(({ label }) => label)
      );
      for (const [i, item] of GUIDES_NAVIGATION.entries()) {
        await expect(sidebarLinks.nth(i)).toHaveAttribute("href", item.url);
      }
      await expect(sidebarLinks.and(page.locator(".Mui-selected"))).toHaveText([
        guide.label,
      ]);
    });
  }

  test("shows the tabular big data export guide, selected in the sidebar", async ({
    page,
  }) => {
    await page.goto("/guides/tabular-big-data-export");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Working with tabular big data that can't be completely exported from the AnVIL Data Explorer to Terra"
    );
    await expect(
      page.locator("a.MuiListItemButton-root.Mui-selected")
    ).toHaveText(["Tabular Big Data Export"]);
  });
});
