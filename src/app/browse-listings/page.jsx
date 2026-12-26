// The homepage's Popular Categories cards navigate to
// `/browse-listings?category=<CATEGORY_ID>`. Browse Listings itself lives
// at `/listings` (linked from the navbar/Hero and used by the category
// chips), so this route renders that same page — including its backend
// `category`/`q` filtering — without duplicating it.
import BrowseListingsPage from "@/app/listings/page";

export const metadata = {
  title: "Browse Listings | BecheDaw",
  description: "Browse pre-owned products for sale on BecheDaw.",
};

export default BrowseListingsPage;
