/**
 * Prefix of the AnVIL tables that the export keeps, reduced to the rows associated with a biosample, when they are too
 * large to export in full; other tables that are too large are left out.
 */
export const ANVIL_TABLE_PREFIX = "anvil_";

/**
 * Non-verbatim tables that Azul reports for every dataset and that are left out of the export omitted tables warning:
 * `datarepo_row_ids` is internal to TDR, and `file_inventory` duplicates the `anvil_file` table.
 */
export const IGNORED_NON_VERBATIM_TABLES: readonly string[] = [
  "datarepo_row_ids",
  "file_inventory",
];
