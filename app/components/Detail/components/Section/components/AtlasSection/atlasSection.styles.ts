import { GridPaperSection } from "@databiosphere/findable-ui/lib/components/common/Section/section.styles";
import styled from "@emotion/styled";
import { Stack } from "@mui/material";

export const StyledAtlas = styled(Stack)`
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
`;

export const StyledSection = styled(GridPaperSection)`
  img {
    box-sizing: content-box;
    padding: 4px;
  }
`;
