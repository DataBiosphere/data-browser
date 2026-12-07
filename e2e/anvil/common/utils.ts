import type { Locator, Page } from "@playwright/test";
import { expect } from "@playwright/test";

type BoundingBox = NonNullable<Awaited<ReturnType<Locator["boundingBox"]>>>;

interface SectionHeadingMeasure {
  heading: BoundingBox;
  name: string;
  title: BoundingBox;
}

/**
 * The export page's section headings, between the export method cards.
 */
const EXPORT_PAGE_SECTION_HEADINGS = ["Export", "Download"];

/**
 * Side padding of the page content at mobile width, in pixels.
 */
const MOBILE_SIDE_PADDING = 16;

const MOBILE_VIEWPORT = { height: 844, width: 390 };

/**
 * Asserts that the measured heading starts at the page title's left edge.
 * @param measure - Heading and title measurements.
 */
function expectAtTitleLeftEdge(measure: SectionHeadingMeasure): void {
  expect(
    Math.abs(measure.heading.x - measure.title.x),
    `"${measure.name}" starts at the title's left edge`
  ).toBeLessThanOrEqual(1);
}

/**
 * Asserts that the export page's "Export" and "Download" headings start at the page title's left edge at the current
 * viewport. Then switches to a mobile viewport and asserts that they start at the title's left edge and end 16px from
 * the viewport's right edge.
 * @param page - Page, on an export page.
 */
export async function expectExportSectionsAligned(page: Page): Promise<void> {
  (await measureSectionHeadings(page)).forEach(expectAtTitleLeftEdge);

  await page.setViewportSize(MOBILE_VIEWPORT);
  const rightEdge = MOBILE_VIEWPORT.width - MOBILE_SIDE_PADDING;
  for (const measure of await measureSectionHeadings(page)) {
    expectAtTitleLeftEdge(measure);
    expect(
      Math.abs(measure.heading.x + measure.heading.width - rightEdge),
      `"${measure.name}" ends ${MOBILE_SIDE_PADDING}px from the viewport's right edge`
    ).toBeLessThanOrEqual(1);
  }
}

/**
 * Returns the bounding box of the given locator, once it is visible.
 * @param locator - Locator.
 * @returns The bounding box.
 */
async function getBoundingBox(locator: Locator): Promise<BoundingBox> {
  await expect(locator).toBeVisible();
  const box = await locator.boundingBox();
  if (!box) throw new Error(`${locator} has no bounding box`);
  return box;
}

/**
 * Returns the bounding boxes of the page title and of each export page section heading.
 * @param page - Page, on an export page.
 * @returns One measurement per section heading.
 */
async function measureSectionHeadings(
  page: Page
): Promise<SectionHeadingMeasure[]> {
  const title = await getBoundingBox(page.getByRole("heading", { level: 1 }));
  const measures: SectionHeadingMeasure[] = [];
  for (const name of EXPORT_PAGE_SECTION_HEADINGS) {
    const heading = await getBoundingBox(
      page.getByRole("heading", { exact: true, level: 2, name })
    );
    measures.push({ heading, name, title });
  }
  return measures;
}
