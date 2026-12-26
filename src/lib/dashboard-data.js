// SERVER-ONLY data access for the dashboards. Imports the MongoDB
// handle from `@/lib/auth`; never import this from Client Components.
//
// Collections: Better Auth owns `user`/`session`/`account`/`verification`.
// Orders/reviews (`orders`, `reviews`) are created on first use and
// have no creation flow yet, so queries legitimately return empty
// results until those features exist — the dashboards render honest
// empty states instead of sample data.
//
// Listings/products are the exception: they live in the Express
// backend's `products` collection and are read through its public
// GET APIs (`/api/products`), the same API the server actions write
// to. There is no Next.js-side `listings` collection anymore.

import { ObjectId } from "mongodb";
import { headers } from "next/headers";
import {
  auth,
  mongoDb,
  normalizeRole,
  normalizeSellerApplicationStatus,
} from "@/lib/auth";

export const LISTING_CATEGORIES = [
  "Electronics",
  "Fashion",
  "Home & Living",
  "Vehicles",
  "Books & Media",
  "Sports & Outdoors",
  "Other",
];

export const LISTING_CONDITIONS = ["Like New", "Good", "Fair"];

function toIdQuery(id) {
  const query = [{ _id: id }];
  if (typeof id === "string" && ObjectId.isValid(id)) {
    query.unshift({ _id: new ObjectId(id) });
  }
  return query;
}

function serializeDate(value) {
  if (!value) {
    return null;
  }
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

export function formatDate(value) {
  const iso = serializeDate(value);
  if (!iso) {
    return "—";
  }
  return new Date(iso).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function formatMoney(value) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) {
    return "—";
  }
  return amount.toLocaleString(undefined, {
    style: "currency",
    currency: "USD",
  });
}

function serializeUser(doc) {
  if (!doc) {
    return null;
  }
  return {
    id: String(doc._id),
    name: doc.name || "",
    email: doc.email || "",
    image: doc.image || null,
    emailVerified: Boolean(doc.emailVerified),
    role: normalizeRole(doc.role),
    sellerApplicationStatus: normalizeSellerApplicationStatus(
      doc.sellerApplicationStatus,
    ),
    sellerAppliedAt: serializeDate(doc.sellerAppliedAt),
    sellerReviewedAt: serializeDate(doc.sellerReviewedAt),
    banned: Boolean(doc.banned),
    createdAt: serializeDate(doc.createdAt),
    updatedAt: serializeDate(doc.updatedAt),
  };
}

function serializeListing(doc) {
  if (!doc) {
    return null;
  }
  return {
    id: String(doc._id),
    sellerId: doc.sellerId ? String(doc.sellerId) : null,
    sellerEmail: doc.sellerEmail || "",
    sellerName: doc.sellerName || "",
    title: doc.title || "",
    description: doc.description || "",
    price: Number(doc.price) || 0,
    category: doc.category || "",
    condition: doc.condition || "",
    location: doc.location || "",
    imageUrl: doc.imageUrl || "",
    status: doc.status || "active",
    createdAt: serializeDate(doc.createdAt),
    updatedAt: serializeDate(doc.updatedAt),
  };
}

function serializeOrder(doc) {
  if (!doc) {
    return null;
  }
  const total = doc.total ?? doc.totalAmount ?? doc.amount ?? null;
  const quantity = Number(doc.quantity) || 1;
  return {
    id: String(doc._id),
    title:
      doc.title || doc.productTitle || doc.itemTitle || doc.listingTitle || "",
    imageUrl: doc.imageUrl || doc.image || "",
    listingId: doc.listingId ? String(doc.listingId) : null,
    productId: doc.productId ? String(doc.productId) : null,
    buyerId: doc.buyerId ? String(doc.buyerId) : null,
    buyerEmail: doc.buyerEmail || "",
    sellerId: doc.sellerId ? String(doc.sellerId) : null,
    sellerEmail: doc.sellerEmail || "",
    price:
      doc.price ??
      (total != null ? Number(total) / quantity : null),
    quantity,
    total,
    totalAmount: total,
    currency: doc.currency || "usd",
    status: doc.status || "",
    paymentStatus: doc.paymentStatus || (doc.paid ? "paid" : ""),
    createdAt: serializeDate(doc.createdAt),
  };
}

function serializeReview(doc) {
  if (!doc) {
    return null;
  }
  return {
    id: String(doc._id),
    title: doc.title || doc.listingTitle || doc.productTitle || "",
    authorId: doc.authorId || doc.userId ? String(doc.authorId || doc.userId) : null,
    authorName: doc.authorName || doc.userName || "",
    authorEmail: doc.authorEmail || doc.userEmail || "",
    rating: Number(doc.rating) || 0,
    comment: doc.comment || doc.text || doc.content || "",
    status: doc.status || "",
    createdAt: serializeDate(doc.createdAt),
  };
}

async function findSorted(collection, filter, sort = { createdAt: -1 }) {
  return mongoDb
    .collection(collection)
    .find(filter)
    .sort(sort)
    .toArray();
}

export async function countDocuments(collection, filter = {}) {
  return mongoDb.collection(collection).countDocuments(filter);
}

// ---- Users ----

export async function getAllUsers() {
  const docs = await findSorted("user", {});
  return docs.map(serializeUser);
}

