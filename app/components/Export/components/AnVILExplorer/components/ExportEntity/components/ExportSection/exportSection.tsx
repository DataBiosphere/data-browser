import { TYPOGRAPHY_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/typography";
import { Typography } from "@mui/material";
import type { JSX } from "react";
import { StyledStack } from "../../../common/stack.styles";

/**
 * Returns section title and description for exporting dataset files and metadata.
 * @returns Export section title and description.
 */
export const ExportSection = (): JSX.Element => {
  return (
    <StyledStack gap={1}>
      <Typography
        component="h2"
        variant={TYPOGRAPHY_PROPS.VARIANT.HEADING_SMALL}
      >
        Export
      </Typography>
      <Typography variant={TYPOGRAPHY_PROPS.VARIANT.BODY_LARGE_400}>
        Send this dataset&apos;s files and metadata to a supported cloud
        workspace for analysis.
      </Typography>
    </StyledStack>
  );
};
