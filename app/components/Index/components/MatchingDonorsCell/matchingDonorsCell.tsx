import { useConfig } from "@databiosphere/findable-ui/lib/hooks/useConfig";
import { TYPOGRAPHY_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/typography";
import { useGetSummaryQueryData } from "@databiosphere/findable-ui/lib/views/ExploreView/ui/slots/Summary/hooks/UseGetSummaryQueryData/hook";
import { Typography } from "@mui/material";
import { JSX } from "react";
import { SummaryResponse } from "../../../../apis/azul/anvil-cmg/common/responses";
import { BLURRED_PLACEHOLDER, MATCHING_DONORS_KIND } from "./constants";
import { StyledTypography } from "./matchingDonorsCell.styles";
import { MatchingDonorsCellProps } from "./types";
import { getMatchingDonors } from "./utils";

/**
 * Matching donors cell: the number of the dataset's donors that match the current filters, read from the cached summary.
 * @param props - Component props.
 * @param props.accessible - Whether the user can open the dataset.
 * @param props.title - Dataset title.
 * @returns The count, a blurred placeholder for a dataset the user can't open, or nothing while the summary loads.
 */
export const MatchingDonorsCell = ({
  accessible,
  title,
}: MatchingDonorsCellProps): JSX.Element | null => {
  const { entityConfig } = useConfig();
  const summary = useGetSummaryQueryData<SummaryResponse>(entityConfig.route);
  const matchingDonors = getMatchingDonors(summary, title, accessible);
  if (matchingDonors.kind === MATCHING_DONORS_KIND.LOADING) return null;
  if (matchingDonors.kind === MATCHING_DONORS_KIND.HIDDEN) {
    return (
      <StyledTypography variant={TYPOGRAPHY_PROPS.VARIANT.BODY_400}>
        {BLURRED_PLACEHOLDER}
      </StyledTypography>
    );
  }
  return (
    <Typography variant={TYPOGRAPHY_PROPS.VARIANT.BODY_400}>
      {matchingDonors.count.toLocaleString()}
    </Typography>
  );
};
