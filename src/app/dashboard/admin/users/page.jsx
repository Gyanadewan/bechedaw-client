import { redirect } from 'next/navigation';
import EmptyState from '@/components/dashboard/EmptyState';
import Panel from '@/components/dashboard/Panel';
import { getServerSession, USER_ROLES } from '@/lib/auth';
import { formatDate, getAllUsers } from '@/lib/dashboard-data';
import { adminSetRoleAction } from '@/app/dashboard/actions';

export const metadata = {
  title: 'Manage Users | BecheDaw',
  description: 'Manage BecheDaw user accounts and roles.',
};

const ROLE_BADGE = {
  buyer: 'bg-gray-100 text-gray-700',
  seller: 'bg-emerald-50 text-[#15803D]',
  admin: 'bg-[#16A34A] text-white',
};

const STATUS_BADGE = {
  none: 'bg-gray-100 text-gray-600',
  pending: 'bg-amber-50 text-amber-700',
  approved: 'bg-emerald-50 text-[#15803D]',
  rejected: 'bg-rose-50 text-rose-700',
};

export default async function AdminUsersPage() {
  const session = await getServerSession();
  if (!session?.user) {
    redirect('/sign-in');
  }
  const currentUserId = String(session.user.id);
  const users = await getAllUsers();

  return (
    <div className="space-y-6">
      <Panel
        title="Manage Users"
        description="View every BecheDaw account and assign the buyer, seller or admin role. Role changes happen on the server and take effect immediately — you cannot change your own role."
      >
        {users.length === 0 ? (
          <EmptyState
            title="No users yet"
            description="There are no user accounts on BecheDaw yet."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-xs tracking-wide text-gray-500 uppercase">
                  <th scope="col" className="py-3 pr-4 font-semibold">User</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Role</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Seller application</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Joined</th>
                  <th scope="col" className="py-3 font-semibold">Assign role</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => {
                  const isCurrentUser = user.id === currentUserId;

                  return (
                    <tr key={user.id} className="border-b border-gray-50 last:border-0">
                      <td className="py-3 pr-4">
                        <p className="font-medium text-gray-900">
                          {user.name || '—'}
                          {isCurrentUser && (
                            <span className="ml-2 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-[#15803D]">
                              You
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </td>
                      <td className="py-3 pr-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${ROLE_BADGE[user.role]}`}
                        >
                          {user.role}
                        </span>
                      </td>
                      <td className="py-3 pr-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${STATUS_BADGE[user.sellerApplicationStatus]}`}
                        >
                          {user.sellerApplicationStatus}
                        </span>
                      </td>
                      <td className="py-3 pr-4 text-gray-600">
                        {formatDate(user.createdAt)}
                      </td>
                      <td className="py-3">
                        {isCurrentUser ? (
                          <span className="text-xs text-gray-400">
                            You cannot change your own role
                          </span>
                        ) : (
                          <form action={adminSetRoleAction} className="flex items-center gap-2">
                            <input type="hidden" name="userId" value={user.id} />
                            <label className="sr-only" htmlFor={`role-${user.id}`}>
                              Role for {user.email}
                            </label>
                            <select
                              id={`role-${user.id}`}
                              name="role"
                              defaultValue={user.role}
                              className="rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-sm text-gray-800 shadow-sm outline-none focus:border-[#16A34A]/50 focus:ring-4 focus:ring-[#16A34A]/10"
                            >
                              {USER_ROLES.map((role) => (
                                <option key={role} value={role}>
                                  {role.charAt(0).toUpperCase() + role.slice(1)}
                                </option>
                              ))}
                            </select>
                            <button
                              type="submit"
                              className="rounded-full bg-[#16A34A] px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap text-white shadow-sm transition-colors hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
                            >
                              Update
                            </button>
                          </form>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </div>
  );
}
