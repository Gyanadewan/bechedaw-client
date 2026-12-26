import { redirect } from 'next/navigation';
import Link from 'next/link';
import { FiAlertCircle, FiArrowLeft } from 'react-icons/fi';
import EmptyState from '@/components/dashboard/EmptyState';
import Panel from '@/components/dashboard/Panel';
import { getServerSession } from '@/lib/auth';
import { formatDate, formatMoney, getMyOrderById } from '@/lib/dashboard-data';

export const metadata = {
  title: 'Order Details | BecheDaw',
  description: 'Details of one of your BecheDaw orders.',
};

export default async function BuyerOrderDetailsPage(props) {
  const { id } = await props.params;
  const session = await getServerSession();
  if (!session?.user) {
    redirect('/sign-in');
  }

  let order = null;
  let loadError = '';
  try {
    // The orders API returns only the signed-in buyer's own orders;
    // another buyer's order comes back as not found.
    order = await getMyOrderById(id);
  } catch {
    loadError =
      'We could not load this order right now. Please refresh the page or try again shortly.';
  }

  if (loadError) {
    return (
      <Panel title="Order Details" description="Details of your BecheDaw order.">
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm leading-relaxed text-rose-700"
        >
          <FiAlertCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
          <p>{loadError}</p>
        </div>
        <OrderBackLink />
      </Panel>
    );
  }

  if (!order) {
    return (
      <div className="space-y-6">
        <EmptyState
          title="Order not found"
          description="This order does not exist or is not part of your purchase history."
          actionLabel="Back to My Orders"
          actionHref="/dashboard/user/orders"
        />
      </div>
    );
  }

  const detailRows = [
    { label: 'Price', value: formatMoney(order.price) },
    { label: 'Quantity', value: String(order.quantity) },
    { label: 'Total amount', value: formatMoney(order.totalAmount) },
    { label: 'Payment status', value: order.paymentStatus || '—' },
    { label: 'Order status', value: order.status || '—' },
    { label: 'Order date', value: formatDate(order.createdAt) },
    { label: 'Seller', value: order.sellerEmail || '—' },
  ];
  const listingId = order.listingId || order.productId;

  return (
    <div className="space-y-6">
      <Panel title="Order Details" description="Details of your BecheDaw order.">
        <div className="flex flex-col gap-5 sm:flex-row">
          {order.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={order.imageUrl}
              alt={order.title || 'Ordered item'}
              className="h-44 w-full shrink-0 rounded-xl object-cover ring-1 ring-gray-100 sm:w-48"
            />
          ) : (
            <span
              aria-hidden="true"
              className="flex h-44 w-full shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-3xl font-bold text-[#16A34A] sm:w-48"
            >
              {(order.title || 'B').charAt(0).toUpperCase()}
            </span>
          )}
          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-bold text-gray-900">
              {order.title || 'BecheDaw order'}
            </h3>
            <dl className="mt-4 divide-y divide-gray-100">
              {detailRows.map(({ label, value }) => (
                <div key={label} className="flex items-center gap-3 py-2.5">
                  <dt className="w-36 shrink-0 text-sm font-semibold text-gray-900">
                    {label}
                  </dt>
                  <dd className="min-w-0 truncate text-sm text-gray-600 capitalize">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            {listingId && (
              <Link
                href={`/listings/${listingId}`}
                className="mt-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-[#15803D] transition-colors duration-200 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
              >
                View listing
              </Link>
            )}
          </div>
        </div>
        <OrderBackLink />
      </Panel>
    </div>
  );
}

function OrderBackLink() {
  return (
    <div className="mt-6">
      <Link
        href="/dashboard/user/orders"
        className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition-colors duration-200 hover:text-[#16A34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
      >
        <FiArrowLeft aria-hidden="true" className="h-4 w-4" />
        Back to My Orders
      </Link>
    </div>
  );
}
