import type { Locator, Page } from "@playwright/test";

type BoundingBox = NonNullable<Awaited<ReturnType<Locator["boundingBox"]>>>;

interface ExportSectionOffsets {
  desktop: SectionOffset[];
  mobile: MobileSectionOffset[];
}

interface MobileSectionOffset extends SectionOffset {
  /**
   * Distance in pixels between the heading's right edge and `MOBILE_SIDE_PADDING` inside the viewport's right edge.
   */
  viewportRightOffset: number;
}

interface SectionHeadingMeasure {
  heading: BoundingBox;
  name: string;
  title: BoundingBox;
}

interface SectionOffset {
  name: string;
  /**
   * Distance in pixels between the heading's left edge and the page title's left edge.
   */
  titleLeftOffset: number;
}

/**
 * Largest offset, in pixels, that still counts as aligned.
 */
const ALIGNMENT_TOLERANCE = 1;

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
 * How long to wait for a heading to become visible, in milliseconds; matches the config's `expect.timeout`.
 */
const VISIBLE_TIMEOUT = 15 * 1000;

/**
 * Returns one message per alignment check the measured offsets fail: measured headings other than
 * `EXPORT_PAGE_SECTION_HEADINGS` at either width, a heading off the title's left edge, or, at mobile width, a heading
 * not ending `MOBILE_SIDE_PADDING` inside the viewport's right edge.
 * @param offsets - Offsets from `measureExportSectionOffsets`.
 * @returns Failure messages; empty when every check passes.
 */
export function getExportSectionMisalignments(
  offsets: ExportSectionOffsets
): string[] {
  const { desktop, mobile } = offsets;
  const failures: string[] = [];
  for (const viewportOffsets of [desktop, mobile]) {
    const names = viewportOffsets.map(({ name }) => name);
    if (names.join() !== EXPORT_PAGE_SECTION_HEADINGS.join()) {
      failures.push(
        `Measured headings ${JSON.stringify(names)}, expected ${JSON.stringify(EXPORT_PAGE_SECTION_HEADINGS)}`
      );
    }
  }
  for (const { name, titleLeftOffset } of [...desktop, ...mobile]) {
    if (titleLeftOffset > ALIGNMENT_TOLERANCE) {
      failures.push(
        `"${name}" starts at the title's left edge: expected an offset of at most ${ALIGNMENT_TOLERANCE}px, got ${titleLeftOffset}px`
      );
    }
  }
  for (const { name, viewportRightOffset } of mobile) {
    if (viewportRightOffset > ALIGNMENT_TOLERANCE) {
      failures.push(
        `"${name}" ends ${MOBILE_SIDE_PADDING}px from the viewport's right edge: expected an offset of at most ${ALIGNMENT_TOLERANCE}px, got ${viewportRightOffset}px`
      );
    }
  }
  return failures;
}

/**
 * Returns the bounding box of the given locator, once it is visible.
 * @param locator - Locator.
 * @returns The bounding box.
 */
async function getBoundingBox(locator: Locator): Promise<BoundingBox> {
  await locator.waitFor({ state: "visible", timeout: VISIBLE_TIMEOUT });
  const box = await locator.boundingBox();
  if (!box) throw new Error(`${locator} has no bounding box`);
  return box;
}

/**
 * Measures how far the export page's section headings sit from the page title's left edge at the current viewport.
 * Then switches to a mobile viewport and measures how far they sit from the title's left edge and from
 * `MOBILE_SIDE_PADDING` inside the viewport's right edge.
 * @param page - Page, on an export page.
 * @returns One offset per section heading, at the current viewport and at mobile width.
 */
export async function measureExportSectionOffsets(
  page: Page
): Promise<ExportSectionOffsets> {
  const desktop = (await measureSectionHeadings(page)).map(toSectionOffset);

  await page.setViewportSize(MOBILE_VIEWPORT);
  const rightEdge = MOBILE_VIEWPORT.width - MOBILE_SIDE_PADDING;
  const mobile = (await measureSectionHeadings(page)).map((measure) => ({
    ...toSectionOffset(measure),
    viewportRightOffset: Math.abs(
      measure.heading.x + measure.heading.width - rightEdge
    ),
  }));

  return { desktop, mobile };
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

/**
 * Returns the heading's distance from the page title's left edge.
 * @param measure - Heading and title measurements.
 * @returns The heading's name and left-edge offset.
 */
function toSectionOffset(measure: SectionHeadingMeasure): SectionOffset {
  return {
    name: measure.name,
    titleLeftOffset: Math.abs(measure.heading.x - measure.title.x),
  };
}
