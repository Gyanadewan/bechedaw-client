import { redirect } from 'next/navigation';
import EmptyState from '@/components/dashboard/EmptyState';
import Panel from '@/components/dashboard/Panel';
import { getServerSession } from '@/lib/auth';
import { formatDate, formatMoney, getOrdersByBuyer } from '@/lib/dashboard-data';

export const metadata = {
  title: 'My Orders | BecheDaw',
  description: 'Your BecheDaw order history and payment status.',
};

export default async function BuyerOrdersPage() {
  const session = await getServerSession();
  if (!session?.user) {
    redirect('/sign-in');
  }
  const orders = await getOrdersByBuyer(session.user.id);

  return (
    <div className="space-y-6">
      <Panel
        title="My Orders"
        description="Your order history, including payment and delivery status."
      >
        {orders.length === 0 ? (
          <EmptyState
            title="No orders yet"
            description="You have not placed any orders yet. When you buy an item on BecheDaw, it will appear here with its payment status."
            actionLabel="Browse listings"
            actionHref="/listings"
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-xs tracking-wide text-gray-500 uppercase">
                  <th scope="col" className="py-3 pr-4 font-semibold">Item</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Seller</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Total</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Payment</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Status</th>
                  <th scope="col" className="py-3 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-50 last:border-0">
                    <td className="py-3 pr-4 font-medium text-gray-900">
                      {order.title || 'BecheDaw order'}
                    </td>
                    <td className="py-3 pr-4 text-gray-600">{order.sellerEmail || '—'}</td>
                    <td className="py-3 pr-4 text-gray-600">{formatMoney(order.total)}</td>
                    <td className="py-3 pr-4">
                      <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-[#15803D] capitalize">
                        {order.paymentStatus || '—'}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-gray-600 capitalize">
                      {order.status || '—'}
                    </td>
                    <td className="py-3 text-gray-600">{formatDate(order.createdAt)}</td>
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
