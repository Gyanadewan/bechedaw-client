// SERVER-ONLY Better Auth configuration.
// Never import this file from a Client Component: it imports the MongoDB
// driver. Client code must use `@/lib/auth-client` instead.

import { betterAuth } from "better-auth";
import { jwt } from "better-auth/plugins";
import { admin } from "better-auth/plugins/admin";
import { createAccessControl } from "better-auth/plugins/access";
import { defaultStatements } from "better-auth/plugins/admin/access";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { headers } from "next/headers";

export const USER_ROLES = ["buyer", "seller", "admin"];
export const DEFAULT_ROLE = "buyer";

export function normalizeRole(role) {
  return USER_ROLES.includes(role) ? role : DEFAULT_ROLE;
}

// Route segments per Assignment 10: the buyer role lives at
// `/dashboard/user`; seller and admin use their role names.
const ROLE_DASHBOARD_SEGMENTS = {
  buyer: "user",
  seller: "seller",
  admin: "admin",
};

export function getDashboardPath(role, sellerStatus, sellerApplicationStatus) {
  const normalizedRole = normalizeRole(role);
  const isApprovedSeller =
    sellerStatus === "approved" || sellerApplicationStatus === "approved";
  const isPendingSeller =
    !isApprovedSeller &&
    (sellerStatus === "pending" || sellerApplicationStatus === "pending");

  // Pending sellers land on the pending-status page, not the seller
  // dashboard. Approved sellers (and legacy sellers with no status
  // recorded) use the seller dashboard.
  if (normalizedRole === "seller" && isPendingSeller) {
    return "/dashboard/seller-pending";
  }
  return `/dashboard/${ROLE_DASHBOARD_SEGMENTS[normalizedRole]}`;
}

export const SELLER_APPLICATION_STATUSES = [
  "none",
  "pending",
  "approved",
  "rejected",
];

export function normalizeSellerApplicationStatus(status) {
  return SELLER_APPLICATION_STATUSES.includes(status) ? status : "none";
}

// Access control for the three BecheDaw roles. Only `admin` may use the
// admin plugin endpoints (including set-role); buyer/seller have no
// user-management permissions.
const ac = createAccessControl(defaultStatements);
const buyerRole = ac.newRole({
  user: [],
  session: [],
});
const sellerRole = ac.newRole({
  user: [],
  session: [],
});
const adminRole = ac.newRole({
  user: [
    "create",
    "list",
    "set-role",
    "ban",
    "impersonate",
    "delete",
    "set-password",
    "set-email",
    "set-phone",
    "get",
    "update",
  ],
  session: ["list", "revoke", "delete"],
});

// Reuse one MongoClient per server instance (Next.js dev / Vercel
// serverless module cache keeps this singleton warm).
const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db("bechedaw");

