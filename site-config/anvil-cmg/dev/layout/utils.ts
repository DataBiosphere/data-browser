import { SELECTED_MATCH } from "@databiosphere/findable-ui/lib/components/Layout/components/Header/common/entities";
import type { MenuItem } from "@databiosphere/findable-ui/lib/components/Layout/components/Header/components/Content/components/Navigation/components/NavigationMenuItems/navigationMenuItems";
import type { NavItem } from "@databiosphere/findable-ui/lib/components/Layout/components/Nav/nav";
import { VISIBLE } from "../../../common/constants";
import { ABOUT_ANVIL_EXPLORER, GUIDES_NAVIGATION } from "./navigationItem";
import type { GuideNavItem } from "./types";

/**
 * Returns the guides as the header's Guides menu items, shown at the md breakpoint and below.
 * The overview is selected only on its own URL, because every guide's URL starts with it.
 * @returns Guides menu items.
 */
export function getGuidesMenuItems(): MenuItem[] {
  return GUIDES_NAVIGATION.map((guide) => ({
    ...guide,
    selectedMatch:
      guide === ABOUT_ANVIL_EXPLORER ? SELECTED_MATCH.EQUALS : undefined,
    visible: VISIBLE.MD_DOWN,
  }));
}

/**
 * Returns the guides sidebar navigation, with the given guide marked active.
 * @param activeGuide - Guide whose page is shown.
 * @returns Guides sidebar navigation.
 */
export function getGuidesNavigation(activeGuide: GuideNavItem): NavItem[] {
  return GUIDES_NAVIGATION.map((guide) =>
    guide === activeGuide ? { ...guide, active: true } : guide
  );
}
