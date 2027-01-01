/**
 * The id of a heading, which is also the last part of its address. Other sites
 * link to these, so the rule must stay as it is.
 */
export function headingId(heading: HTMLElement): string {
  return (heading.textContent ?? '')
    .trim()
    .toLowerCase()
    .replace(/^\d+\. /, '')
    .replace(/ /g, '-')
    .replace(/[^a-z-]/gi, '')
}
