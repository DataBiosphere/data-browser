import { STACK_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/stack";
import { JSX, ReactNode } from "react";
import { StyledStack } from "./stack.styles";

interface StackProps {
  children: ReactNode | ReactNode[];
}

export const Stack = ({ children }: StackProps): JSX.Element => {
  return (
    <StyledStack
      direction={STACK_PROPS.DIRECTION.ROW}
      spacing={4}
      useFlexGap={true}
    >
      {children}
    </StyledStack>
  );
};
