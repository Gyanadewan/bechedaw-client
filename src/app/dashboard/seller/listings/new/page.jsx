import ListingForm from '@/components/dashboard/ListingForm';
import Panel from '@/components/dashboard/Panel';
import { createListingAction } from '@/app/dashboard/actions';

export const metadata = {
  title: 'Add New Listing | BecheDaw',
  description: 'Create a new listing on BecheDaw.',
};

export default function NewListingPage() {
  return (
    <Panel
      title="Add New Listing"
      description="Approved sellers can publish listings instantly. Double-check the price, condition and description before saving."
    >
      <ListingForm action={createListingAction} submitLabel="Create Listing" />
    </Panel>
  );
}
