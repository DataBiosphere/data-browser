import type { NavItem } from "@databiosphere/findable-ui/lib/components/Layout/components/Nav/nav";

/**
 * A guide's navigation item. Every guide has a page, so its URL is required.
 */
export interface GuideNavItem extends NavItem {
  url: string;
}
