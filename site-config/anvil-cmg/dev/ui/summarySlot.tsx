import { Summary } from "@databiosphere/findable-ui/lib/views/ExploreView/ui/slots/Summary/summary";
import { JSX } from "react";
import { SUMMARY_API_PATH } from "../../../../app/components/Index/components/Summary/constants";
import { Summary as HiddenSummary } from "../../../../app/components/Index/components/Summary/summary";
import { buildSummaries } from "../index/summaryViewModelBuilder";

/**
 * Returns the summary bar for an entity's summary slot.
 * @param entityListType - Entity list type (the entity's route) whose filters the summary counts.
 * @returns The summary bar.
 */
export const buildSummarySlot = (entityListType: string): JSX.Element => (
  <Summary
    apiPath={SUMMARY_API_PATH}
    entityListType={entityListType}
    mapResponse={buildSummaries}
  />
);

/**
 * Returns the summary slot for an entity that shows no summary bar but reads the summary from the cache, such as Find
 * studies' matching donors cells: it fetches the summary and renders nothing.
 * @param entityListType - Entity list type (the entity's route) whose filters the summary is for.
 * @returns The summary slot.
 */
export const buildHiddenSummarySlot = (entityListType: string): JSX.Element => (
  <HiddenSummary entityListType={entityListType} />
);
