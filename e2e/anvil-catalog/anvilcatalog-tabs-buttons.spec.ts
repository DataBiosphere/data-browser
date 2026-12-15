import { test } from "@playwright/test";
import { testTab } from "../testFunctions";
import { ANVIL_CATALOG_TABS } from "./anvilcatalog-tabs";

// eslint-disable-next-line sonarjs/assertions-in-tests -- asserts in `testTab`
test("Expect clicking the Consortia tab from the Studies tab to go to the correct url and to show all of the relevant columns when selected", async ({
  page,
}) => {
  await testTab(page, ANVIL_CATALOG_TABS.STUDIES, ANVIL_CATALOG_TABS.CONSORTIA);
});

// eslint-disable-next-line sonarjs/assertions-in-tests -- asserts in `testTab`
test("Expect clicking the Studies tab from the Workspaces tab to go to the correct url and to show all of the relevant columns when selected", async ({
  page,
}) => {
  await testTab(
    page,
    ANVIL_CATALOG_TABS.WORKSPACES,
    ANVIL_CATALOG_TABS.STUDIES
  );
});

// eslint-disable-next-line sonarjs/assertions-in-tests -- asserts in `testTab`
test("Expect clicking the Workspaces tab from the Consortia tab to go to the correct url and to show all of the relevant columns when selected", async ({
  page,
}) => {
  await testTab(
    page,
    ANVIL_CATALOG_TABS.CONSORTIA,
    ANVIL_CATALOG_TABS.WORKSPACES
  );
});
