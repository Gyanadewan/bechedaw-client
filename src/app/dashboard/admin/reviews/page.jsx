import { FiStar } from 'react-icons/fi';
import EmptyState from '@/components/dashboard/EmptyState';
import Panel from '@/components/dashboard/Panel';
import { formatDate, getAllReviews } from '@/lib/dashboard-data';

export const metadata = {
  title: 'Manage Reviews | BecheDaw',
  description: 'All reviews on the BecheDaw platform.',
};

export default async function AdminReviewsPage() {
  const reviews = await getAllReviews();

  return (
    <div className="space-y-6">
      <Panel
        title="Manage Reviews"
        description="Every review written on BecheDaw."
      >
        {reviews.length === 0 ? (
          <EmptyState
            title="No reviews yet"
            description="No reviews have been written on BecheDaw yet. Reviews from buyers will appear here."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-xs tracking-wide text-gray-500 uppercase">
                  <th scope="col" className="py-3 pr-4 font-semibold">Item</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Author</th>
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
                    <td className="py-3 pr-4 text-gray-600">
                      {review.authorEmail || review.authorName || '—'}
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
