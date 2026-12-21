import { Locator, Page, Request, test } from "@playwright/test";
import { ANVIL_CMG_CATEGORY_KEY } from "../../site-config/anvil-cmg/category";
import { ROUTES } from "../../site-config/anvil-cmg/dev/export/routes";
import { ENTITY_ROUTE } from "../../site-config/anvil-cmg/dev/index/constants";
import { MUI_CLASSES } from "../features/common/constants";
import { getCard, getHeadingWithText } from "../features/common/locators";
import {
  BUTTON_TEXT_EXPORT,
  BUTTON_TEXT_REQUEST_ACCESS,
  BUTTON_TEXT_REQUEST_LINK,
  CHIP_TEXT_ACCESS_GRANTED,
  CHIP_TEXT_ACCESS_REQUIRED,
  DatasetAccess,
  TITLE_TEXT_ANALYZE_IN_TERRA,
  TITLE_TEXT_REQUEST_FILE_MANIFEST,
} from "./common/constants";
import { expect } from "./common/matchers";

const { describe } = test;

const API_ENDPOINT_SUMMARY = "summary";

/**
 * The list each access is picked from: My studies lists only datasets the user can open, so a dataset the user can't
 * open comes from Find studies. Each list's dataset title link is in a different column.
 */
const DATASET_LIST: Record<DatasetAccess, { linkCell: string; route: string }> =
  {
    [CHIP_TEXT_ACCESS_GRANTED]: {
      linkCell: "first-child",
      route: ENTITY_ROUTE.DATASETS,
    },
    [CHIP_TEXT_ACCESS_REQUIRED]: {
      linkCell: "nth-child(2)",
      route: ENTITY_ROUTE.ALL_STUDIES,
    },
  };

describe("Dataset", () => {
  test("hides request access button when only duos would apply", async ({
    page,
  }) => {
    // DUOS is disabled (see RequestAccess/utils.ts). The required-access sample
    // in this catalog has no dbGaP identifier, so the button has no remaining
    // options and should not render.
    await goToDataset(page, CHIP_TEXT_ACCESS_REQUIRED);

    const exportButton = getLinkWithText(page, BUTTON_TEXT_REQUEST_ACCESS);
    await expect(exportButton).toHaveCount(0);
  });

  test("displays export button", async ({ page }) => {
    await goToDataset(page, CHIP_TEXT_ACCESS_GRANTED);

    // Confirm export button is visible.
    const exportButton = getLinkWithText(page, BUTTON_TEXT_EXPORT);
    await expect(exportButton).toBeVisible();
  });

  test("displays login to export method", async ({ page }) => {
    await goToDataset(page, CHIP_TEXT_ACCESS_REQUIRED);

    // Navigate to the choose export method page.
    await goToDatasetSubpath(page, "/export");

    // Confirm the login alert is displayed.
    await expect(
      page.locator(
        `${MUI_CLASSES.ALERT}:has-text("To export this dataset, please sign in and, if necessary, request access.")`
      )
    ).toBeVisible();
  });

  test("displays export method", async ({ page }) => {
    await goToDataset(page, CHIP_TEXT_ACCESS_GRANTED);

    // Confirm export button is visible and click it.
    await clickLink(page, BUTTON_TEXT_EXPORT);

    // Confim Terra and file manifest export methods are listed.
    await expect(
      getHeadingWithText(page, TITLE_TEXT_ANALYZE_IN_TERRA)
    ).toBeVisible();
    await expect(
      getHeadingWithText(page, TITLE_TEXT_REQUEST_FILE_MANIFEST)
    ).toBeVisible();
  });

  test("displays export method selected data", async ({ page }) => {
    await goToDataset(page, CHIP_TEXT_ACCESS_GRANTED);

    // Wait for the summary request once the export button is clicked.
    const [request] = await Promise.all([
      page.waitForRequest((request) =>
        request.url().includes(API_ENDPOINT_SUMMARY)
      ),
      clickLink(page, BUTTON_TEXT_EXPORT),
    ]);

    // Confirm summary request has dataset ID request param.
    verifySummaryRequest(request);
  });

  test("displays login to download file manifest", async ({ page }) => {
    await goToDataset(page, CHIP_TEXT_ACCESS_REQUIRED);

    // Navigate to the export file manifest page.
    await goToDatasetSubpath(page, ROUTES.MANIFEST_DOWNLOAD);

    // Confirm the login alert is displayed.
    await expect(
      page.locator(
        `${MUI_CLASSES.ALERT}:has-text("To download this dataset manifest, please sign in and, if necessary, request access.")`
      )
    ).toBeVisible();
  });

  test("displays download file manifest", async ({ page }) => {
    await goToDataset(page, CHIP_TEXT_ACCESS_GRANTED);

    // Confirm export button is visible and click it.
    await clickLink(page, BUTTON_TEXT_EXPORT);

    // Click the file manifest card and wait for navigation in a single race —
    // attaching the URL listener before the click avoids a Firefox-only flake
    // where the SPA navigation completes before the listener can register.
    await Promise.all([
      page.waitForURL((url) => url.pathname.endsWith(ROUTES.MANIFEST_DOWNLOAD)),
      getCard(page, TITLE_TEXT_REQUEST_FILE_MANIFEST).click(),
    ]);

    // Confirm the file manifest page is loaded: check there is one button to request the manifest.
    const buttons = page.locator(`${MUI_CLASSES.BUTTON}`, {
      hasText: BUTTON_TEXT_REQUEST_LINK,
    });

    // Ensure there is exactly one button.
    await expect(buttons).toHaveCount(1);

    // Ensure the button is visible.
    await expect(buttons).toBeVisible();
  });

  test("displays download file manifest selected data", async ({ page }) => {
    await goToDataset(page, CHIP_TEXT_ACCESS_GRANTED);

    // Confirm export button is visible and click it.
    await clickLink(page, BUTTON_TEXT_EXPORT);

    // Wait for the summary request once the file manifest button is clicked.
    const [request] = await Promise.all([
      page.waitForRequest((request) =>
        request.url().includes(API_ENDPOINT_SUMMARY)
      ),
      getCard(page, TITLE_TEXT_REQUEST_FILE_MANIFEST).click(),
    ]);

    // Confirm summary request has dataset ID request param.
    verifySummaryRequest(request);
  });

  test("displays analyze in Terra", async ({ page }) => {
    await goToDataset(page, CHIP_TEXT_ACCESS_GRANTED);

    // Confirm export button is visible and click it.
    await clickLink(page, BUTTON_TEXT_EXPORT);

    // Click the Terra card and wait for navigation in a single race — same
    // defence as the manifest test above: attaching the URL listener before
    // the click avoids a Firefox-only flake where the SPA navigation
    // completes before the listener can register.
    await Promise.all([
      page.waitForURL((url) => url.pathname.endsWith(ROUTES.TERRA)),
      getCard(page, TITLE_TEXT_ANALYZE_IN_TERRA).click(),
    ]);

    // Confirm the analyze in Terra page is loaded: check for form elements.
    await expect(page.locator(MUI_CLASSES.FORM_CONTROL).first()).toBeVisible();
  });

  test("displays analyze in Terra selected data", async ({ page }) => {
    await goToDataset(page, CHIP_TEXT_ACCESS_GRANTED);

    // Confirm export button is visible and click it.
    await clickLink(page, BUTTON_TEXT_EXPORT);

    // Wait for the summary request once the file manifest button is clicked.
    const [request] = await Promise.all([
      page.waitForRequest((request) =>
        request.url().includes(API_ENDPOINT_SUMMARY)
      ),
      getCard(page, TITLE_TEXT_ANALYZE_IN_TERRA).click(),
    ]);

    // Confirm summary request has dataset ID request param.
    verifySummaryRequest(request);
  });

  test("lines up the export page's Export and Download sections with the title at desktop and mobile widths", async ({
    page,
  }) => {
    await goToDataset(page, CHIP_TEXT_ACCESS_GRANTED);
    await goToDatasetSubpath(page, "/export");

    await expect(page).toHaveAlignedExportSections();
  });
});

