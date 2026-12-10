import type {
  ComponentConfig,
  ViewContext,
} from "@databiosphere/findable-ui/lib/config/entities";
import { FileFacet } from "@databiosphere/findable-ui/lib/hooks/useFileManifest/common/entities";
import { FileManifestState } from "@databiosphere/findable-ui/lib/providers/fileManifestState";
import { render, screen } from "@testing-library/react";
import { isValidElement } from "react";
import { DatasetsResponse } from "../../app/apis/azul/anvil-cmg/common/responses";
import {
  buildAlertDatasetExportOmittedTablesWarning,
  buildDatasetExportHero,
  buildDatasetExportMethodHeroCurlCommand,
  buildDatasetExportMethodHeroManifestDownload,
  buildDatasetExportMethodHeroTerraExport,
  buildDatasetExportToPlatform,
  buildDatasetExportToPlatformHero,
  buildDatasetExportToPlatformMethod,
  getDatasetBreadcrumbs,
  getDatasetExportOmittedTables,
  getDatasetExportOmittedTablesMessage,
  renderDatasetExportOmittedTablesWarning,
} from "../../app/viewModelBuilders/azul/anvil-cmg/common/viewModelBuilders";
import { ANVIL_CMG_CATEGORY_KEY } from "../../site-config/anvil-cmg/category";
import { exportConfig } from "../../site-config/anvil-cmg/dev/detail/dataset/export/export";
import {
  EXPORTS,
  EXPORT_METHODS,
} from "../../site-config/anvil-cmg/dev/export/constants";
import { ROUTES } from "../../site-config/anvil-cmg/dev/export/routes";

/**
 * Creates a mock FileManifestState for testing.
 * @param overrides - Properties to override in the mock.
 * @returns Mock FileManifestState.
 */
const createMockFileManifestState = (
  overrides: Partial<FileManifestState> = {}
): FileManifestState => ({
  fileCount: undefined,
  fileSummary: undefined,
  fileSummaryFacetName: undefined,
  fileSummaryFilters: [],
  filesFacets: [],
  filters: [],
  isEnabled: true,
  isFacetsLoading: false,
  isFacetsSuccess: true,
  isFileSummaryLoading: false,
  isLoading: false,
  isSummaryLoading: false,
  summary: undefined,
  ...overrides,
});

/**
 * Creates a mock FileFacet for testing.
 * @param overrides - Properties to override in the mock.
 * @returns Mock FileFacet.
 */
const createMockFileFacet = (
  overrides: Partial<FileFacet> = {}
): FileFacet => ({
  name: "files.file_format",
  selected: false,
  selectedTermCount: 0,
  selectedTerms: [],
  termCount: 5,
  terms: [{ count: 10, name: "bam", selected: false }],
  termsByName: new Map(),
  total: 10,
  ...overrides,
});

/**
 * Creates a mock DatasetsResponse for testing.
 * @param overrides - Properties to override in the mock.
 * @returns Mock DatasetsResponse.
 */
const createMockDatasetsResponse = (
  overrides: Partial<DatasetsResponse> = {}
): DatasetsResponse =>
  ({
    datasets: [
      {
        accessible: true,
        dataset_id: "test-dataset-id",
        title: "Test Dataset Title",
      },
    ],
    donors: [{ organism_type: ["Homo sapiens"] }],
    entryId: "test-dataset-id",
    files: [{ file_format: ["bam", "fastq"] }],
    ...overrides,
  }) as DatasetsResponse;

/**
 * Creates a mock ViewContext for testing.
 * @param overrides - Properties to override in the mock.
 * @returns Mock ViewContext.
 */
const createMockViewContext = (
  overrides: Partial<ViewContext<unknown>> = {}
): ViewContext<unknown> =>
  ({
    cellContext: undefined,
    entityConfig: undefined,
    exploreState: {
      categoryViews: [],
      filterState: [{ categoryKey: "test.filter", value: ["value1"] }],
    },
    fileManifestState: createMockFileManifestState(),
    ...overrides,
  }) as ViewContext<unknown>;

