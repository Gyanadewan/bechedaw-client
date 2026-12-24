import { FiCheck, FiX } from 'react-icons/fi';
import EmptyState from '@/components/dashboard/EmptyState';
import Panel from '@/components/dashboard/Panel';
import {
  formatDate,
  getAllUsers,
  getPendingSellerApplications,
  getSellers,
} from '@/lib/dashboard-data';
import { adminReviewSellerApplicationAction } from '@/app/dashboard/actions';

export const metadata = {
  title: 'Manage Sellers | BecheDaw',
  description: 'Review seller applications and manage sellers.',
};

export default async function AdminSellersPage() {
  const [pendingApplications, sellers, allUsers] = await Promise.all([
    getPendingSellerApplications(),
    getSellers(),
    getAllUsers(),
  ]);
  const rejectedApplications = allUsers.filter(
    (user) => user.sellerApplicationStatus === 'rejected',
  );

  return (
    <div className="space-y-6">
      <Panel
        title="Pending seller applications"
        description="Approve an application to grant seller access (the account becomes a seller and can create listings), or reject it and the account stays a buyer."
      >
        {pendingApplications.length === 0 ? (
          <EmptyState
            title="No pending applications"
            description="There are no seller applications waiting for review. New applications from buyers will appear here."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-xs tracking-wide text-gray-500 uppercase">
                  <th scope="col" className="py-3 pr-4 font-semibold">Applicant</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Current role</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Applied</th>
                  <th scope="col" className="py-3 font-semibold">Decision</th>
                </tr>
              </thead>
              <tbody>
                {pendingApplications.map((applicant) => (
                  <tr key={applicant.id} className="border-b border-gray-50 last:border-0">
                    <td className="py-3 pr-4">
                      <p className="font-medium text-gray-900">
                        {applicant.name || '—'}
                      </p>
                      <p className="text-xs text-gray-500">{applicant.email}</p>
                    </td>
                    <td className="py-3 pr-4 text-gray-600 capitalize">
                      {applicant.role}
                    </td>
                    <td className="py-3 pr-4 text-gray-600">
                      {formatDate(applicant.sellerAppliedAt)}
                    </td>
                    <td className="py-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <form action={adminReviewSellerApplicationAction}>
                          <input type="hidden" name="userId" value={applicant.id} />
                          <input type="hidden" name="decision" value="approve" />
                          <button
                            type="submit"
                            aria-label={`Approve seller application from ${applicant.email}`}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A] px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap text-white shadow-sm transition-colors hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
                          >
                            <FiCheck aria-hidden="true" className="h-4 w-4" />
                            Approve
                          </button>
                        </form>
                        <form action={adminReviewSellerApplicationAction}>
                          <input type="hidden" name="userId" value={applicant.id} />
                          <input type="hidden" name="decision" value="reject" />
                          <button
                            type="submit"
                            aria-label={`Reject seller application from ${applicant.email}`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap text-rose-600 transition-colors hover:bg-rose-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/40"
                          >
                            <FiX aria-hidden="true" className="h-4 w-4" />
                            Reject
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>

      <Panel
        title="Approved sellers"
        description="Accounts with seller access. Manage their roles from Manage Users."
      >
        {sellers.length === 0 ? (
          <EmptyState
            title="No sellers yet"
            description="No account has seller access yet. Approved applications will appear here."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-xs tracking-wide text-gray-500 uppercase">
                  <th scope="col" className="py-3 pr-4 font-semibold">Seller</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Application</th>
                  <th scope="col" className="py-3 font-semibold">Joined</th>
                </tr>
              </thead>
              <tbody>
                {sellers.map((seller) => (
                  <tr key={seller.id} className="border-b border-gray-50 last:border-0">
                    <td className="py-3 pr-4">
                      <p className="font-medium text-gray-900">{seller.name || '—'}</p>
                      <p className="text-xs text-gray-500">{seller.email}</p>
                    </td>
                    <td className="py-3 pr-4">
                      <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-[#15803D] capitalize">
                        {seller.sellerApplicationStatus}
                      </span>
                    </td>
                    <td className="py-3 text-gray-600">{formatDate(seller.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>

      {rejectedApplications.length > 0 && (
        <Panel
          title="Rejected applications"
          description="Applications that were not approved. These accounts remain buyers and may apply again."
        >
          <ul className="divide-y divide-gray-100">
            {rejectedApplications.map((applicant) => (
              <li key={applicant.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-gray-900">
                    {applicant.name || applicant.email}
                  </p>
                  <p className="truncate text-xs text-gray-500">{applicant.email}</p>
                </div>
                <span className="rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700">
                  Rejected
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      )}
    </div>
  );
}
