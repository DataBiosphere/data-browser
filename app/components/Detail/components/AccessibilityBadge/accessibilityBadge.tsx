import { StatusChip } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/statusChip";
import { Fade } from "@mui/material";
import type { JSX } from "react";
import type { AccessibilityBadgeProps } from "./types";

/**
 * Status chip for the entity's accessibility, inside a fade transition.
 * @param props - Component props.
 * @param props.badgeProps - The status chip's color and label.
 * @param props.fadeProps - Props for the fade.
 * @returns The accessibility badge.
 */
export const AccessibilityBadge = ({
  badgeProps,
  fadeProps,
}: AccessibilityBadgeProps): JSX.Element => {
  return (
    <Fade {...fadeProps}>
      <StatusChip {...badgeProps} />
    </Fade>
  );
};
