import { LABEL } from "@databiosphere/findable-ui/lib/apis/azul/common/entities";
import { STATUS_CHIP_PROPS } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/constants";
import { BUTTON_PRESETS } from "@databiosphere/findable-ui/lib/contracts/mui/Button/presets";
import type { AggregatedFile } from "../../app/apis/azul/anvil-cmg/common/aggregatedEntities";
import type { DatasetEntity } from "../../app/apis/azul/anvil-cmg/common/entities";
import type { DatasetsResponse } from "../../app/apis/azul/anvil-cmg/common/responses";
import {
  buildDatasetAccess,
  buildDatasetConsentGroups,
  buildDatasetIdentifiers,
  buildDatasetSize,
  buildStudyAction,
} from "../../app/viewModelBuilders/azul/anvil-cmg/common/viewModelBuilders";

const DATASET_ID = "test-dataset-id";

/**
 * Creates a mock DatasetsResponse for testing.
 * @param overrides - Dataset entity properties to override in the mock.
 * @param files - Aggregated files of the dataset.
 * @returns Mock DatasetsResponse.
 */
const createMockDatasetsResponse = (
  overrides: Partial<DatasetEntity> = {},
  files: Partial<AggregatedFile>[] = []
): DatasetsResponse =>
  ({
    datasets: [
      {
        accessible: true,
        consent_group: ["GRU"],
        dataset_id: DATASET_ID,
        duos_id: null,
        registered_identifier: ["phs001489"],
        title: "Test Dataset Title",
        ...overrides,
      },
    ],
    entryId: DATASET_ID,
    files,
  }) as DatasetsResponse;

describe("buildStudyAction", () => {
  it("links Build cohort to the dataset page for a dataset the user can open", () => {
    expect(buildStudyAction(createMockDatasetsResponse())).toEqual({
      buttonProps: BUTTON_PRESETS.SECONDARY_OUTLINED,
      label: "Build cohort",
      url: `/datasets/${DATASET_ID}`,
    });
  });

  it("links Get access to the dbGaP request for a dataset the user can't open", () => {
    const response = createMockDatasetsResponse({ accessible: false });
    expect(buildStudyAction(response)).toEqual({
      buttonProps: BUTTON_PRESETS.PRIMARY_CONTAINED,
      label: "Get access",
      url: "https://dbgap.ncbi.nlm.nih.gov/aa/wga.cgi?adddataset=phs001489",
    });
  });

  it("gives Get access no URL, so it is disabled, when the dataset has no dbGaP ID", () => {
    const response = createMockDatasetsResponse({
      accessible: false,
      registered_identifier: [null],
    });
    expect(buildStudyAction(response)).toEqual({
      buttonProps: BUTTON_PRESETS.PRIMARY_CONTAINED,
      label: "Get access",
      url: undefined,
    });
  });
});

describe("buildDatasetAccess", () => {
  it("shows Granted in the success color for a dataset the user can open", () => {
    expect(buildDatasetAccess(createMockDatasetsResponse())).toEqual({
      color: STATUS_CHIP_PROPS.COLOR.SUCCESS,
      label: "Granted",
    });
  });

  it("shows Required in the warning color for a dataset the user can't open", () => {
    const response = createMockDatasetsResponse({ accessible: false });
    expect(buildDatasetAccess(response)).toEqual({
      color: STATUS_CHIP_PROPS.COLOR.WARNING,
      label: "Required",
    });
  });
});

describe("buildDatasetSize", () => {
  it("sums the sizes of the dataset's files", () => {
    const response = createMockDatasetsResponse({}, [
      { file_size: 1000 },
      { file_size: 2000 },
    ]);
    expect(buildDatasetSize(response)).toEqual({ value: "2.93 kB" });
  });

  it("shows 0 B for a dataset with no files", () => {
    expect(buildDatasetSize(createMockDatasetsResponse())).toEqual({
      value: "0 B",
    });
  });
});

describe("buildDatasetConsentGroups", () => {
  it("lists each consent group", () => {
    const response = createMockDatasetsResponse({
      consent_group: ["DS-BDIS-MDS", "GRU"],
    });
    expect(buildDatasetConsentGroups(response).values).toEqual([
      "DS-BDIS-MDS",
      "GRU",
    ]);
  });

  it("shows Unspecified for a null consent group", () => {
    const response = createMockDatasetsResponse({ consent_group: [null] });
    expect(buildDatasetConsentGroups(response).values).toEqual([
      LABEL.UNSPECIFIED,
    ]);
  });
});

describe("buildDatasetIdentifiers", () => {
  it("lists each identifier", () => {
    const response = createMockDatasetsResponse({
      registered_identifier: ["phs001489", "phs002410"],
    });
    expect(buildDatasetIdentifiers(response).values).toEqual([
      "phs001489",
      "phs002410",
    ]);
  });

  it("shows Unspecified for a null identifier", () => {
    const response = createMockDatasetsResponse({
      registered_identifier: [null],
    });
    expect(buildDatasetIdentifiers(response).values).toEqual([
      LABEL.UNSPECIFIED,
    ]);
  });
});
