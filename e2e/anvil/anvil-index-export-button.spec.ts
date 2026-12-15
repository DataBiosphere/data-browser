import type { ElementHandle, Locator, Page, Response } from "@playwright/test";
import { expect, test } from "@playwright/test";
import { MUI_CLASSES, TEST_IDS } from "../features/common/constants";
import { getCard } from "../features/common/locators";
import { ANVIL_TABS } from "./anvil-tabs";
import { TITLE_TEXT_REQUEST_FILE_MANIFEST_SELECTED_DATA } from "./common/constants";
import { expectExportSectionsAligned } from "./common/utils";

const TIMEOUT_DOWNLOAD = 10000;
const TIMEOUT_EXPORT_REQUEST = 60000;

test.describe("AnVIL Data Explorer Export", () => {
  test("downloads a file manifest from the files tab", async ({ page }) => {
    test.setTimeout(120000);
    await page.goto(ANVIL_TABS.FILES.url);

    const exportButton = page.getByTestId(TEST_IDS.EXPORT_BUTTON);
    await expect(exportButton).toBeVisible();
    await exportButton.click();

    // Select the file manifest export method.
    const card = getCard(page, TITLE_TEXT_REQUEST_FILE_MANIFEST_SELECTED_DATA);
    await expect(card).not.toHaveClass(/Mui-disabled/);
    await card.click();
    await page.waitForURL((url) =>
      url.pathname.endsWith("/export/download-manifest")
    );

    // Complete the export request form.
    const prepareButton = page.getByRole("button", {
      exact: true,
      name: "Prepare Manifest",
    });
    await expect(prepareButton).toBeVisible();
    await makeMinimalExportRequest(page, prepareButton);

    // Click the download link and check that a download starts.
    const downloadLink = page.getByRole("link", {
      exact: true,
      name: "Download Manifest",
    });
    await expect(downloadLink).toBeEnabled({ timeout: TIMEOUT_EXPORT_REQUEST });
    // Without its own timeout, waitForEvent would wait for the whole test timeout.
    const downloadPromise = page.waitForEvent("download", {
      timeout: TIMEOUT_DOWNLOAD,
    });
    await downloadLink.click();
    const download = await downloadPromise;
    // Cancel the download; the test only needs it to start.
    await download.cancel();
  });

  test("Verifies that the Selected Data Summary on the export page displays the same label and count as the summary on the BioSamples tab", async ({
    page,
  }) => {
    await page.goto("/biosamples");
    await page.waitForURL(/\/biosamples/);
    await Promise.all([waitForTestId(page, TEST_IDS.ENTITY_SUMMARY)]);

    // Export button should be visible.
    const button = page.getByTestId(TEST_IDS.EXPORT_BUTTON);
    await expect(button).toBeVisible();

    // Summary should be visible.
    const summaryLocator = page.getByTestId(TEST_IDS.ENTITY_SUMMARY);
    await expect(summaryLocator).toBeVisible();

    // Get each summary span's inner text.
    const innerTexts = await summaryLocator
      .locator(MUI_CLASSES.TYPOGRAPHY) // Retrieves the count and label and omits the dot separator.
      .allTextContents();

    // Pair each summary item's label and count by iterating through the text contents
    // two at a time, and store them as [label, count] tuples in the summary array.
    const summary: [string, string][] = [];
    for (let i = 0; i < innerTexts.length; i += 2) {
      summary.push([innerTexts[i + 1], innerTexts[i]]);
    }

    // Click the export button and wait for the summary API to be called.
    await Promise.all([
      button.click(),
      page.waitForURL(/\/export/),
      page.waitForResponse(urlOrPredicate),
      waitForTestId(page, TEST_IDS.EXPORT_SUMMARY),
    ]);

    // Export summary should be visible.
    const exportSummaryLocator = page.getByTestId(TEST_IDS.EXPORT_SUMMARY);
    await expect(exportSummaryLocator).toBeVisible();

    // Test that each summary item is present in the export summary
    // with corresponding count.
    for (const [label, count] of summary) {
      // Total file size summary item has no label.
      if (!label) continue;
      const summaryItem = exportSummaryLocator
        .locator("> div")
        .filter({ hasText: label });
      await expect(summaryItem).toBeVisible();
      await expect(summaryItem).toContainText(count, { timeout: 5000 });
    }
  });

  // eslint-disable-next-line sonarjs/assertions-in-tests -- asserts in `expectExportSectionsAligned` (#5186)
  test("lines up the export page's Export and Download sections with the title at desktop and mobile widths", async ({
    page,
  }) => {
    await page.goto("/export");

    await expectExportSectionsAligned(page);
  });
});

/**
 * Fills the export request form with the fewest checkboxes selected, then
 * clicks the request button: every checkbox outside the table, and only the
 * first row's checkbox in the table.
 * @param page - Page.
 * @param requestButton - Button that submits the export request.
 */
async function makeMinimalExportRequest(
  page: Page,
  requestButton: Locator
): Promise<void> {
  await expect(requestButton).toBeEnabled();
  await expect(page.getByRole("table")).toHaveCount(1);

  // locator.all() does not wait, so wait for the checkboxes to render first.
  const nonTableCheckboxLocator = page.locator(
    "input[type='checkbox']:not(table input[type='checkbox'])"
  );
  await expect(nonTableCheckboxLocator.first()).toBeVisible();
  const nonTableCheckboxes = await nonTableCheckboxLocator.all();
  for (const checkbox of nonTableCheckboxes) {
    await checkbox.click();
    await expect(checkbox).toBeChecked();
    await expect(checkbox).toBeEnabled();
  }

  // The table's first checkbox is "select all"; the second is the first row's.
  const tableCheckboxLocator = page.getByRole("table").getByRole("checkbox");
  await expect(tableCheckboxLocator.nth(1)).toBeVisible();
  const tableCheckboxes = await tableCheckboxLocator.all();
  const [selectAllCheckbox, firstRowCheckbox, ...otherCheckboxes] =
    tableCheckboxes;
  await firstRowCheckbox.click();
  await expect(firstRowCheckbox).toBeChecked();
  await expect(firstRowCheckbox).toBeEnabled();
  for (const checkbox of [selectAllCheckbox, ...otherCheckboxes]) {
    await expect(checkbox).not.toBeChecked();
    await expect(checkbox).toBeEnabled();
  }

  await expect(requestButton).toBeEnabled();
  await requestButton.click();
}

/**
 * Checks if the response is the index summary API.
 * @param r - Response.
 * @returns boolean.
 */
function urlOrPredicate(r: Response): boolean {
  return r.url().includes("/index/summary") && r.status() === 200;
}

/**
 * Waits for a locator to be visible.
 * @param page - Page.
 * @param testId - Test ID.
 * @returns Promise<void>.
 */
function waitForTestId(
  page: Page,
  testId: string
): Promise<ElementHandle<HTMLElement | SVGElement>> {
  return page.waitForSelector(`[data-testid="${testId}"]`, {
    state: "visible",
  });
}
