import { SELECTED_MATCH } from "@databiosphere/findable-ui/lib/components/Layout/components/Header/common/entities";
import {
  ABOUT_ANVIL_EXPLORER,
  GUIDES_NAVIGATION,
  TABULAR_BIG_DATA_EXPORT,
} from "../../site-config/anvil-cmg/dev/layout/navigationItem";
import {
  getGuidesMenuItems,
  getGuidesNavigation,
} from "../../site-config/anvil-cmg/dev/layout/utils";
import { VISIBLE } from "../../site-config/common/constants";

describe("getGuidesMenuItems", () => {
  test("lists every guide's label and url, in order, shown at md and below", () => {
    expect(
      getGuidesMenuItems().map(({ label, url, visible }) => ({
        label,
        url,
        visible,
      }))
    ).toEqual(
      GUIDES_NAVIGATION.map(({ label, url }) => ({
        label,
        url,
        visible: VISIBLE.MD_DOWN,
      }))
    );
  });

  test("selects the overview only on its own url", () => {
    const [overview, ...guides] = getGuidesMenuItems();
    expect(overview.url).toBe(ABOUT_ANVIL_EXPLORER.url);
    expect(overview.selectedMatch).toBe(SELECTED_MATCH.EQUALS);
    expect(guides.map(({ selectedMatch }) => selectedMatch)).toEqual(
      guides.map(() => undefined)
    );
  });
});

describe("getGuidesNavigation", () => {
  test("marks only the given guide active", () => {
    const navigation = getGuidesNavigation(TABULAR_BIG_DATA_EXPORT);
    expect(navigation.filter(({ active }) => active)).toEqual([
      { ...TABULAR_BIG_DATA_EXPORT, active: true },
    ]);
  });

  test("keeps every guide, in order", () => {
    expect(
      getGuidesNavigation(ABOUT_ANVIL_EXPLORER).map(({ url }) => url)
    ).toEqual(GUIDES_NAVIGATION.map(({ url }) => url));
  });
});
