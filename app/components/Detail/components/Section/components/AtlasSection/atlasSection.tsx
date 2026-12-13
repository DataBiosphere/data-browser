import { SectionTitle } from "@databiosphere/findable-ui/lib/components/common/Section/components/SectionTitle/sectionTitle";
import { SectionContent } from "@databiosphere/findable-ui/lib/components/common/Section/section.styles";
import { STACK_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/stack";
import { TYPOGRAPHY_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/typography";
import { Typography } from "@mui/material";
import { JSX } from "react";
import { NetworkIcon } from "../../../../../common/NetworkIcon/networkIcon";
import { StyledAtlas, StyledSection } from "./atlasSection.styles";
import { Atlas } from "./types";

interface AtlasProps {
  atlases: Atlas[];
}

export const AtlasSection = ({ atlases }: AtlasProps): JSX.Element => {
  return (
    <StyledSection>
      <SectionTitle title="Atlas" />
      <SectionContent>
        {atlases.length > 0 ? (
          atlases.map(({ atlasName, networkKey }, i) => (
            <StyledAtlas key={i} direction={STACK_PROPS.DIRECTION.ROW}>
              <NetworkIcon networkKey={networkKey} />
              <Typography variant={TYPOGRAPHY_PROPS.VARIANT.BODY_400}>
                {atlasName}
              </Typography>
            </StyledAtlas>
          ))
        ) : (
          <Typography variant={TYPOGRAPHY_PROPS.VARIANT.BODY_400}>
            None
          </Typography>
        )}
      </SectionContent>
    </StyledSection>
  );
};
