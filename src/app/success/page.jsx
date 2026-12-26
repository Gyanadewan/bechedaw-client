import { redirect } from 'next/navigation';

// Legacy Stripe example route. The Express backend's Stripe
// `success_url` points at `/payments/success`, which is the page that
// confirms the payment and saves the order — this route only forwards
// here (preserving `session_id`) so old links/bookmarks still land on
// the real confirmation flow instead of a second, divergent one.
export default async function Success({ searchParams }) {
  const { session_id } = await searchParams;

  redirect(
    session_id
      ? `/payments/success?session_id=${encodeURIComponent(session_id)}`
      : '/payments/success'
  );
}
