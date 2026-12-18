import { EntityUIConfig } from "@databiosphere/findable-ui/lib/config/entities";
import { buildSummarySlot } from "../../../summary/summarySlot";
import { ENTITY_ROUTE } from "../../constants";
import { SLOTS } from "./slots";

export const UI: EntityUIConfig = {
  enableExportButton: true,
  enableTabs: true,
  slots: { ...SLOTS, summarySlot: buildSummarySlot(ENTITY_ROUTE.PROJECTS) },
};
