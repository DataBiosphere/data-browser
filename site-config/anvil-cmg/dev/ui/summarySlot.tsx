import { Summary } from "@databiosphere/findable-ui/lib/views/ExploreView/ui/slots/Summary/summary";
import { JSX } from "react";
import { buildSummaries } from "../index/summaryViewModelBuilder";

/**
 * Returns the summary bar for an entity's summary slot.
 * @param entityListType - Entity list type (the entity's route) whose filters the summary counts.
 * @returns The summary bar.
 */
export const buildSummarySlot = (entityListType: string): JSX.Element => (
  <Summary
    apiPath="index/summary"
    entityListType={entityListType}
    mapResponse={buildSummaries}
  />
);