describe("buildDatasetExportToPlatform", () => {
  describe("returns correct props structure", () => {
    it("spreads provided props into result", () => {
      const props = EXPORTS.BIO_DATA_CATALYST;
      const builder = buildDatasetExportToPlatform(props);
      const response = createMockDatasetsResponse();
      const viewContext = createMockViewContext();

      const result = builder(response, viewContext);

      expect(result.buttonLabel).toBe(props.buttonLabel);
      expect(result.description).toBe(props.description);
      expect(result.successTitle).toBe(props.successTitle);
      expect(result.title).toBe(props.title);
    });

    it("includes fileManifestState from viewContext", () => {
      const props = EXPORTS.CAVATICA;
      const builder = buildDatasetExportToPlatform(props);
      const fileManifestState = createMockFileManifestState({
        isFacetsSuccess: true,
      });
      const response = createMockDatasetsResponse();
      const viewContext = createMockViewContext({ fileManifestState });

      const result = builder(response, viewContext);

      expect(result.fileManifestState).toBe(fileManifestState);
    });

    it("includes correct fileSummaryFacetName", () => {
      const props = EXPORTS.CANCER_GENOMICS_CLOUD;
      const builder = buildDatasetExportToPlatform(props);
      const response = createMockDatasetsResponse();
      const viewContext = createMockViewContext();

      const result = builder(response, viewContext);

      expect(result.fileSummaryFacetName).toBe(
        ANVIL_CMG_CATEGORY_KEY.FILE_FILE_FORMAT
      );
    });

    it("includes correct speciesFacetName", () => {
      const props = EXPORTS.BIO_DATA_CATALYST;
      const builder = buildDatasetExportToPlatform(props);
      const response = createMockDatasetsResponse();
      const viewContext = createMockViewContext();

      const result = builder(response, viewContext);

      expect(result.speciesFacetName).toBe(
        ANVIL_CMG_CATEGORY_KEY.DONOR_ORGANISM_TYPE
      );
    });

    it("includes filters derived from response", () => {
      const props = EXPORTS.CAVATICA;
      const builder = buildDatasetExportToPlatform(props);
      const response = createMockDatasetsResponse();
      const viewContext = createMockViewContext();

      const result = builder(response, viewContext);

      expect(result.filters).toBeDefined();
      expect(Array.isArray(result.filters)).toBe(true);
    });
  });

  describe("works correctly for each platform", () => {
    it("returns correct props for BioData Catalyst config", () => {
      const builder = buildDatasetExportToPlatform(EXPORTS.BIO_DATA_CATALYST);
      const response = createMockDatasetsResponse();
      const viewContext = createMockViewContext();

      const result = builder(response, viewContext);

      expect(result.buttonLabel).toBe("Open BioData Catalyst");
      expect(result.title).toBe("Analyze in BioData Catalyst");
    });

    it("returns correct props for CAVATICA config", () => {
      const builder = buildDatasetExportToPlatform(EXPORTS.CAVATICA);
      const response = createMockDatasetsResponse();
      const viewContext = createMockViewContext();

      const result = builder(response, viewContext);

      expect(result.buttonLabel).toBe("Open CAVATICA");
      expect(result.title).toBe("Analyze in CAVATICA");
    });

    it("returns correct props for Cancer Genomics Cloud config", () => {
      const builder = buildDatasetExportToPlatform(
        EXPORTS.CANCER_GENOMICS_CLOUD
      );
      const response = createMockDatasetsResponse();
      const viewContext = createMockViewContext();

      const result = builder(response, viewContext);

      expect(result.buttonLabel).toBe("Open Cancer Genomics Cloud");
      expect(result.title).toBe("Analyze in Cancer Genomics Cloud");
    });
  });
});

describe("buildDatasetExportHero", () => {
  it("builds the breadcrumbs that follow the explore breadcrumb", () => {
    expect(buildDatasetExportHero(createMockDatasetsResponse())).toEqual({
      breadcrumbs: [
        { path: "/datasets/test-dataset-id", text: "Test Dataset Title" },
        { path: "", text: "Choose Export Method" },
      ],
      title: "Test Dataset Title",
    });
  });
});

