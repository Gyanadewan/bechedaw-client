'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FiLoader, FiTrash2 } from 'react-icons/fi';
import { deleteListingAction } from '@/app/dashboard/actions';

export default function DeleteListingButton({ listingId, listingTitle }) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const confirmed = window.confirm(
      `Delete "${listingTitle}"? This cannot be undone.`,
    );
    if (!confirmed) {
      return;
    }

    setError('');
    setIsDeleting(true);
    try {
      const formData = new FormData();
      formData.set('id', listingId);
      await deleteListingAction(formData);
      router.refresh();
    } catch (deleteError) {
      setError(
        deleteError instanceof Error && deleteError.message
          ? deleteError.message
          : 'Could not delete this listing.',
      );
      setIsDeleting(false);
    }
  };

  return (
    <span className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={handleSubmit}
        disabled={isDeleting}
        aria-label={`Delete listing ${listingTitle}`}
        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-rose-600 transition-colors duration-200 hover:bg-rose-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/40 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isDeleting ? (
          <FiLoader aria-hidden="true" className="h-4 w-4 animate-spin" />
        ) : (
          <FiTrash2 aria-hidden="true" className="h-4 w-4" />
        )}
        {isDeleting ? 'Deleting…' : 'Delete'}
      </button>
      {error && (
        <span role="alert" className="text-xs text-rose-600">
          {error}
        </span>
      )}
    </span>
  );
}
