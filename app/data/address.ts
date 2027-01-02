/**
 * Addresses come to us through the settings page of a host, and such a page is not always kind to
 * them: pasted as a list, "https://…" can arrive as "https\://…", with a quotation mark around it or
 * a space behind it. Nothing else on this site reads an address from the settings directly.
 */
export function cleanAddress(value?: unknown): string {
  return String(value || '').replace(/[\\\s"']/g, '').replace(/\/+$/, '')
}
