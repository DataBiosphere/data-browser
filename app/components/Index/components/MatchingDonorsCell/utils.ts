import { SummaryResponse } from "../../../../apis/azul/anvil-cmg/common/responses";
import { MATCHING_DONORS_KIND } from "./constants";
import { MatchingDonors } from "./types";

/**
 * Returns what the matching donors cell shows for a dataset. A dataset with no `donorDatasets` entry has no donors that
 * match the filters, so its count is 0.
 * @param summary - Cached summary, or undefined until it arrives.
 * @param title - Dataset title, which `donorDatasets` entries are keyed by.
 * @param accessible - Whether the user can open the dataset.
 * @returns The dataset's count, hidden for a dataset the user can't open, or loading until the summary arrives.
 */
export function getMatchingDonors(
  summary: SummaryResponse | undefined,
  title: string,
  accessible: boolean
): MatchingDonors {
  if (!accessible) return { kind: MATCHING_DONORS_KIND.HIDDEN };
  if (!summary) return { kind: MATCHING_DONORS_KIND.LOADING };
  const donorDataset = summary.donorDatasets.find(
    ({ dataset }) => dataset === title
  );
  return { count: donorDataset?.count ?? 0, kind: MATCHING_DONORS_KIND.COUNT };
}
