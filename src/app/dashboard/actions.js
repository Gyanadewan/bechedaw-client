'use server';

// Server Actions for dashboard mutations. Every action re-verifies the
// session and role on the server and treats FormData as untrusted —
// rendering a form for an authorized role is never the security check.

import { headers } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { ObjectId } from 'mongodb';
import {
  auth,
  getServerSession,
  mongoDb,
  normalizeRole,
  normalizeSellerApplicationStatus,
  setUserRole,
  USER_ROLES,
} from '@/lib/auth';

// Keep in sync with LISTING_CATEGORIES / LISTING_CONDITIONS in
// `@/lib/dashboard-data` and the options in `ListingForm.jsx`.
const LISTING_CATEGORIES = [
  'Electronics',
  'Fashion',
  'Home & Living',
  'Vehicles',
  'Books & Media',
  'Sports & Outdoors',
  'Other',
];
const LISTING_CONDITIONS = ['Like New', 'Good', 'Fair'];

function userIdQuery(id) {
  const query = [{ _id: id }];
  if (typeof id === 'string' && ObjectId.isValid(id)) {
    query.unshift({ _id: new ObjectId(id) });
  }
  return { $or: query };
}

async function requireUserWithRoles(allowedRoles) {
  const session = await getServerSession();
  if (!session?.user) {
    throw new Error('You must be signed in to do that.');
  }
  if (!allowedRoles.includes(normalizeRole(session.user.role))) {
    throw new Error('You do not have permission to do that.');
  }
  return session.user;
}

async function updateUserFields(userId, fields) {
  const result = await mongoDb
    .collection('user')
    .updateOne(userIdQuery(userId), { $set: fields });
  if (result.matchedCount === 0) {
    throw new Error('User not found.');
  }
}

function cleanString(value, fieldLabel, { min = 1, max = 500 } = {}) {
  const text = String(value ?? '').trim();
  if (text.length < min) {
    throw new Error(`${fieldLabel} is required.`);
  }
  if (text.length > max) {
    throw new Error(`${fieldLabel} must be at most ${max} characters.`);
  }
  return text;
}

function validateListingForm(formData) {
  const title = cleanString(formData.get('title'), 'Title', { min: 3, max: 120 });
  const description = cleanString(formData.get('description'), 'Description', {
    min: 10,
    max: 2000,
  });
  const price = Number(formData.get('price'));
  if (!Number.isFinite(price) || price <= 0) {
    throw new Error('Please enter a valid price greater than zero.');
  }
  const category = cleanString(formData.get('category'), 'Category');
  if (!LISTING_CATEGORIES.includes(category)) {
    throw new Error('Please choose a valid category.');
  }
  const condition = cleanString(formData.get('condition'), 'Condition');
  if (!LISTING_CONDITIONS.includes(condition)) {
    throw new Error('Please choose a valid condition.');
  }
  const location = String(formData.get('location') ?? '').trim().slice(0, 120);
  const imageUrl = String(formData.get('imageUrl') ?? '').trim().slice(0, 1000);
  if (imageUrl) {
    let parsed;
    try {
      parsed = new URL(imageUrl);
    } catch {
      throw new Error('Please enter a valid image URL.');
    }
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      throw new Error('Image URL must start with http:// or https://.');
    }
  }

  return { title, description, price, category, condition, location, imageUrl };
}

// Listings are stored by the Express backend (`/api/products`,
// `products` collection) — never written to MongoDB from here.
// Server-side only. `API_URL` wins when set (deployed backends);
// `NEXT_PUBLIC_API_URL` is the existing local-dev setting.
const API_BASE_URL = (
  process.env.API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  'http://localhost:5000'
).replace(/\/+$/, '');

// Exchange the Better Auth session cookie for a short-lived JWT the
// Express API can verify against /api/auth/jwks (see `verifyToken`
// on the server). The token carries the user id as `sub`; the server
// re-reads the user (role + seller approval) from the database.
async function getAccessToken() {
  const requestHeaders = await headers();
  const result = await auth.api.getToken({ headers: requestHeaders });
  if (!result?.token) {
    throw new Error('Your session has expired. Please sign in again.');
  }
  return result.token;
}