// Server-only database handle for dashboard queries/actions in
// `@/lib/dashboard-data` and server actions. Never import from client code.
export const mongoDb = db;

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    maxPasswordLength: 128,
  },
   socialProviders: {
        google: { 
            clientId: process.env.GOOGLE_CLIENT_ID , 
            clientSecret: process.env.GOOGLE_CLIENT_SECRET , 
        }, 
    },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // refresh rolling expiry at most once a day
    // Cookie cache is intentionally left disabled so server-side role
    // checks always read the current role from the database session.
  },
  // Assigns the saved `role` for email/password sign-ups from the
  // validated `sellerStatus` selection ("I want to Buy/Sell" on the
  // Sign Up page). The client can never send `role` itself: the admin
  // plugin marks it `input: false` with no default, so a client-sent
  // role throws FIELD_NOT_ALLOWED (400) before user creation. This
  // trusted server-side hook therefore converts the accepted
  // `sellerStatus` input into the stored role:
  //   "pending" -> role "seller" (seller application awaiting approval)
  //   "none"    -> role "user"   (regular user; normalizeRole maps it
  //                               to the buyer dashboard segment)
  // Sign-ups without `sellerStatus` (admin-created users, OAuth) are
  // left untouched, preserving admin-chosen/default roles. It also
  // keeps the canonical `sellerApplicationStatus` field (read by the
  // admin seller-review flow) in sync with `sellerStatus`.
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          if (user.sellerStatus === "pending") {
            return {
              data: {
                ...user,
                role: "seller",
                sellerApplicationStatus: "pending",
              },
            };
          }
          if (user.sellerStatus === "none") {
            return {
              data: {
                ...user,
                role: "user",
                sellerApplicationStatus: "none",
              },
            };
          }
          return undefined;
        },
      },
    },
  },
  user: {
    additionalFields: {
      // Buy/Sell selection sent from the Sign Up page. Clients may only
      // request "pending" (Sell) or "none" (Buy); the transform clamps
      // any other value (e.g. "approved") to "none", so clients can
      // never self-approve. The create hook above turns this validated
      // selection into the saved `role`. "approved"/"rejected" are set
      // only by trusted server-side admin operations.
      sellerStatus: {
        type: "string",
        required: false,
        defaultValue: "none",
        input: true,
        transform: {
          input: (value) => (value === "pending" ? "pending" : "none"),
        },
      },
      // Seller-application lifecycle. Clients may only *request* "pending"
      // at sign-up (the "I want to Sell" option); the transform clamps any
      // other client-supplied value to "none", so clients can never
      // self-approve. "approved"/"rejected" are set only by trusted
      // server-side admin operations. `role` stays server-assigned:
      // the admin plugin marks it `input: false` with no default, so
      // sending it from a client throws FIELD_NOT_ALLOWED (400) and
      // previously broke registration entirely.
      sellerApplicationStatus: {
        type: "string",
        required: false,
        defaultValue: "none",
        input: true,
        transform: {
          input: (value) => (value === "pending" ? "pending" : "none"),
        },
      },
    },
  },
  database: mongodbAdapter(db, {
    client,
  }),
  plugins: [
    // Issues short-lived JWTs for the signed-in user (`subject` = user
    // id) at GET /api/auth/token and publishes the signing keys at
    // GET /api/auth/jwks. Server Actions exchange the session for one
    // of these tokens to call the Express API (`/api/products`), which
    // verifies it against the JWKS endpoint (see the server's
    // `verifyToken` middleware). Without this plugin the Express
    // backend cannot authenticate any request.
    jwt(),
    // The admin plugin adds a `role` field with `input: false`, so no
    // client sign-up/sign-in request can ever set it directly. New users
    // receive `defaultRole` ("buyer") unless the trusted `databaseHooks`
    // create hook above assigns "user"/"seller" from the validated
    // `sellerStatus` sign-up selection; `admin` can only be assigned
    // through the admin-guarded set-role endpoint (see `setUserRole`
    // below) or a trusted direct database update when bootstrapping
    // the very first admin.
    admin({
      ac,
      defaultRole: DEFAULT_ROLE,
      adminRoles: ["admin"],
      roles: {
        buyer: buyerRole,
        seller: sellerRole,
        admin: adminRole,
      },
    }),
  ],
});

/**
 * Server-side session lookup for Server Components / Route Handlers.
 * Returns the Better Auth session (including `user.role`) or `null`.
 */
export async function getServerSession() {
  const requestHeaders = await headers();
  const session = await auth.api.getSession({ headers: requestHeaders });
  return session ?? null;
}

/**
 * Server-side role verification. Returns the session only when the
 * signed-in user actually has one of `allowedRoles`; otherwise `null`.
 * Callers decide whether to redirect to sign-in or to the user's own
 * dashboard. Never trust a role sent from the client.
 */
export async function requireRole(allowedRoles) {
  const session = await getServerSession();
  if (!session?.user) {
    return null;
  }
  return allowedRoles.includes(normalizeRole(session.user.role))
    ? session
    : null;
}

/**
 * Trusted server-side role assignment. This is a plain server function
 * (not a public route): it re-verifies that the caller is a signed-in
 * admin and then delegates to the admin plugin's permission-checked
 * set-role endpoint. The first admin account must be promoted directly
 * in MongoDB (Atlas data explorer: set `role` to "admin" on that user)
 * because no admin exists yet to call this.
 */
export async function setUserRole({ userId, role }) {
  if (!USER_ROLES.includes(role)) {
    throw new Error(`Invalid role: ${role}`);
  }

  const session = await getServerSession();
  if (!session?.user || normalizeRole(session.user.role) !== "admin") {
    throw new Error("Forbidden: only an admin can assign roles.");
  }

  const requestHeaders = await headers();
  return auth.api.setRole({
    headers: requestHeaders,
    body: { userId, role },
  });
}
