import type { GuideNavItem } from "./types";

export const ABOUT_ANVIL_EXPLORER: GuideNavItem = {
  label: "About AnVIL Explorer",
  url: "/guides",
};

export const DATA_DOWNLOAD_OPTIONS: GuideNavItem = {
  label: "Data Download Options",
  url: "/guides/data-download-options",
};

export const TSV_FILE_MANIFEST_DOWNLOAD: GuideNavItem = {
  label: "TSV File Manifest Download",
  url: "/guides/tsv-file-manifest-download",
};

export const DATA_DOWNLOAD_VIA_CURL: GuideNavItem = {
  label: "Data Download via curl",
  url: "/guides/data-download-via-curl",
};

export const INDIVIDUAL_FILE_DOWNLOAD: GuideNavItem = {
  label: "Individual File Download",
  url: "/guides/individual-file-download",
};

export const TABULAR_BIG_DATA_EXPORT: GuideNavItem = {
  label: "Tabular Big Data Export",
  url: "/guides/tabular-big-data-export",
};

/**
 * The guides, in the order the guides sidebar and the header's Guides menu list them.
 */
export const GUIDES_NAVIGATION: GuideNavItem[] = [
  ABOUT_ANVIL_EXPLORER,
  DATA_DOWNLOAD_OPTIONS,
  TSV_FILE_MANIFEST_DOWNLOAD,
  DATA_DOWNLOAD_VIA_CURL,
  INDIVIDUAL_FILE_DOWNLOAD,
  TABULAR_BIG_DATA_EXPORT,
];
