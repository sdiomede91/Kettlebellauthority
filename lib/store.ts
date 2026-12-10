import "server-only";

/**
 * Minimal Supabase writer using the REST API, so no SDK is needed yet.
 * Returns false when storage isn't configured, so callers can respond honestly.
 */
export async function insertRow(table: "subscribers" | "submissions", row: Record<string, unknown>) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return { stored: false as const, reason: "not-configured" as const };

  const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/${table}`, {
    method: "POST",
    headers: {
      apikey: key,
      authorization: `Bearer ${key}`,
      "content-type": "application/json",
      prefer: "return=minimal,resolution=ignore-duplicates",
    },
    body: JSON.stringify(row),
    cache: "no-store",
  });
  if (!res.ok) {
    console.error(`Supabase insert into ${table} failed`, res.status, await res.text().catch(() => ""));
    return { stored: false as const, reason: "error" as const };
  }
  return { stored: true as const };
}
