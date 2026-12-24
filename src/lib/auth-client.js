// CLIENT-ONLY Better Auth client. Safe to import from Client Components:
// it never imports MongoDB or any server secret.

import { createAuthClient } from "better-auth/react";
import { adminClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  // Same-origin by default (window.location.origin). Only set an explicit
  // base URL when the API is hosted elsewhere, via a public env var so
  // Next.js inlines it into the browser bundle.
  baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || undefined,
  plugins: [adminClient()],
});

export const { signIn, signUp, signOut, useSession, updateUser } = authClient;

const ROLE_DASHBOARD_PATHS = {
  buyer: "/dashboard/user",
  user: "/dashboard/user",
  seller: "/dashboard/seller",
  admin: "/dashboard/admin",
};

/**
 * UI navigation helper only: maps the saved role/status returned in the
 * verified session (never a frontend selection) to that user's dashboard
 * URL. Pending sellers land on the seller pending-status page; approved
 * sellers use the seller dashboard. The dashboard pages themselves
 * re-verify the role on the server, so this never grants access.
 */
export function getDashboardPathForRole(role, sellerStatus, sellerApplicationStatus) {
  const isApprovedSeller =
    sellerStatus === "approved" || sellerApplicationStatus === "approved";
  const isPendingSeller =
    !isApprovedSeller &&
    (sellerStatus === "pending" || sellerApplicationStatus === "pending");

  if (role === "seller" && isPendingSeller) {
    return "/dashboard/seller-pending";
  }
  return ROLE_DASHBOARD_PATHS[role] || ROLE_DASHBOARD_PATHS.buyer;
}
