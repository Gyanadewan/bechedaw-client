import { redirect } from 'next/navigation';
import { FiMail, FiShield, FiUser } from 'react-icons/fi';
import { getServerSession, normalizeRole } from '@/lib/auth';

export const metadata = {
  title: 'Profile | BecheDaw',
  description: 'Your BecheDaw account profile.',
};

function getInitials(user) {
  const source = user?.name?.trim() || user?.email?.trim() || '';
  const parts = source.split(/[\s@]+/).filter(Boolean);
  const initials = parts
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');
  return initials || '?';
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export default async function ProfilePage() {
  const session = await getServerSession();
  if (!session?.user) {
    redirect('/sign-in');
  }

  const user = session.user;
  const role = normalizeRole(user.role);
  const memberSince = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null;

  const detailRows = [
    { label: 'Name', value: user.name || '—', Icon: FiUser },
    { label: 'Email', value: user.email, Icon: FiMail },
    { label: 'Role', value: capitalize(role), Icon: FiShield },
  ];

  return (
    <section
      aria-labelledby="profile-heading"
      className="relative overflow-hidden bg-white font-sans"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-6rem] h-96 w-96 rounded-full bg-emerald-100/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-8rem] left-[-6rem] h-80 w-80 rounded-full bg-emerald-50 blur-3xl"
      />

      <div className="relative mx-auto flex w-full max-w-7xl justify-center px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <article className="w-full max-w-xl rounded-[1.75rem] border border-gray-100 bg-white p-6 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.25)] sm:p-8">
          <div className="text-center">
            {user.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.image}
                alt={`Profile photo of ${user.name || user.email}`}
                className="mx-auto h-20 w-20 rounded-full object-cover shadow-sm ring-4 ring-emerald-50"
              />
            ) : (
              <span
                aria-hidden="true"
                className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#16A34A] text-2xl font-bold text-white shadow-sm shadow-emerald-600/25"
              >
                {getInitials(user)}
              </span>
            )}
            <h1
              id="profile-heading"
              className="mt-5 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl"
            >
              {user.name || 'Your profile'}
            </h1>
            <p className="mt-2 text-[15px] text-gray-600">{user.email}</p>
            <span className="mt-3 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-[#15803D]">
              {capitalize(role)}
            </span>
          </div>

          <dl className="mt-8 divide-y divide-gray-100 rounded-2xl border border-gray-100">
            {detailRows.map(({ label, value, Icon }) => (
              <div key={label} className="flex items-center gap-3 px-4 py-3.5">
                <Icon
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-[#16A34A]"
                />
                <dt className="w-24 shrink-0 text-sm font-semibold text-gray-900">
                  {label}
                </dt>
                <dd className="min-w-0 truncate text-sm text-gray-600">
                  {value}
                </dd>
              </div>
            ))}
            {memberSince && (
              <div className="flex items-center gap-3 px-4 py-3.5">
                <FiUser aria-hidden="true" className="h-5 w-5 shrink-0 text-[#16A34A]" />
                <dt className="w-24 shrink-0 text-sm font-semibold text-gray-900">
                  Joined
                </dt>
                <dd className="min-w-0 truncate text-sm text-gray-600">
                  {memberSince}
                </dd>
              </div>
            )}
          </dl>
        </article>
      </div>
    </section>
  );
}