describe("dataset export method heroes", () => {
  it.each([
    [
      buildDatasetExportMethodHeroCurlCommand,
      'Download Selected Data Using "curl"',
    ],
    [buildDatasetExportMethodHeroManifestDownload, "File Manifest"],
    [buildDatasetExportMethodHeroTerraExport, "Analyze in Terra"],
  ])(
    "%p builds the breadcrumbs that follow the explore breadcrumb",
    (builder, title) => {
      expect(builder(createMockDatasetsResponse())).toEqual({
        breadcrumbs: [
          { path: "/datasets/test-dataset-id", text: "Test Dataset Title" },
          {
            path: "/datasets/test-dataset-id/export",
            text: "Choose Export Method",
          },
          { path: "", text: title },
        ],
        title: "Test Dataset Title",
      });
    }
  );
});

describe("buildDatasetExportToPlatformHero", () => {
  it("returns provided title as dataset title", () => {
    const title = "Analyze in BioData Catalyst";
    const builder = buildDatasetExportToPlatformHero(title);
    const response = createMockDatasetsResponse();

    const result = builder(response);

    expect(result.title).toBe("Test Dataset Title");
  });

  it("builds the breadcrumbs that follow the explore breadcrumb", () => {
    const title = "Analyze in CAVATICA";
    const builder = buildDatasetExportToPlatformHero(title);
    const response = createMockDatasetsResponse();

    const result = builder(response);

    expect(result.breadcrumbs).toEqual([
      { path: "/datasets/test-dataset-id", text: "Test Dataset Title" },
      {
        path: "/datasets/test-dataset-id/export",
        text: "Choose Export Method",
      },
      { path: "", text: title },
    ]);
  });

  it("uses dataset ID from response for paths", () => {
    const title = "Export to Cancer Genomics Cloud";
    const builder = buildDatasetExportToPlatformHero(title);
    const response = createMockDatasetsResponse({
      datasets: [
        {
          accessible: true,
          dataset_id: "custom-dataset-123",
          title: "Custom Dataset",
        },
      ],
      entryId: "custom-dataset-123",
    } as Partial<DatasetsResponse>);

    const result = builder(response);

    expect(result.breadcrumbs[0].path).toBe("/datasets/custom-dataset-123");
    expect(result.breadcrumbs[1].path).toBe(
      "/datasets/custom-dataset-123/export"
    );
  });
});

