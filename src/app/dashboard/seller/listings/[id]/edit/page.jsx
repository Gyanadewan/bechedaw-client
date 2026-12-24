import { redirect } from 'next/navigation';
import ListingForm from '@/components/dashboard/ListingForm';
import Panel from '@/components/dashboard/Panel';
import { getServerSession } from '@/lib/auth';
import { getListingById } from '@/lib/dashboard-data';
import { updateListingAction } from '@/app/dashboard/actions';

export const metadata = {
  title: 'Edit Listing | BecheDaw',
  description: 'Edit your BecheDaw listing.',
};

export default async function EditListingPage(props) {
  const { id } = await props.params;
  const session = await getServerSession();
  if (!session?.user) {
    redirect('/sign-in');
  }
  const listing = await getListingById(id);

  // Ownership is verified on the server; other sellers' listings are
  // never exposed here.
  if (!listing || listing.sellerId !== String(session.user.id)) {
    redirect('/dashboard/seller/listings');
  }

  return (
    <Panel
      title="Edit Listing"
      description="Update the details buyers see for this item."
    >
      <ListingForm
        initialValues={listing}
        action={updateListingAction}
        submitLabel="Save Changes"
      />
    </Panel>
  );
}
