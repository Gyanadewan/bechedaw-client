import { FiLoader } from 'react-icons/fi';
import Panel from '@/components/dashboard/Panel';

export default function BuyerOrdersLoading() {
  return (
    <Panel
      title="My Orders"
      description="Your order history, including payment and delivery status."
    >
      <p role="status" className="flex items-center gap-2 text-sm text-gray-500">
        <FiLoader aria-hidden="true" className="h-4 w-4 animate-spin text-[#16A34A]" />
        Loading your orders…
      </p>
      <div aria-hidden="true" className="mt-5 space-y-3">
        {[0, 1, 2].map((index) => (
          <div key={index} className="h-12 animate-pulse rounded-xl bg-gray-100" />
        ))}
      </div>
    </Panel>
  );
}
