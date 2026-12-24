import { redirect } from 'next/navigation';
import { FiMail, FiShield, FiUser } from 'react-icons/fi';
import Panel from '@/components/dashboard/Panel';
import ProfileForm from '@/components/dashboard/ProfileForm';
import SellerApplicationCard from '@/components/dashboard/SellerApplicationCard';
import { getServerSession } from '@/lib/auth';
import { formatDate } from '@/lib/dashboard-data';

export const metadata = {
  title: 'Profile | BecheDaw',
  description: 'Manage your BecheDaw buyer profile.',
};

export default async function BuyerProfilePage() {
  const session = await getServerSession();
  if (!session?.user) {
    redirect('/sign-in');
  }
  const user = session.user;

  const accountRows = [
    { label: 'Name', value: user.name || '—', Icon: FiUser },
    { label: 'Email', value: user.email, Icon: FiMail },
    { label: 'Role', value: 'Buyer', Icon: FiShield },
    { label: 'Member since', value: formatDate(user.createdAt), Icon: FiUser },
  ];

  return (
    <div className="space-y-6">
      <Panel
        title="Profile management"
        description="Update the name and profile photo shown on your BecheDaw account."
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
        <Panel title="Account information">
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
    </div>
  );
}
