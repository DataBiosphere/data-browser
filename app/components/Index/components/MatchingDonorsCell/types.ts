import { MATCHING_DONORS_KIND } from "./constants";

/**
 * What the matching donors cell shows: the dataset's matching donor count, a blurred placeholder for a dataset the user
 * can't open, or nothing while the summary loads.
 */
export type MatchingDonors =
  | { count: number; kind: typeof MATCHING_DONORS_KIND.COUNT }
  | { kind: typeof MATCHING_DONORS_KIND.HIDDEN }
  | { kind: typeof MATCHING_DONORS_KIND.LOADING };

export interface MatchingDonorsCellProps {
  accessible: boolean;
  title: string;
}
