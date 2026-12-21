export const ENTITY_ROUTE = {
  ACTIVITIES: "activities",
  ALL_STUDIES: "all-studies",
  BIOSAMPLES: "biosamples",
  DATASETS: "datasets",
  DONORS: "donors",
  FILES: "files",
} as const;

/**
 * Find studies columns whose header or ID isn't the category's label or key. Consent keeps its category's key.
 */
export const ALL_STUDIES_COLUMN = {
  ACTION: { HEADER: "Action", ID: "action" },
  CONSENT: { HEADER: "Consent" },
  MATCHING_DONORS: { HEADER: "Matching donors", ID: "matchingDonors" },
  SIZE: { HEADER: "Size", ID: "size" },
} as const;
