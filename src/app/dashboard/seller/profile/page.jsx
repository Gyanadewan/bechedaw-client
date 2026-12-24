import { redirect } from 'next/navigation';
import Link from 'next/link';
import { FiMail, FiPlusCircle, FiShield, FiTag, FiUser } from 'react-icons/fi';
import Panel from '@/components/dashboard/Panel';
import ProfileForm from '@/components/dashboard/ProfileForm';
import {
  getServerSession,
  normalizeSellerApplicationStatus,
} from '@/lib/auth';
import { formatDate } from '@/lib/dashboard-data';

export const metadata = {
  title: 'Seller Profile | BecheDaw',
  description: 'Manage your BecheDaw seller profile.',
};

export default async function SellerProfilePage() {
  const session = await getServerSession();
  if (!session?.user) {
    redirect('/sign-in');
  }
  const user = session.user;
  const applicationStatus = normalizeSellerApplicationStatus(
    user.sellerApplicationStatus,
  );

  const accountRows = [
    { label: 'Name', value: user.name || '—', Icon: FiUser },
    { label: 'Email', value: user.email, Icon: FiMail },
    { label: 'Role', value: 'Seller', Icon: FiShield },
    {
      label: 'Seller status',
      value:
        applicationStatus === 'approved' || !user.sellerApplicationStatus
          ? 'Approved'
          : applicationStatus,
      Icon: FiTag,
    },
    { label: 'Member since', value: formatDate(user.createdAt), Icon: FiUser },
  ];

  return (
    <div className="space-y-6">
      <Panel
        title="Seller Profile"
        description="Update the name and profile photo shown on your seller account."
      >
        <ProfileForm
          user={{
            name: user.name || '',
            email: user.email,
            image: user.image || null,
          }}
        />
      </Panel>

      <div className="grid items-start gap-6 xl:grid-cols-2">
        <Panel title="Account information" description="Your BecheDaw seller account details.">
          <dl className="divide-y divide-gray-100">
            {accountRows.map(({ label, value, Icon }) => (
              <div key={label} className="flex items-center gap-3 py-3">
                <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-[#16A34A]" />
                <dt className="w-36 shrink-0 text-sm font-semibold text-gray-900">
                  {label}
                </dt>
                <dd className="min-w-0 truncate text-sm text-gray-600 capitalize">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </Panel>

        <Panel
          title="Seller application status"
          description="Seller accounts require admin approval before creating listings."
        >
          <p className="flex items-center gap-2 text-sm text-gray-700">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 font-semibold text-[#15803D]">
              <FiTag aria-hidden="true" className="h-4 w-4" />
              Approved seller
            </span>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-gray-600">
            Your seller access is active. You can create, edit and delete
            listings, and manage orders from this dashboard.
          </p>
          <Link
            href="/dashboard/seller/listings/new"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-px hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40"
          >
            <FiPlusCircle aria-hidden="true" className="h-4 w-4" />
            Add New Listing
          </Link>
        </Panel>
      </div>
    </div>
  );
}