describe("buildDatasetExportToPlatformMethod", () => {
  describe("coming soon", () => {
    it.each([EXPORT_METHODS.CANCER_GENOMICS_CLOUD, EXPORT_METHODS.CAVATICA])(
      "returns comingSoon true for $title",
      (props) => {
        const builder = buildDatasetExportToPlatformMethod(props);
        const response = createMockDatasetsResponse();
        const viewContext = createMockViewContext();

        const result = builder(response, viewContext);

        expect(result.comingSoon).toBe(true);
      }
    );

    it("returns comingSoon undefined for BioData Catalyst", () => {
      const builder = buildDatasetExportToPlatformMethod(
        EXPORT_METHODS.BIO_DATA_CATALYST
      );
      const response = createMockDatasetsResponse();
      const viewContext = createMockViewContext();

      const result = builder(response, viewContext);

      expect(result.comingSoon).toBeUndefined();
    });
  });

  it("returns route with dataset path prefix", () => {
    const props = EXPORT_METHODS.BIO_DATA_CATALYST;
    const builder = buildDatasetExportToPlatformMethod(props);
    const response = createMockDatasetsResponse();
    const viewContext = createMockViewContext();

    const result = builder(response, viewContext);

    expect(result.route).toBe(
      "/datasets/test-dataset-id/export/biodata-catalyst"
    );
  });

  it("returns description from props", () => {
    const props = EXPORT_METHODS.CANCER_GENOMICS_CLOUD;
    const builder = buildDatasetExportToPlatformMethod(props);
    const response = createMockDatasetsResponse();
    const viewContext = createMockViewContext();

    const result = builder(response, viewContext);

    expect(result.description).toBe(props.description);
  });

  it("returns title from props", () => {
    const props = EXPORT_METHODS.BIO_DATA_CATALYST;
    const builder = buildDatasetExportToPlatformMethod(props);
    const response = createMockDatasetsResponse();
    const viewContext = createMockViewContext();

    const result = builder(response, viewContext);

    expect(result.title).toBe(props.title);
  });

  describe("accessibility", () => {
    it("returns isAccessible true when facets loaded and files available", () => {
      const props = EXPORT_METHODS.CAVATICA;
      const builder = buildDatasetExportToPlatformMethod(props);
      const response = createMockDatasetsResponse();
      const fileManifestState = createMockFileManifestState({
        filesFacets: [createMockFileFacet()],
        isFacetsSuccess: true,
        summary: { fileCount: 10 },
      });
      const viewContext = createMockViewContext({ fileManifestState });

      const result = builder(response, viewContext);

      expect(result.isAccessible).toBe(true);
    });

    it("returns isAccessible false when facets not yet loaded", () => {
      const props = EXPORT_METHODS.CANCER_GENOMICS_CLOUD;
      const builder = buildDatasetExportToPlatformMethod(props);
      const response = createMockDatasetsResponse();
      const fileManifestState = createMockFileManifestState({
        isFacetsSuccess: false,
      });
      const viewContext = createMockViewContext({ fileManifestState });

      const result = builder(response, viewContext);

      expect(result.isAccessible).toBe(false);
    });
  });

  describe("works correctly for each platform method", () => {
    it("returns correct props for BioData Catalyst method", () => {
      const builder = buildDatasetExportToPlatformMethod(
        EXPORT_METHODS.BIO_DATA_CATALYST
      );
      const response = createMockDatasetsResponse();
      const viewContext = createMockViewContext();

      const result = builder(response, viewContext);

      expect(result.route).toBe(
        "/datasets/test-dataset-id/export/biodata-catalyst"
      );
    });

    it("returns correct props for CAVATICA method", () => {
      const builder = buildDatasetExportToPlatformMethod(
        EXPORT_METHODS.CAVATICA
      );
      const response = createMockDatasetsResponse();
      const viewContext = createMockViewContext();

      const result = builder(response, viewContext);

      expect(result.route).toBe("/datasets/test-dataset-id/export/cavatica");
    });

    it("returns correct props for Cancer Genomics Cloud method", () => {
      const builder = buildDatasetExportToPlatformMethod(
        EXPORT_METHODS.CANCER_GENOMICS_CLOUD
      );
      const response = createMockDatasetsResponse();
      const viewContext = createMockViewContext();

      const result = builder(response, viewContext);

      expect(result.route).toBe(
        "/datasets/test-dataset-id/export/cancer-genomics-cloud"
      );
    });
  });
});

describe("getDatasetBreadcrumbs", () => {
  it("returns the dataset title as the breadcrumb that follows the explore breadcrumb", () => {
    const response = createMockDatasetsResponse();

    expect(getDatasetBreadcrumbs(response)).toEqual([
      { path: "", text: "Test Dataset Title" },
    ]);
  });
});

/**
 * Creates a mock DatasetsResponse with the given non-verbatim tables.
 * @param nonVerbatimTables - Non-verbatim tables reported by Azul for the dataset.
 * @returns Mock DatasetsResponse.
 */
const createMockDatasetsResponseWithNonVerbatimTables = (
  nonVerbatimTables: string[]
): DatasetsResponse => {
  const [dataset] = createMockDatasetsResponse().datasets;
  return createMockDatasetsResponse({
    datasets: [{ ...dataset, _non_verbatim_tables: nonVerbatimTables }],
  });
};

describe("getDatasetExportOmittedTables", () => {
  it("returns an empty list when the dataset reports no non-verbatim tables", () => {
    const response = createMockDatasetsResponseWithNonVerbatimTables([]);
    expect(getDatasetExportOmittedTables(response)).toEqual([]);
  });

  it("returns an empty list when the dataset reports only the ignored tables", () => {
    const response = createMockDatasetsResponseWithNonVerbatimTables([
      "datarepo_row_ids",
      "file_inventory",
    ]);
    expect(getDatasetExportOmittedTables(response)).toEqual([]);
  });

  it("returns the non-verbatim tables other than the ignored tables, in the order Azul reports them", () => {
    const response = createMockDatasetsResponseWithNonVerbatimTables([
      "measurement",
      "datarepo_row_ids",
      "anvil_diagnosis",
      "file_inventory",
    ]);
    expect(getDatasetExportOmittedTables(response)).toEqual([
      "measurement",
      "anvil_diagnosis",
    ]);
  });
});

