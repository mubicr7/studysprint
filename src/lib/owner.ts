import "server-only";
import { cookies } from "next/headers";

// Anonymous identity: a random UUID in an httpOnly cookie. It is created
// lazily, only when the visitor first creates a deck, because Next.js can
// set cookies only in Server Actions or route handlers.

const COOKIE_NAME = "studysprint_owner";
const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Read-only: safe in Server Components. Returns null when there is no cookie,
// or when it holds something that is not a UUID (so a tampered value never
// reaches a database query).
export async function getOwnerId(): Promise<string | null> {
  const value = (await cookies()).get(COOKIE_NAME)?.value;
  return value && UUID_PATTERN.test(value) ? value : null;
}

// Write context only (Server Actions, route handlers). Reuses the existing
// owner, or sets a fresh cookie.
export async function getOrCreateOwnerId(): Promise<string> {
  const existing = await getOwnerId();
  if (existing) return existing;

  const id = crypto.randomUUID();
  (await cookies()).set(COOKIE_NAME, id, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: ONE_YEAR_SECONDS,
  });
  return id;
}
