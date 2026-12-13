import { createAppTheme } from "@databiosphere/findable-ui/lib/theme/theme";
import { ThemeProvider } from "@mui/material";
import { render, screen } from "@testing-library/react";
import type { ComponentProps, JSX } from "react";
import type { AccessionResponse } from "../../app/apis/azul/hca-dcp/common/entities";
import type { ProjectsResponse } from "../../app/apis/azul/hca-dcp/common/responses";
import { AtlasSection } from "../../app/components/Detail/components/Section/components/AtlasSection/atlasSection";
import { KeyValuePairs } from "../../app/components/index";
import {
  buildAccessions,
  buildFileCounts,
} from "../../app/viewModelBuilders/azul/hca-dcp/common/viewModelBuilders";

jest.mock("next/router", () => ({
  useRouter: (): { basePath: string } => ({ basePath: "" }),
}));

const THEME = createAppTheme();

/**
 * Returns a mock ProjectsResponse with the given accessions and file type summaries.
 * @param accessions - Project accessions.
 * @param fileTypeSummaries - File type summaries, as format and count.
 * @returns Mock ProjectsResponse.
 */
function createMockProjectsResponse(
  accessions: AccessionResponse[],
  fileTypeSummaries: { count: number; format: string }[] = []
): ProjectsResponse {
  return {
    fileTypeSummaries,
    projects: [{ accessions }],
  } as unknown as ProjectsResponse;
}

/**
 * Renders KeyValuePairs with the given props.
 * @param props - KeyValuePairs props, as a view builder returns them.
 */
function renderKeyValuePairs(
  props: ComponentProps<typeof KeyValuePairs>
): void {
  renderWithTheme(<KeyValuePairs {...props} />);
}

/**
 * Renders the given element inside findable-ui's theme.
 * @param element - Element to render.
 */
function renderWithTheme(element: JSX.Element): void {
  render(<ThemeProvider theme={THEME}>{element}</ThemeProvider>);
}

describe("AtlasSection", () => {
  it("renders each atlas name", () => {
    renderWithTheme(
      <AtlasSection
        atlases={[
          { atlasName: "Lung v1.0", networkKey: "Lung" },
          { atlasName: "Heart v1.0", networkKey: "Heart" },
        ]}
      />
    );

    expect(screen.getByText("Atlas")).toBeTruthy();
    expect(screen.getByText("Lung v1.0")).toBeTruthy();
    expect(screen.getByText("Heart v1.0")).toBeTruthy();
    expect(screen.queryByText("None")).toBeNull();
  });

  it("renders None when there are no atlases", () => {
    renderWithTheme(<AtlasSection atlases={[]} />);

    expect(screen.getByText("None")).toBeTruthy();
  });
});

describe("KeyValuePairs with buildAccessions", () => {
  it("renders each accession label and id in an auto 1fr grid", () => {
    renderKeyValuePairs(
      buildAccessions(
        createMockProjectsResponse([
          { accession: "GSE1; GSE2", namespace: "geo_series" },
          { accession: "E-MTAB-1", namespace: "array_express" },
        ])
      )
    );

    const label = screen.getByText("GEO Series Accessions:");
    expect(screen.getByText("Array Express Accessions:")).toBeTruthy();
    expect(screen.getByText("GSE1")).toBeTruthy();
    expect(screen.getByText("GSE2")).toBeTruthy();
    expect(screen.getByText("E-MTAB-1")).toBeTruthy();
    const grid = getComputedStyle(label.parentElement as HTMLElement);
    expect(grid.display).toBe("grid");
    expect(grid.gridTemplateColumns).toBe("auto 1fr");
  });

  it("renders None when the project has no accessions", () => {
    renderKeyValuePairs(buildAccessions(createMockProjectsResponse([])));

    expect(screen.getByText("None")).toBeTruthy();
  });
});

describe("KeyValuePairs with buildFileCounts", () => {
  it("renders each file type and its count in a 1fr auto grid", () => {
    renderKeyValuePairs(
      buildFileCounts(
        createMockProjectsResponse(
          [],
          [
            { count: 1200, format: "fastq.gz" },
            { count: 3, format: "h5ad" },
          ]
        )
      )
    );

    const fileType = screen.getByText("fastq.gz");
    expect(screen.getByText("1,200 file(s)")).toBeTruthy();
    expect(screen.getByText("h5ad")).toBeTruthy();
    expect(screen.getByText("3 file(s)")).toBeTruthy();
    const grid = getComputedStyle(fileType.parentElement as HTMLElement);
    expect(grid.display).toBe("grid");
    expect(grid.gridTemplateColumns).toBe("1fr auto");
  });
});
