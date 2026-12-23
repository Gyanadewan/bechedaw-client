/**
 * BecheDaw authentication adapter — the single integration point for sign-in.
 *
 * STATUS: Authentication is NOT configured in this project yet.
 * - `package.json` has no `better-auth` dependency (only next/react/react-icons).
 * - There is no auth server config, auth client, `/api/auth/*` route, or `.env`.
 *
 * Do NOT add fake logins, manually stored passwords, hardcoded users/roles,
 * or invented API endpoints here.
 *
 * TODO — wire up Better Auth once it is installed/configured:
 * 1. Create the Better Auth server config (e.g. `src/lib/auth-server.js`,
 *    with the database adapter, email/password and Google providers, and a
 *    server-defined `role` field on the user schema) plus its
 *    `app/api/auth/[...all]` route handler and required env secrets.
 * 2. Create `src/lib/auth-client.js` with `createAuthClient()` from
 *    `better-auth/react`, then replace the stub bodies below with, e.g.:
 *
 *      import { signIn } from "@/lib/auth-client";
 *
 *      // Email + password:
 *      const { data, error } = await signIn.email({
 *        email,
 *        password,
 *        rememberMe,
 *      });
 *      if (error) throw error;
 *      return data; // data.user — any `role` must come from the server session
 *
 *      // Google (only after the Google provider + env credentials exist):
 *      await signIn.social({ provider: "google", callbackURL: "/" });
 *
 * 3. Confirm the role redirect paths below against the real dashboard
 *    routes once those routes are created.
 */

/** Thrown until Better Auth is configured — lets the UI show honest feedback. */
export class AuthNotConfiguredError extends Error {
  constructor(action = "Sign-in") {
    super(
      `${action} is not available yet because authentication has not been configured for BecheDaw.`,
    );
    this.name = "AuthNotConfiguredError";
    this.code = "AUTH_NOT_CONFIGURED";
  }
}

/**
 * Sign in with email and password.
 *
 * @param {{ email: string, password: string, rememberMe: boolean }} credentials
 * @returns {Promise<{ user: { id?: string, email?: string, role?: string } }>}
 *   Resolves with the authenticated user returned by the auth provider.
 *   The user's `role`, when present, must originate from the verified
 *   server-side session — never from form input or email heuristics.
 */
export async function signInWithEmail() {
  // TODO: replace with the Better Auth `signIn.email(...)` call shown above.
  throw new AuthNotConfiguredError("Email sign-in");
}

/**
 * Sign in with Google.
 * Only usable once Better Auth's Google provider is configured with env
 * credentials; resolves/redirects through the provider until then it throws.
 *
 * @returns {Promise<never>}
 */
export async function signInWithGoogle() {
  // TODO: replace with `signIn.social({ provider: "google", ... })` (see above).
  throw new AuthNotConfiguredError("Google sign-in");
}

/**
 * Post-sign-in destinations by role.
 *
 * TODO: confirm these paths against the actual dashboard routes when they
 * are created (`/seller` and `/admin` do not exist in this project yet).
 * Unknown or missing roles fall back to the home page — never grant a
 * privileged destination based on unverified client-side data.
 */
const ROLE_REDIRECTS = {
  admin: "/admin",
  seller: "/seller",
  buyer: "/listings",
  user: "/listings",
};

/**
 * @param {string | undefined} role Role from the verified server session.
 * @returns {string} Path to redirect to after a successful sign-in.
 */
export function getPostSignInRedirect(role) {
  if (typeof role !== "string") {
    return "/";
  }

  return ROLE_REDIRECTS[role.trim().toLowerCase()] ?? "/";
}
