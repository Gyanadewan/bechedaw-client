import { redirect } from 'next/navigation';
import Link from 'next/link';
import { FiAlertCircle, FiEye } from 'react-icons/fi';
import EmptyState from '@/components/dashboard/EmptyState';
import Panel from '@/components/dashboard/Panel';
import { getServerSession } from '@/lib/auth';
import { formatDate, formatMoney, getMyOrders } from '@/lib/dashboard-data';

export const metadata = {
  title: 'My Orders | BecheDaw',
  description: 'Your BecheDaw order history and payment status.',
};

export default async function BuyerOrdersPage() {
  const session = await getServerSession();

  if (!session?.user) {
    redirect('/sign-in');
  }

  let orders = [];
  let loadError = '';

  try {
    orders = await getMyOrders();
  } catch (error) {
    console.error('Failed to load buyer orders:', error);

    loadError =
      'We could not load your orders right now. Please refresh the page or try again shortly.';
  }

  return (
    <div className="space-y-6">
      <Panel
        title="My Orders"
        description="Your order history, including payment and delivery status."
      >
        {loadError ? (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm leading-relaxed text-rose-700"
          >
            <FiAlertCircle
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0"
            />
            <p>{loadError}</p>
          </div>
        ) : orders.length === 0 ? (
          <EmptyState
            title="No orders yet"
            description="You have not placed any orders yet. When you buy an item on BecheDaw, it will appear here with its payment status."
            actionLabel="Browse listings"
            actionHref="/listings"
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-left text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-xs tracking-wide text-gray-500 uppercase">
                  <th scope="col" className="py-3 pr-4 font-semibold">Item</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Price</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Quantity</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Total</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Payment</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Status</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Date</th>
                  <th scope="col" className="py-3 font-semibold">Actions</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-gray-50 last:border-0"
                  >
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-3">
                        {order.imageUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={order.imageUrl}
                            alt=""
                            className="h-10 w-10 shrink-0 rounded-lg object-cover ring-1 ring-gray-100"
                          />
                        ) : (
                          <span
                            aria-hidden="true"
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-sm font-bold text-[#16A34A]"
                          >
                            {(order.title || 'B').charAt(0).toUpperCase()}
                          </span>
                        )}

                        <span className="font-medium text-gray-900">
                          {order.title || 'BecheDaw order'}
                        </span>
                      </div>
                    </td>

                    <td className="py-3 pr-4 text-gray-600">
                      {formatMoney(order.price)}
                    </td>

                    <td className="py-3 pr-4 text-gray-600">
                      {order.quantity}
                    </td>

                    <td className="py-3 pr-4 text-gray-600">
                      {formatMoney(order.totalAmount)}
                    </td>

                    <td className="py-3 pr-4">
                      <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-[#15803D] capitalize">
                        {order.paymentStatus || '—'}
                      </span>
                    </td>

                    <td className="py-3 pr-4 text-gray-600 capitalize">
                      {order.status || '—'}
                    </td>

                    <td className="py-3 pr-4 text-gray-600">
                      {formatDate(order.createdAt)}
                    </td>

                    <td className="py-3">
                      <Link
                        href={`/dashboard/user/orders/${order.id}`}
                        aria-label={`View details for order ${order.title || order.id}`}
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-medium text-[#15803D] transition-colors duration-200 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
                      >
                        <FiEye aria-hidden="true" className="h-4 w-4" />
                        View Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </div>
  );
}