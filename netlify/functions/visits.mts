import { getStore } from "@netlify/blobs";

// Visit counter for the portfolio.
//   GET  /api/visits -> { count }      read only
//   POST /api/visits -> { count }      add one visit, return the new total
//
// Netlify Blobs is last-write-wins, so the increment uses a compare-and-swap
// loop (onlyIfMatch / onlyIfNew): if two visits land at once, one write is
// rejected and retried with the fresh value instead of being silently lost.

const KEY = "total";
const MAX_ATTEMPTS = 20;
const backoff = (attempt: number) =>
  new Promise((r) => setTimeout(r, Math.random() * 20 * Math.min(attempt + 1, 5)));

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

export default async (req: Request) => {
  const store = getStore({ name: "portfolio-visits", consistency: "strong" });

  if (req.method === "GET") {
    const current = (await store.get(KEY, { type: "json" })) as { count: number } | null;
    return json({ count: current?.count ?? 0 });
  }

  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    const entry = await store.getWithMetadata(KEY, { type: "json" });

    if (!entry) {
      const { modified } = await store.setJSON(KEY, { count: 1 }, { onlyIfNew: true });
      if (modified) return json({ count: 1 });
      await backoff(attempt);
      continue; // someone else created it first; read again
    }

    const next = ((entry.data as { count: number }).count ?? 0) + 1;
    const { modified } = await store.setJSON(KEY, { count: next }, { onlyIfMatch: entry.etag });
    if (modified) return json({ count: next });
    // another visit changed it in between; wait a moment and retry with the fresh value
    await backoff(attempt);
  }

  return json({ error: "Busy, try again" }, 503);
};

export const config = { path: "/api/visits" };
