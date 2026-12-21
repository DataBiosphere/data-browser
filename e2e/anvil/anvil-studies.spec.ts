import { expect, Locator, Page, test } from "@playwright/test";
import { ENTITY_ROUTE } from "../../site-config/anvil-cmg/dev/index/constants";
import { MUI_CLASSES, TEST_IDS } from "../features/common/constants";
import { escapeRegExp } from "../features/common/utils";
import {
  CHIP_TEXT_ACCESS_GRANTED,
  CHIP_TEXT_ACCESS_REQUIRED,
} from "./common/constants";

const DBGAP_REQUEST_URL = "https://dbgap.ncbi.nlm.nih.gov/aa/wga.cgi";
const FIND_STUDIES = "Find studies";
const GET_ACCESS = "Get access";
const LOGIN_REMINDER = "Access to data explorer is limited";
const MATCHING_DONORS_CELL = `${MUI_CLASSES.TABLE_CELL}:nth-child(4)`;
const MY_STUDIES = "My studies";

test.describe("AnVIL studies, signed out", () => {
  test("redirects the root to Find studies and shows both header links", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page).toHaveURL(`/${ENTITY_ROUTE.ALL_STUDIES}`);
    const header = page.locator("header");
    await expect(
      header.getByRole("link", { name: FIND_STUDIES })
    ).toHaveAttribute("href", `/${ENTITY_ROUTE.ALL_STUDIES}`);
    await expect(
      header.getByRole("link", { name: MY_STUDIES })
    ).toHaveAttribute("href", `/${ENTITY_ROUTE.DATASETS}`);
  });

  test("lists datasets the user can and can't open on Find studies", async ({
    page,
  }) => {
    await goToList(page, ENTITY_ROUTE.ALL_STUDIES);
    const granted = getRows(page, CHIP_TEXT_ACCESS_GRANTED).first();
    const required = getRows(page, CHIP_TEXT_ACCESS_REQUIRED).first();
    await expect(granted).toBeVisible();
    await expect(required).toBeVisible();
  });

  test("links Build cohort to the dataset and shows its matching donor count", async ({
    page,
  }) => {
    await goToList(page, ENTITY_ROUTE.ALL_STUDIES);
    const row = getRows(page, CHIP_TEXT_ACCESS_GRANTED).first();
    await expect(
      row.getByRole("link", { name: "Build cohort" })
    ).toHaveAttribute("href", /^\/datasets\/[0-9a-f-]+$/);
    await expect(row.locator(MATCHING_DONORS_CELL)).toHaveText(/^[\d,]+$/);
  });

  test("links Get access to dbGaP and blurs the matching donor count", async ({
    page,
  }) => {
    await goToList(page, ENTITY_ROUTE.ALL_STUDIES);
    const row = getRows(page, CHIP_TEXT_ACCESS_REQUIRED)
      .filter({ has: page.getByRole("link", { name: GET_ACCESS }) })
      .first();
    await expect(row.getByRole("link", { name: GET_ACCESS })).toHaveAttribute(
      "href",
      new RegExp(`^${escapeRegExp(DBGAP_REQUEST_URL)}\\?adddataset=phs\\d+`)
    );
    await expect(
      row.locator(`${MATCHING_DONORS_CELL} ${MUI_CLASSES.TYPOGRAPHY}`)
    ).toHaveCSS("filter", "blur(6px)");
  });

  test("disables Get access for a dataset with no dbGaP ID", async ({
    page,
  }) => {
    await goToList(page, ENTITY_ROUTE.ALL_STUDIES);
    const row = getRows(page, CHIP_TEXT_ACCESS_REQUIRED)
      .filter({ has: page.getByRole("button", { name: GET_ACCESS }) })
      .first();
    await expect(row.getByRole("button", { name: GET_ACCESS })).toBeDisabled();
  });

  test("lists only datasets the user can open on My studies, with the sign-in reminder", async ({
    page,
  }) => {
    await goToList(page, ENTITY_ROUTE.DATASETS);
    await expect(page.getByText(LOGIN_REMINDER)).toBeVisible();
    await expect(getRows(page, CHIP_TEXT_ACCESS_GRANTED).first()).toBeVisible();
    await expect(getRows(page, CHIP_TEXT_ACCESS_REQUIRED)).toHaveCount(0);
  });
});

/**
 * Returns the table body rows whose text includes the given access.
 * @param page - Playwright page object.
 * @param access - Access chip text, "Granted" or "Required".
 * @returns Locator for the rows.
 */
function getRows(page: Page, access: string): Locator {
  return page
    .locator(`${MUI_CLASSES.TABLE_BODY} ${MUI_CLASSES.TABLE_ROW}`)
    .filter({ hasText: access });
}

/**
 * Opens the given list and waits for its first row.
 * @param page - Playwright page object.
 * @param route - Entity route.
 */
async function goToList(page: Page, route: string): Promise<void> {
  await page.goto(`/${route}`);
  await page.getByTestId(TEST_IDS.TABLE_FIRST_CELL).waitFor();
}
