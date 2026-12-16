import type { Page } from "@playwright/test";
import { expect as baseExpect } from "@playwright/test";
import {
  getExportSectionMisalignments,
  measureExportSectionOffsets,
} from "./utils";

/**
 * Playwright's `expect`, plus AnVIL matchers.
 */
export const expect = baseExpect.extend({
  /**
   * Passes when the export page's "Export" and "Download" headings start at the page title's left edge at the current
   * viewport, and, at mobile width, start at the title's left edge and end 16px from the viewport's right edge.
   * Leaves the page at mobile width.
   * @param page - Page, on an export page.
   * @returns Matcher result.
   */
  async toHaveAlignedExportSections(page: Page) {
    const failures = getExportSectionMisalignments(
      await measureExportSectionOffsets(page)
    );
    const pass = failures.length === 0;
    return {
      message: (): string =>
        pass
          ? "Expected the export page's section headings not to line up with the title"
          : failures.join("\n"),
      name: "toHaveAlignedExportSections",
      pass,
    };
  },
});
