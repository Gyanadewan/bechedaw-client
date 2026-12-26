// Client-safe access to the Express backend API.
//
// The dashboards read listings through the server-only helpers in
// `@/lib/dashboard-data` (which import the MongoDB/auth server code and
// cannot run in the browser). Browser components use this utility
// instead, with the same environment configuration: `NEXT_PUBLIC_API_URL`
// is the value exposed to the client (`API_URL` is server-only and wins
// there), falling back to the local backend.
const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.API_URL ||
  "http://localhost:5000"
).replace(/\/+$/, "");

async function apiFetch(path) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      // Popular categories/counts change as sellers publish listings;
      // never serve a cached response.
      cache: "no-store",
    });
  } catch {
    throw new Error(
      "Could not reach the categories service. Please check your connection and try again.",
    );
  }

  if (!response.ok) {
    let message = "";
    try {
      message = (await response.json())?.message || "";
    } catch {
      // Non-JSON error body; fall through to the generic message.
    }
    throw new Error(
      message || `Categories request failed (${response.status}).`,
    );
  }

  return response.json();
}

// GET /api/categories/popular — the homepage's top categories by product
// count. The API returns a bare array (like GET /api/products); wrapped
// `{ data }` / `{ categories }` payloads are accepted too.
export async function fetchPopularCategories(limit = 6) {
  const safeLimit = Math.min(Math.max(Number(limit) || 6, 1), 20);
  const payload = await apiFetch(
    `/api/categories/popular?limit=${safeLimit}`,
  );
  const categories = Array.isArray(payload)
    ? payload
    : payload?.data || payload?.categories || payload?.results;

  if (!Array.isArray(categories)) {
    throw new Error("Categories request failed. Please try again later.");
  }

  return categories.slice(0, safeLimit);
}
