const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// True only for a canonical UUID string. Used on anything that arrives from
// the outside (cookie, URL, form field) before it reaches a database query,
// so a malformed value is treated as "not found" instead of a Postgres error.
export function isUuid(value: unknown): value is string {
  return typeof value === "string" && UUID_PATTERN.test(value);
}
