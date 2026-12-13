import { bpDownSm } from "@databiosphere/findable-ui/lib/styles/common/mixins/breakpoints";
import styled from "@emotion/styled";
import { Stack } from "@mui/material";

/**
 * Export page section title and description, with the 16px side padding that lines it up with the edge-to-edge
 * export method cards on mobile.
 */
export const StyledStack = styled(Stack)`
  gap: 4px;

  ${bpDownSm} {
    padding: 0 16px;
  }
`;