describe("renderDatasetExportOmittedTablesWarning", () => {
  it.each([
    { expected: true, nonVerbatimTables: ["file_inventory", "observation"] },
    { expected: false, nonVerbatimTables: ["file_inventory"] },
  ])(
    "returns isIn $expected for non-verbatim tables $nonVerbatimTables",
    ({ expected, nonVerbatimTables }) => {
      const response =
        createMockDatasetsResponseWithNonVerbatimTables(nonVerbatimTables);
      expect(renderDatasetExportOmittedTablesWarning(response).isIn).toBe(
        expected
      );
    }
  );
});

describe("buildAlertDatasetExportOmittedTablesWarning", () => {
  it("renders the warning text and links the tabular big data export guide", () => {
    const response = createMockDatasetsResponseWithNonVerbatimTables([
      "anvil_diagnosis",
      "condition_occurrence",
      "datarepo_row_ids",
      "file_inventory",
    ]);
    const { content } = buildAlertDatasetExportOmittedTablesWarning(response);
    if (!isValidElement(content))
      throw new Error("Expected the warning content to be an element");
    const { container } = render(content);
    expect(container.textContent).toBe(
      "Some of this dataset's tables are too large to export in full. anvil_diagnosis will contain only rows associated with a biosample. condition_occurrence will be left out. Learn how to work with this data."
    );
    expect(
      screen
        .getByRole("link", { name: "Learn how to work with this data" })
        .getAttribute("href")
    ).toBe("/guides/tabular-big-data-export");
  });
});

describe("getDatasetExportOmittedTablesMessage", () => {
  it.each([
    {
      expected:
        "Some of this dataset's tables are too large to export in full. anvil_diagnosis will contain only rows associated with a biosample. condition_occurrence, measurement, and observation will be left out.",
      tables: [
        "anvil_diagnosis",
        "condition_occurrence",
        "measurement",
        "observation",
      ],
    },
    {
      expected:
        "Some of this dataset's tables are too large to export in full. anvil_diagnosis and anvil_variantcall will contain only rows associated with a biosample.",
      tables: ["anvil_diagnosis", "anvil_variantcall"],
    },
    {
      expected:
        "Some of this dataset's tables are too large to export in full. measurement will be left out.",
      tables: ["measurement"],
    },
  ])("describes the tables $tables", ({ expected, tables }) => {
    expect(getDatasetExportOmittedTablesMessage(tables)).toBe(expected);
  });
});

describe("dataset export routes", () => {
  it.each([
    { expected: true, route: ROUTES.BIO_DATA_CATALYST },
    { expected: true, route: ROUTES.CANCER_GENOMICS_CLOUD },
    { expected: true, route: ROUTES.CAVATICA },
    { expected: true, route: ROUTES.TERRA },
    { expected: false, route: ROUTES.CURL_DOWNLOAD },
    { expected: false, route: ROUTES.MANIFEST_DOWNLOAD },
  ])(
    "renders the omitted tables warning on $route: $expected",
    ({ expected, route }) => {
      const exportMethod = exportConfig.exportMethods.find(
        (method) => method.route === route
      );
      if (!exportMethod) throw new Error(`No export method for ${route}`);
      const { mainColumn } = exportMethod;
      if (typeof mainColumn === "function")
        throw new Error(`Main column of ${route} is not a list`);
      expect(
        getViewBuilders(mainColumn).includes(
          renderDatasetExportOmittedTablesWarning
        )
      ).toBe(expected);
    }
  );
});

/**
 * Returns the view builders of the given component configs and all their descendants.
 * @param configs - Component configs.
 * @returns the view builders.
 */
function getViewBuilders(configs: ComponentConfig[]): unknown[] {
  return configs.flatMap((config) => [
    config.viewBuilder,
    ...getViewBuilders(config.children ?? []),
  ]);
}