async function productsApiRequest(path, { method, body } = {}) {
  const token = await getAccessToken();
  let response;
  try {
    response = await fetch(`${API_BASE_URL}/api/products${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: body ? JSON.stringify(body) : undefined,
      cache: 'no-store',
    });
  } catch {
    throw new Error(
      'Could not reach the listings service. Please try again later.',
    );
  }

  if (!response.ok) {
    let message = '';
    try {
      message = (await response.json())?.message || '';
    } catch {
      // Non-JSON error body; fall through to the generic message.
    }
    throw new Error(
      message || 'The listings service could not save this listing. Please try again.',
    );
  }
  return response;
}

function revalidateSellerPaths() {
  revalidatePath('/dashboard/seller');
  revalidatePath('/dashboard/seller/listings');
  revalidatePath('/dashboard/admin/listings');
  revalidatePath('/dashboard/admin');
  // Browse Listings (public) must show the new/changed listing too.
  revalidatePath('/listings');
}

function revalidateAdminUserPaths() {
  revalidatePath('/dashboard/admin/users');
  revalidatePath('/dashboard/admin/sellers');
  revalidatePath('/dashboard/admin');
  revalidatePath('/dashboard/user');
  revalidatePath('/dashboard/user/profile');
  revalidatePath('/dashboard/seller');
  revalidatePath('/dashboard/seller/profile');
}

// ---- Buyer: seller application ----

export async function applyForSellerAction() {
  const user = await requireUserWithRoles(['buyer']);
  const status = normalizeSellerApplicationStatus(user.sellerApplicationStatus);

  if (status === 'pending') {
    return;
  }
  if (status === 'approved') {
    throw new Error('Your seller account is already approved.');
  }

  await updateUserFields(user.id, {
    sellerApplicationStatus: 'pending',
    sellerStatus: 'pending',
    sellerAppliedAt: new Date(),
  });

  revalidatePath('/dashboard/user');
  revalidatePath('/dashboard/user/profile');
  revalidatePath('/dashboard/admin/sellers');
  revalidatePath('/dashboard/admin');
}

// ---- Seller: listings CRUD ----

export async function createListingAction(formData) {
  const user = await requireUserWithRoles(['seller']);
  if (normalizeSellerApplicationStatus(user.sellerApplicationStatus) !== 'approved') {
    // Sellers promoted directly by an admin may have no status recorded;
    // only block an explicit non-approved application state.
    if (user.sellerApplicationStatus) {
      throw new Error('Your seller application must be approved before you can create listings.');
    }
  }

  const fields = validateListingForm(formData);

  // The Express backend stamps sellerId/sellerEmail/status/timestamps
  // from the authenticated seller; only the validated listing fields
  // are sent. It re-checks role + approval server-side.
  await productsApiRequest('', { method: 'POST', body: fields });

  revalidateSellerPaths();
}

export async function updateListingAction(formData) {
  await requireUserWithRoles(['seller']);
  const id = cleanString(formData.get('id'), 'Listing', { max: 64 });
  const fields = validateListingForm(formData);

  // Seller-scoped on the backend: another seller's listing returns
  // "Product not found" there, surfaced to the form as the error.
  await productsApiRequest(`/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: fields,
  });

  revalidateSellerPaths();
}

export async function deleteListingAction(formData) {
  const session = await getServerSession();
  if (!session?.user) {
    throw new Error('You must be signed in to do that.');
  }
  const role = normalizeRole(session.user.role);
  if (role !== 'admin' && role !== 'seller') {
    throw new Error('You do not have permission to do that.');
  }
  const id = cleanString(formData.get('id'), 'Listing', { max: 64 });

  // The backend enforces ownership again (seller: own listings only;
  // admin: any listing) and reports misses as "Product not found".
  await productsApiRequest(`/${encodeURIComponent(id)}`, { method: 'DELETE' });

  revalidateSellerPaths();
}

// ---- Admin: users, roles, seller applications ----

export async function adminSetRoleAction(formData) {
  const adminUser = await requireUserWithRoles(['admin']);
  const userId = cleanString(formData.get('userId'), 'User', { max: 64 });
  const role = cleanString(formData.get('role'), 'Role', { max: 32 });

  if (!USER_ROLES.includes(role)) {
    throw new Error('Invalid role.');
  }
  if (String(userId) === String(adminUser.id)) {
    throw new Error('You cannot change your own role.');
  }

  await setUserRole({ userId, role });

  // Keep the application status coherent with the assigned role.
  if (role === 'seller') {
    await updateUserFields(userId, {
      sellerApplicationStatus: 'approved',
      sellerStatus: 'approved',
    });
  } else if (role === 'buyer') {
    await updateUserFields(userId, {
      sellerApplicationStatus: 'none',
      sellerStatus: 'none',
    });
  }

  revalidateAdminUserPaths();
}

export async function adminReviewSellerApplicationAction(formData) {
  await requireUserWithRoles(['admin']);
  const userId = cleanString(formData.get('userId'), 'User', { max: 64 });
  const decision = cleanString(formData.get('decision'), 'Decision', { max: 16 });

  if (!['approve', 'reject'].includes(decision)) {
    throw new Error('Invalid decision.');
  }

  const targetDoc = await mongoDb
    .collection('user')
    .findOne(userIdQuery(userId));
  if (!targetDoc) {
    throw new Error('User not found.');
  }
  if (
    normalizeSellerApplicationStatus(targetDoc.sellerApplicationStatus) !==
    'pending'
  ) {
    throw new Error('This user has no pending seller application.');
  }

  if (decision === 'approve') {
    await setUserRole({ userId, role: 'seller' });
    await updateUserFields(userId, {
      sellerApplicationStatus: 'approved',
      sellerStatus: 'approved',
      sellerReviewedAt: new Date(),
    });
  } else {
    await updateUserFields(userId, {
      sellerApplicationStatus: 'rejected',
      sellerStatus: 'rejected',
      sellerReviewedAt: new Date(),
    });
  }

  revalidateAdminUserPaths();
}
