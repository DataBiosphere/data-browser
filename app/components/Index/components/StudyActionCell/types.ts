import type { ButtonProps } from "@mui/material";

export interface StudyActionCellProps {
  buttonProps: Pick<ButtonProps, "color" | "variant">;
  label: string;
  // Absent when the action has nowhere to link, e.g. a dataset with no dbGaP ID; the button is then disabled.
  url?: string;
}
