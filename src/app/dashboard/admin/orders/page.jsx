import EmptyState from '@/components/dashboard/EmptyState';
import Panel from '@/components/dashboard/Panel';
import { formatDate, formatMoney, getAllOrders } from '@/lib/dashboard-data';

export const metadata = {
  title: 'Manage Orders | BecheDaw',
  description: 'All orders on the BecheDaw platform.',
};

export default async function AdminOrdersPage() {
  const orders = await getAllOrders();

  return (
    <div className="space-y-6">
      <Panel
        title="Manage Orders"
        description="Every order placed on BecheDaw, with buyer, seller and payment details."
      >
        {orders.length === 0 ? (
          <EmptyState
            title="No orders yet"
            description="No orders have been placed on BecheDaw yet. Orders will appear here when buyers check out."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-xs tracking-wide text-gray-500 uppercase">
                  <th scope="col" className="py-3 pr-4 font-semibold">Item</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Buyer</th>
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
                    <td className="py-3 pr-4 text-gray-600">{order.buyerEmail || '—'}</td>
                    <td className="py-3 pr-4 text-gray-600">{order.sellerEmail || '—'}</td>
                    <td className="py-3 pr-4 text-gray-600">{formatMoney(order.total)}</td>
                    <td className="py-3 pr-4">
                      <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-[#15803D] capitalize">
                        {order.paymentStatus || '—'}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-gray-600 capitalize">{order.status || '—'}</td>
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