/**
 * Click the link with the given text.
 * @param page - Playwright page object.
 * @param buttonText - The text of the button to click.
 */
async function clickLink(page: Page, buttonText: string): Promise<void> {
  await getLinkWithText(page, buttonText).click();
}

/**
 * Return the link with the given text.
 * @param page - Playwright page object.
 * @param buttonText - The text of the button to find.
 * @returns - Playwright locator object for the dataset export button
 */
function getLinkWithText(page: Page, buttonText: string): Locator {
  return page.locator(`a:has-text("${buttonText}")`);
}

/**
 * Select a dataset with the given access from its list (see DATASET_LIST) and navigate to it.
 * @param page - Playwright page object.
 * @param access - The access of the dataset, either "Granted" or "Required"
 */
async function goToDataset(page: Page, access: DatasetAccess): Promise<void> {
  const { linkCell, route } = DATASET_LIST[access];
  await page.goto(`/${route}`);
  // Find a dataset that user has access to.
  const datasetRow = page
    .locator(
      `${MUI_CLASSES.TABLE} ${MUI_CLASSES.TABLE_ROW}:has(${MUI_CLASSES.TABLE_CELL}:has-text("${access}"))`
    )
    .first();
  await expect(datasetRow).toBeVisible(); // Confirm at least one dataset has been found.
  const datasetLink = datasetRow.locator(
    `${MUI_CLASSES.TABLE_CELL}:${linkCell} a`
  );
  const datasetTitle = await datasetLink.innerText();
  await datasetLink.click();

  // Wait for the dataset detail page to load (specifically the dataset title).
  await page.waitForSelector(`h1:has-text("${datasetTitle}")`);
  // Wait for the detail page's replace that adds `?list=`; navigating on before it lands lets it overwrite the
  // next navigation. See DataBiosphere/findable-ui#1271.
  await expect(page).toHaveURL((url) => url.searchParams.get("list") === route);
}

/**
 * Navigate from the current dataset page to one of its subpages, keeping the URL's query (e.g. `?list=`).
 * @param page - Playwright page object.
 * @param subpath - Subpath to append to the dataset path, e.g. "/export".
 */
async function goToDatasetSubpath(page: Page, subpath: string): Promise<void> {
  const url = new URL(page.url());
  url.pathname += subpath;
  await page.goto(url.toString());
}

/**
 * Confirm dataset ID is in the /summary request URL.
 * @param request - The request object.
 */
function verifySummaryRequest(request: Request): void {
  // Grab the filters param from the request.
  const url = new URL(request.url());
  const paramValue = url.searchParams.get("filters") || "";

  // Validate dataset ID is in the filters query parameter.
  expect(paramValue).toContain(ANVIL_CMG_CATEGORY_KEY.DATASET_ID);
}
