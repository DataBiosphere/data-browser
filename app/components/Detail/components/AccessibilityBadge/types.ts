import type { StatusChipProps } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/types";
import type { FadeProps } from "@mui/material";

/**
 * Props for the AccessibilityBadge component.
 */
export interface AccessibilityBadgeProps {
  badgeProps: Pick<StatusChipProps, "color" | "label">;
  fadeProps: Partial<Omit<FadeProps, "children">>;
}
