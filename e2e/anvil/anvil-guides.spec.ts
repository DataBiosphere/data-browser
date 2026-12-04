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

  test("lists every guide in the mobile Help & Documentation > Guides menu", async ({
    page,
  }) => {
    await page.setViewportSize({ height: 844, width: 390 });
    await page.goto("/guides");
    await page.getByRole("button", { name: "Open menu" }).click();
    await page
      .getByRole("dialog", { name: "Menu" })
      .getByText("Guides", { exact: true })
      .click();
    // The Guides submenu opens in its own dialog, headed by a "Guides" back button.
    const menu = page
      .getByRole("dialog")
      .filter({ has: page.getByRole("button", { name: "Guides" }) });
    for (const { label, url } of GUIDES_NAVIGATION) {
      await expect(
        menu.getByRole("link", { exact: true, name: label })
      ).toHaveAttribute("href", url);
    }
    await expect(
      menu.getByRole("link", { exact: true, name: "Tabular Big Data Export" })
    ).toBeVisible();
  });
});
