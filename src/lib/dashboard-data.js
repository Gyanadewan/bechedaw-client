// SERVER-ONLY data access for the dashboards. Imports the MongoDB
// handle from `@/lib/auth`; never import this from Client Components.
//
// Collections: Better Auth owns `user`/`session`/`account`/`verification`.
// Marketplace collections (`listings`, `orders`, `reviews`) are created
// on first use. Orders/reviews have no creation flow yet, so queries
// legitimately return empty results until those features exist — the
// dashboards render honest empty states instead of sample data.

import { ObjectId } from "mongodb";
import {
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
  return {
    id: String(doc._id),
    title:
      doc.title || doc.productTitle || doc.itemTitle || doc.listingTitle || "",
    buyerId: doc.buyerId ? String(doc.buyerId) : null,
    buyerEmail: doc.buyerEmail || "",
    sellerId: doc.sellerId ? String(doc.sellerId) : null,
    sellerEmail: doc.sellerEmail || "",
    total: doc.total ?? doc.totalAmount ?? doc.amount ?? null,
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

// ---- Listings ----

export async function getListingsBySeller(sellerId) {
  const docs = await findSorted("listings", { sellerId: String(sellerId) });
  return docs.map(serializeListing);
}

export async function getAllListings() {
  const docs = await findSorted("listings", {});
  return docs.map(serializeListing);
}

export async function getListingById(id) {
  const doc = await mongoDb
    .collection("listings")
    .findOne({ $or: toIdQuery(id) });
  return serializeListing(doc);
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
