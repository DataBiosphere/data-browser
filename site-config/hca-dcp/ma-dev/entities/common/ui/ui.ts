import { EntityUIConfig } from "@databiosphere/findable-ui/lib/config/entities";
import { buildSummarySlot } from "../../../summary/summarySlot";
import { SLOTS } from "./slots";

/**
 * Returns the UI config shared by the files and samples entities, with a summary bar for the given entity.
 * @param entityListType - Entity list type (the entity's route) whose filters the summary counts.
 * @returns The entity's UI config.
 */
export const buildUI = (entityListType: string): EntityUIConfig => ({
  enableExportButton: true,
  enableTabs: true,
  slots: { ...SLOTS, summarySlot: buildSummarySlot(entityListType) },
});
