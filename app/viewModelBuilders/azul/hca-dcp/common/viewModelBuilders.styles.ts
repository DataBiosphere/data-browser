import styled from "@emotion/styled";
import { Box } from "@mui/material";

export const StyledAccessionsGrid = styled(Box)`
  display: grid;
  gap: 4px;
  grid-template-columns: auto 1fr;
`;

export const StyledAccessionsValue = styled(Box)`
  display: flex;
  flex-wrap: wrap;
`;

export const StyledFileCountsGrid = styled(Box)`
  align-self: stretch;
  display: grid;
  gap: 8px;
  grid-template-columns: 1fr auto;
`;