export async function getUserById(id) {
  const doc = await mongoDb
    .collection("user")
    .findOne({ $or: toIdQuery(id) });
  return serializeUser(doc);
}

export async function getPendingSellerApplications() {
  const docs = await findSorted("user", {
    sellerApplicationStatus: "pending",
  });
  return docs.map(serializeUser);
}

export async function getSellers() {
  const docs = await findSorted("user", { role: "seller" });
  return docs.map(serializeUser);
}

// ---- Listings (Express `/api/products` API) ----

// Server-side only. `API_URL` wins when set (deployed backends);
// `NEXT_PUBLIC_API_URL` is the existing local-dev setting.
const API_BASE_URL = (
  process.env.API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:5000"
).replace(/\/+$/, "");

async function fetchProducts(path) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}/api/products${path}`, {
      // No-store: a newly created listing must show up immediately on
      // My Listings / Browse after the redirect, never a cached page.
      cache: "no-store",
    });
  } catch {
    throw new Error(
      "Could not reach the listings service. Please try again later.",
    );
  }
  if (!response.ok) {
    let message = "";
    try {
      message = (await response.json())?.message || "";
    } catch {
      // Non-JSON error body; fall through to the generic message.
    }
    throw new Error(message || `Listings request failed (${response.status}).`);
  }
  return response.json();
}

export async function getListingsBySeller(sellerId) {
  const docs = await fetchProducts(
    `?sellerId=${encodeURIComponent(String(sellerId))}`,
  );
  return docs.map(serializeListing);
}

export async function getAllListings() {
  const docs = await fetchProducts("");
  return docs.map(serializeListing);
}

// Browse Listings filters travel to the backend (`GET /api/products`
// accepts `category` — a category name or the id returned by
// `GET /api/categories/popular` — plus the `q` search term) instead of
// filtering an already-loaded list here.
export async function getFilteredListings({
  category = "",
  q = "",
  sellerId = "",
} = {}) {
  const params = new URLSearchParams();
  if (category) {
    params.set("category", category);
  }
  if (q) {
    params.set("q", q);
  }
  if (sellerId) {
    params.set("sellerId", sellerId);
  }
  const qs = params.toString();
  const docs = await fetchProducts(qs ? `?${qs}` : "");
  return docs.map(serializeListing);
}

export async function countListings() {
  const docs = await fetchProducts("");
  return docs.length;
}

export async function getListingById(id) {
  try {
    const doc = await fetchProducts(`/${encodeURIComponent(id)}`);
    return serializeListing(doc);
  } catch (error) {
    if (error.message === "Product not found") {
      return null;
    }
    throw error;
  }
}

// ---- Orders ----

export async function getOrdersByBuyer(buyerId) {
  const docs = await findSorted("orders", { buyerId: String(buyerId) });
  return docs.map(serializeOrder);
}

export async function getOrdersBySeller(sellerId) {
  const docs = await findSorted("orders", { sellerId: String(sellerId) });
  return docs.map(serializeOrder);
}

export async function getAllOrders() {
  const docs = await findSorted("orders", {});
  return docs.map(serializeOrder);
}

// Buyer My Orders reads go through the Express orders API
// (`GET /api/orders/me`, `GET /api/orders/:id`) instead of MongoDB
// directly, so the API's token + buyer checks are the access control.
// The token exchange mirrors `getAccessToken` in
// `@/app/dashboard/actions`: the session cookie is traded for a
// short-lived Better Auth JWT verified by the server via JWKS.
async function fetchOrders(path) {
  const requestHeaders = await headers();
  const tokenResult = await auth.api.getToken({ headers: requestHeaders });
  if (!tokenResult?.token) {
    throw new Error("Your session has expired. Please sign in again.");
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}/api/orders${path}`, {
      headers: {
        Authorization: `Bearer ${tokenResult.token}`,
      },
      // No-store: a just-completed purchase must appear immediately.
      cache: "no-store",
    });
  } catch {
    throw new Error(
      "Could not reach the orders service. Please try again later.",
    );
  }

  if (!response.ok) {
    let message = "";
    try {
      message = (await response.json())?.message || "";
    } catch {
      // Non-JSON error body; fall through to the generic message.
    }
    throw new Error(message || `Orders request failed (${response.status}).`);
  }
  return response.json();
}

export async function getMyOrders() {
  const result = await fetchOrders("/me");
  const docs = result?.data ?? result;
  if (!Array.isArray(docs)) {
    throw new Error("Orders request failed. Please try again later.");
  }
  return docs.map(serializeOrder);
}

export async function getMyOrderById(id) {
  try {
    const result = await fetchOrders(`/${encodeURIComponent(id)}`);
    return serializeOrder(result?.data ?? result);
  } catch (error) {
    // The API only returns the buyer's own orders, so its 404 covers
    // both missing and other buyers' orders.
    if (error.message === "Order not found") {
      return null;
    }
    throw error;
  }
}

// ---- Reviews ----

export async function getReviewsByAuthor(authorId) {
  const docs = await findSorted("reviews", {
    $or: [{ authorId: String(authorId) }, { userId: String(authorId) }],
  });
  return docs.map(serializeReview);
}

export async function getAllReviews() {
  const docs = await findSorted("reviews", {});
  return docs.map(serializeReview);
}
