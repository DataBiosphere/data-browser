/**
 * Matches the visually hidden text findable-ui adds to the primary sorted column's header.
 */
const SORT_TEXT = /sorted (?:ascending|descending)/;

/**
 * Matches the sort text at the end of a column header's text.
 */
const TRAILING_SORT_TEXT = new RegExp(`${SORT_TEXT.source}$`);

/**
 * Returns a regex matching a column header's accessible name, with or without the sort text the sorted column carries.
 * @param name - Column name.
 * @returns A RegExp matching the whole header name.
 */
export function columnHeaderName(name: string): RegExp {
  return new RegExp(`^${escapeRegExp(name)}(?:\\s?${SORT_TEXT.source})?$`);
}

/**
 * Escapes regex special characters in a string.
 * @param s - The string to escape.
 * @returns A string with all RegExp special characters escaped.
 */
export function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Returns a column header's text, trimmed, without the sort text the sorted column carries.
 * @param text - Column header text.
 * @returns The column name.
 */
export function stripSortText(text: string): string {
  return text.trim().replace(TRAILING_SORT_TEXT, "").trimEnd();
}
