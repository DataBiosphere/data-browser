/**
 * Placeholder text blurred in place of the matching donor count of a dataset the user can't open. It isn't a number, so
 * unblurring it shows no false count.
 */
export const BLURRED_PLACEHOLDER = "Hidden";

export const MATCHING_DONORS_KIND = {
  COUNT: "COUNT",
  HIDDEN: "HIDDEN",
  LOADING: "LOADING",
} as const;
