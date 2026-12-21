import type { CategoryConfig } from "@databiosphere/findable-ui/lib/common/categories/config/types";
import type {
  CategoryGroup,
  CategoryGroupConfig,
} from "@databiosphere/findable-ui/lib/config/entities";
import { mapSelectCategoryValue } from "../../../../../app/config/utils";
import {
  ANVIL_CMG_CATEGORY_KEY,
  ANVIL_CMG_CATEGORY_LABEL,
} from "../../../category";
import { mapAccessibleValue, mapDiagnosisValue } from "./utils";

const ACCESSIBLE_CATEGORY_CONFIG: CategoryConfig = {
  key: ANVIL_CMG_CATEGORY_KEY.ACCESSIBLE,
  label: ANVIL_CMG_CATEGORY_LABEL.ACCESSIBLE,
  mapSelectCategoryValue: mapSelectCategoryValue(mapAccessibleValue),
};

const DATASET_CATEGORY_CONFIGS: CategoryConfig[] = [
  {
    chart: { enable: false },
    key: ANVIL_CMG_CATEGORY_KEY.DATASET_TITLE,
    label: ANVIL_CMG_CATEGORY_LABEL.DATASET_TITLE,
  },
  {
    chart: { enable: false },
    key: ANVIL_CMG_CATEGORY_KEY.DATASET_REGISTERED_ID,
    label: ANVIL_CMG_CATEGORY_LABEL.DATASET_REGISTERED_ID,
  },
  {
    chart: { enable: false },
    key: ANVIL_CMG_CATEGORY_KEY.DATASET_CONSENT_GROUP,
    label: ANVIL_CMG_CATEGORY_LABEL.DATASET_CONSENT_GROUP,
  },
];

const DATASET_GROUP_LABEL = "Dataset";

/**
 * The category groups after the Dataset group, the same on every AnVIL page.
 */
const OTHER_CATEGORY_GROUPS: CategoryGroup[] = [
  {
    categoryConfigs: [
      {
        key: ANVIL_CMG_CATEGORY_KEY.DIAGNOSE_DISEASE,
        label: ANVIL_CMG_CATEGORY_LABEL.DIAGNOSE_DISEASE,
        mapSelectCategoryValue: mapSelectCategoryValue(mapDiagnosisValue),
      },
      {
        key: ANVIL_CMG_CATEGORY_KEY.DONOR_ORGANISM_TYPE,
        label: ANVIL_CMG_CATEGORY_LABEL.DONOR_ORGANISM_TYPE,
      },
      {
        key: ANVIL_CMG_CATEGORY_KEY.DIAGNOSIS_PHENOTYPE,
        label: ANVIL_CMG_CATEGORY_LABEL.DIAGNOSIS_PHENOTYPE,
        mapSelectCategoryValue: mapSelectCategoryValue(mapDiagnosisValue),
      },
      {
        key: ANVIL_CMG_CATEGORY_KEY.DONOR_REPORTED_ETHNICITY,
        label: ANVIL_CMG_CATEGORY_LABEL.DONOR_REPORTED_ETHNICITY,
      },
      {
        key: ANVIL_CMG_CATEGORY_KEY.DONOR_PHENOTYPIC_SEX,
        label: ANVIL_CMG_CATEGORY_LABEL.DONOR_PHENOTYPIC_SEX,
      },
    ],
    label: "Donor",
  },
  {
    categoryConfigs: [
      {
        key: ANVIL_CMG_CATEGORY_KEY.BIOSAMPLE_ANATOMICAL_SITE,
        label: ANVIL_CMG_CATEGORY_LABEL.BIOSAMPLE_ANATOMICAL_SITE,
      },
      {
        key: ANVIL_CMG_CATEGORY_KEY.BIOSAMPLE_BIOSAMPLE_TYPE,
        label: ANVIL_CMG_CATEGORY_LABEL.BIOSAMPLE_BIOSAMPLE_TYPE,
      },
    ],
    label: "Biosample",
  },
  {
    categoryConfigs: [
      {
        key: ANVIL_CMG_CATEGORY_KEY.FILE_FILE_FORMAT,
        label: ANVIL_CMG_CATEGORY_LABEL.FILE_FILE_FORMAT,
      },
      {
        key: ANVIL_CMG_CATEGORY_KEY.FILE_DATA_MODALITY,
        label: ANVIL_CMG_CATEGORY_LABEL.FILE_DATA_MODALITY,
      },
    ],
    label: "File",
  },
  {
    categoryConfigs: [
      {
        key: ANVIL_CMG_CATEGORY_KEY.FILE_FILE_TYPE,
        label: ANVIL_CMG_CATEGORY_LABEL.FILE_FILE_TYPE,
      },
      {
        key: ANVIL_CMG_CATEGORY_KEY.PREP_MATERIAL_NAME,
        label: ANVIL_CMG_CATEGORY_LABEL.PREP_MATERIAL_NAME,
      },
    ],
  },
];

/**
 * Find studies' filters: the My studies filters plus Access. Its own key keeps its filters apart from My studies'.
 */
export const FIND_STUDIES_CATEGORY_GROUP_CONFIG: CategoryGroupConfig = {
  categoryGroups: [
    {
      categoryConfigs: [
        ...DATASET_CATEGORY_CONFIGS,
        ACCESSIBLE_CATEGORY_CONFIG,
      ],
      label: DATASET_GROUP_LABEL,
    },
    ...OTHER_CATEGORY_GROUPS,
  ],
  key: "anvil-cmg-all-studies",
};

/**
 * The filters of the My studies tabs (Datasets, Donors, BioSamples, Activities and Files), with no Access filter: every
 * dataset they list is one the user can open.
 */
export const MY_STUDIES_CATEGORY_GROUP_CONFIG: CategoryGroupConfig = {
  categoryGroups: [
    { categoryConfigs: DATASET_CATEGORY_CONFIGS, label: DATASET_GROUP_LABEL },
    ...OTHER_CATEGORY_GROUPS,
  ],
  key: "anvil-cmg",
};
