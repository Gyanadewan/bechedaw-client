import { redirect } from 'next/navigation';
import {
  FiCheckCircle,
  FiMail,
  FiShoppingBag,
  FiStar,
  FiUser,
} from 'react-icons/fi';
import EmptyState from '@/components/dashboard/EmptyState';
import Panel from '@/components/dashboard/Panel';
import SellerApplicationCard from '@/components/dashboard/SellerApplicationCard';
import StatCard from '@/components/dashboard/StatCard';
import { getServerSession } from '@/lib/auth';
import {
  formatDate,
  formatMoney,
  getOrdersByBuyer,
  getReviewsByAuthor,
} from '@/lib/dashboard-data';

export const metadata = {
  title: 'Buyer Dashboard | BecheDaw',
  description: 'Your BecheDaw buyer account overview, orders and reviews.',
};

export default async function BuyerOverviewPage() {
  const session = await getServerSession();
  if (!session?.user) {
    redirect('/sign-in');
  }
  const user = session.user;

  const [orders, reviews] = await Promise.all([
    getOrdersByBuyer(user.id),
    getReviewsByAuthor(user.id),
  ]);
  const completedOrders = orders.filter((order) =>
    ['completed', 'delivered'].includes(order.status?.toLowerCase()),
  ).length;
  const recentOrders = orders.slice(0, 5);
  const memberSince = formatDate(user.createdAt);

  const accountRows = [
    { label: 'Name', value: user.name || '—', Icon: FiUser },
    { label: 'Email', value: user.email, Icon: FiMail },
    { label: 'Role', value: 'Buyer', Icon: FiCheckCircle },
    { label: 'Member since', value: memberSince, Icon: FiShoppingBag },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total orders"
          value={orders.length}
          description="All orders placed with your account."
          icon={<FiShoppingBag className="h-5 w-5" />}
        />
        <StatCard
          label="Completed orders"
          value={completedOrders}
          description="Orders marked completed or delivered."
          icon={<FiCheckCircle className="h-5 w-5" />}
        />
        <StatCard
          label="My reviews"
          value={reviews.length}
          description="Reviews you have written."
          icon={<FiStar className="h-5 w-5" />}
        />
        <StatCard
          label="Account role"
          value="Buyer"
          description="Seller access requires admin approval."
          icon={<FiUser className="h-5 w-5" />}
        />
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-2">
        <Panel title="Account information" description="The details on your BecheDaw account.">
          <dl className="divide-y divide-gray-100">
            {accountRows.map(({ label, value, Icon }) => (
              <div key={label} className="flex items-center gap-3 py-3">
                <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-[#16A34A]" />
                <dt className="w-32 shrink-0 text-sm font-semibold text-gray-900">
                  {label}
                </dt>
                <dd className="min-w-0 truncate text-sm text-gray-600">{value}</dd>
              </div>
            ))}
          </dl>
        </Panel>

        <SellerApplicationCard status={user.sellerApplicationStatus} />
      </div>

      <Panel
        title="Recent orders"
        description="Your most recent purchases and their payment status."
      >
        {recentOrders.length === 0 ? (
          <EmptyState
            title="No orders yet"
            description="You have not placed any orders yet. Orders you buy on BecheDaw will appear here with their payment and delivery status."
            actionLabel="Browse listings"
            actionHref="/listings"
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-xs tracking-wide text-gray-500 uppercase">
                  <th scope="col" className="py-3 pr-4 font-semibold">Item</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Total</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Payment</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Status</th>
                  <th scope="col" className="py-3 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-50 last:border-0">
                    <td className="py-3 pr-4 font-medium text-gray-900">
                      {order.title || 'BecheDaw order'}
                    </td>
                    <td className="py-3 pr-4 text-gray-600">{formatMoney(order.total)}</td>
                    <td className="py-3 pr-4 text-gray-600 capitalize">
                      {order.paymentStatus || '—'}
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
