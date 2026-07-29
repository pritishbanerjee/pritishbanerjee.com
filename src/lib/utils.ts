/**
 * Small, boring helpers shared across pages/components. Keep this file
 * free of anything content-collection-specific — that belongs in
 * related-content.ts. If a function needs a third sibling, it belongs
 * in its own file, not bolted on here.
 */

/** Formats a Date for visible display, e.g. "12 Mar 2026". */
export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** Joins class name fragments, skipping falsy values. Not a full
 * `clsx` replacement — intentionally minimal, add a dependency only
 * if real conditional-class complexity shows up later. */
export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
