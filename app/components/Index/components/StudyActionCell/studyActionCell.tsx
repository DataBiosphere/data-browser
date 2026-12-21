import {
  ANCHOR_TARGET,
  REL_ATTRIBUTE,
} from "@databiosphere/findable-ui/lib/components/Links/common/entities";
import { isClientSideNavigation } from "@databiosphere/findable-ui/lib/components/Links/common/utils";
import { Button } from "@mui/material";
import Link from "next/link";
import { JSX } from "react";
import { StudyActionCellProps } from "./types";

/**
 * Study action cell: a button to view, or get access to, the dataset.
 * The button fills its cell, so every action button in the column has the same width.
 * An internal URL navigates in the app; an external URL opens in a new tab; with no URL, the button is disabled.
 * @param props - Component props.
 * @param props.buttonProps - Button props, e.g. its color and variant.
 * @param props.label - Button label.
 * @param props.url - URL the button links to.
 * @returns The action button.
 */
export const StudyActionCell = ({
  buttonProps,
  label,
  url,
}: StudyActionCellProps): JSX.Element => {
  if (!url) {
    return (
      <Button {...buttonProps} disabled fullWidth>
        {label}
      </Button>
    );
  }
  if (isClientSideNavigation(url)) {
    return (
      <Button {...buttonProps} component={Link} fullWidth href={url}>
        {label}
      </Button>
    );
  }
  return (
    <Button
      {...buttonProps}
      fullWidth
      href={url}
      rel={REL_ATTRIBUTE.NO_OPENER_NO_REFERRER}
      target={ANCHOR_TARGET.BLANK}
    >
      {label}
    </Button>
  );
};
