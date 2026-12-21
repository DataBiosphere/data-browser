import { useQuery } from "@databiosphere/findable-ui/lib/views/ExploreView/ui/slots/Summary/query/useQuery";
import { SummaryResponse } from "../../../../apis/azul/anvil-cmg/common/responses";
import { SUMMARY_API_PATH } from "./constants";
import { SummaryProps } from "./types";

/**
 * Fetches the summary for the given entity's filters into the query cache, for an entity with no summary bar whose
 * components read the summary from the cache, such as Find studies' matching donors cells.
 * @param props - Component props.
 * @param props.entityListType - Entity list type whose filters the summary is for.
 * @returns Nothing; it renders no UI.
 */
export const Summary = ({ entityListType }: SummaryProps): null => {
  useQuery<SummaryResponse>(SUMMARY_API_PATH, entityListType);
  return null;
};
