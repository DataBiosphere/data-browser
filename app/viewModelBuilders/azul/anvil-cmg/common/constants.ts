/**
 * Non-verbatim tables that Azul reports for every dataset and that are left out of the export omitted tables warning:
 * `datarepo_row_ids` is internal to TDR, and `file_inventory` duplicates the `anvil_file` table.
 */
export const IGNORED_NON_VERBATIM_TABLES: readonly string[] = [
  "datarepo_row_ids",
  "file_inventory",
];
