import { redirect } from 'next/navigation';
import { FiStar } from 'react-icons/fi';
import EmptyState from '@/components/dashboard/EmptyState';
import Panel from '@/components/dashboard/Panel';
import { getServerSession } from '@/lib/auth';
import { formatDate, getReviewsByAuthor } from '@/lib/dashboard-data';

export const metadata = {
  title: 'My Reviews | BecheDaw',
  description: 'Reviews you have written on BecheDaw.',
};

export default async function BuyerReviewsPage() {
  const session = await getServerSession();
  if (!session?.user) {
    redirect('/sign-in');
  }
  const reviews = await getReviewsByAuthor(session.user.id);

  return (
    <div className="space-y-6">
      <Panel
        title="My Reviews"
        description="Reviews you have written for items you bought on BecheDaw."
      >
        {reviews.length === 0 ? (
          <EmptyState
            title="No reviews yet"
            description="You have not written any reviews yet. Reviews you leave for purchased items will appear here."
            actionLabel="Browse listings"
            actionHref="/listings"
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-xs tracking-wide text-gray-500 uppercase">
                  <th scope="col" className="py-3 pr-4 font-semibold">Item</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Rating</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Review</th>
                  <th scope="col" className="py-3 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody>
                {reviews.map((review) => (
                  <tr key={review.id} className="border-b border-gray-50 last:border-0">
                    <td className="py-3 pr-4 font-medium text-gray-900">
                      {review.title || 'BecheDaw item'}
                    </td>
                    <td className="py-3 pr-4">
                      <span className="inline-flex items-center gap-1 font-semibold text-gray-800">
                        <FiStar aria-hidden="true" className="h-4 w-4 text-[#16A34A]" />
                        {review.rating}/5
                      </span>
                    </td>
                    <td className="max-w-xs py-3 pr-4 text-gray-600">{review.comment || '—'}</td>
                    <td className="py-3 text-gray-600">{formatDate(review.createdAt)}</td>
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
