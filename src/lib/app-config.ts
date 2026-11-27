/**
 * Server-side application identity configuration.
 * Never trust client-provided APP_ID values; always read from server env.
 */
function parseAppId(): number {
  const raw = process.env.APP_ID?.trim();
  if (!raw) return 1;
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw new Error(`Invalid APP_ID environment variable: "${raw}". Must be a positive integer.`);
  }
  return parsed;
}

export const APP_ID = parseAppId();

/**
 * Optional cookie domain for cross-subdomain session sharing
 * (e.g. ".dtacticsit.com" for kolamfest.dtacticsit.com & photofest.dtacticsit.com).
 */
export const COOKIE_DOMAIN = process.env.COOKIE_DOMAIN?.trim() || undefined;

