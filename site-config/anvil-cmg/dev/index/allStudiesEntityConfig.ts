import {
  ComponentConfig,
  EntityConfig,
  ListConfig,
  SORT_DIRECTION,
} from "@databiosphere/findable-ui/lib/config/entities";
import { EXPLORE_MODE } from "@databiosphere/findable-ui/lib/hooks/useExploreMode/types";
import { DatasetsResponse } from "../../../../app/apis/azul/anvil-cmg/common/responses";
import { getDatasetEntryId } from "../../../../app/apis/azul/anvil-cmg/common/transformers";
import { getTitle } from "../../../../app/apis/azul/anvil-cmg/common/utils";
import * as C from "../../../../app/components";
import { MatchingDonorsCell } from "../../../../app/components/Index/components/MatchingDonorsCell/matchingDonorsCell";
import { StudyActionCell } from "../../../../app/components/Index/components/StudyActionCell/studyActionCell";
import * as V from "../../../../app/viewModelBuilders/azul/anvil-cmg/common/viewModelBuilders";
import {
  ANVIL_CMG_CATEGORY_KEY,
  ANVIL_CMG_CATEGORY_LABEL,
} from "../../category";
import { entityListSlot } from "../ui/datasetsEntityList";
import { entityViewSlot } from "../ui/entityView";
import { buildHiddenSummarySlot } from "../ui/summarySlot";
import { ALL_STUDIES_COLUMN, ENTITY_ROUTE } from "./constants";
import { datasetsEntityConfig } from "./datasetsEntityConfig";

/**
 * Entity config object responsible for config related to the /all-studies route ("Find studies"): every dataset,
 * including datasets the user can't open. Its links open the datasets entity's detail pages, so it builds none.
 */
export const allStudiesEntityConfig: EntityConfig<DatasetsResponse> = {
  apiPath: "index/datasets",
  detail: { ...datasetsEntityConfig.detail, staticLoad: false },
  excludeFromTabs: true,
  exploreMode: EXPLORE_MODE.SS_FETCH_SS_FILTERING,
  getId: getDatasetEntryId,
  getTitle: getTitle,
  key: ENTITY_ROUTE.ALL_STUDIES,
  label: "Find studies",
  list: {
    columns: [
      {
        componentConfig: {
          component: StudyActionCell,
          viewBuilder: V.buildStudyAction,
        } as ComponentConfig<typeof StudyActionCell>,
        enableHiding: false,
        enableSorting: false,
        header: ALL_STUDIES_COLUMN.ACTION.HEADER,
        id: ALL_STUDIES_COLUMN.ACTION.ID,
        // Fixed to fit the wider "Get access" button and the cell's padding, so the column doesn't change width with the
        // rows shown, or with no rows.
        width: "144px",
      },
      {
        // Pinned, so a collapsed row on a narrow screen shows the dataset's title, not the action button.
        columnPinned: true,
        componentConfig: {
          component: C.Link,
          viewBuilder: V.buildDatasetLink,
        } as ComponentConfig<typeof C.Link>,
        enableHiding: false,
        header: ANVIL_CMG_CATEGORY_LABEL.DATASET_TITLE,
        id: ANVIL_CMG_CATEGORY_KEY.DATASET_TITLE,
        width: { max: "1.5fr", min: "280px" },
      },
      {
        componentConfig: {
          component: C.StatusChip,
          viewBuilder: V.buildDatasetAccess,
        } as ComponentConfig<typeof C.StatusChip>,
        header: ANVIL_CMG_CATEGORY_LABEL.ACCESSIBLE,
        id: ANVIL_CMG_CATEGORY_KEY.ACCESSIBLE,
        width: "auto",
      },
      {
        componentConfig: {
          component: MatchingDonorsCell,
          viewBuilder: V.buildDatasetMatchingDonors,
        } as ComponentConfig<typeof MatchingDonorsCell>,
        enableSorting: false,
        header: ALL_STUDIES_COLUMN.MATCHING_DONORS.HEADER,
        id: ALL_STUDIES_COLUMN.MATCHING_DONORS.ID,
        width: "auto",
      },
      {
        componentConfig: {
          component: C.NTagCell,
          viewBuilder: V.buildDatasetConsentGroups,
        } as ComponentConfig<typeof C.NTagCell>,
        header: ALL_STUDIES_COLUMN.CONSENT.HEADER,
        id: ANVIL_CMG_CATEGORY_KEY.DATASET_CONSENT_GROUP,
        width: { max: "1fr", min: "120px" },
      },
      {
        componentConfig: {
          component: C.NTagCell,
          viewBuilder: V.buildDatasetIdentifiers,
        } as ComponentConfig<typeof C.NTagCell>,
        header: ANVIL_CMG_CATEGORY_LABEL.DATASET_REGISTERED_ID,
        id: ANVIL_CMG_CATEGORY_KEY.DATASET_REGISTERED_ID,
        width: { max: "1fr", min: "120px" },
      },
      {
        componentConfig: {
          component: C.NTagCell,
          viewBuilder: V.buildOrganismTypes,
        } as ComponentConfig<typeof C.NTagCell>,
        header: ANVIL_CMG_CATEGORY_LABEL.DONOR_ORGANISM_TYPE,
        id: ANVIL_CMG_CATEGORY_KEY.DONOR_ORGANISM_TYPE,
        width: { max: "1fr", min: "140px" },
      },
      {
        componentConfig: {
          component: C.BasicCell,
          viewBuilder: V.buildDatasetSize,
        } as ComponentConfig<typeof C.BasicCell>,
        enableSorting: false,
        header: ALL_STUDIES_COLUMN.SIZE.HEADER,
        id: ALL_STUDIES_COLUMN.SIZE.ID,
        width: { max: "1fr", min: "120px" },
      },
    ],
    tableOptions: {
      initialState: {
        sorting: [
          {
            desc: SORT_DIRECTION.ASCENDING,
            id: ANVIL_CMG_CATEGORY_KEY.DATASET_TITLE,
          },
        ],
      },
    },
  } as ListConfig<DatasetsResponse>,
  route: ENTITY_ROUTE.ALL_STUDIES,
  ui: {
    slots: {
      entityListSlot,
      entityViewSlot,
      summarySlot: buildHiddenSummarySlot(ENTITY_ROUTE.ALL_STUDIES),
    },
    title: "Find studies",
  },
};
