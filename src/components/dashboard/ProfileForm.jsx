'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FiAlertCircle, FiCheckCircle, FiLoader, FiSave } from 'react-icons/fi';
import { updateUser } from '@/lib/auth-client';

const inputClassName =
  'w-full rounded-xl border border-gray-200 bg-white py-3 px-4 text-[15px] text-gray-900 shadow-sm outline-none transition placeholder:text-gray-400 focus:border-[#16A34A]/50 focus:ring-4 focus:ring-[#16A34A]/10 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500';

export default function ProfileForm({ user }) {
  const router = useRouter();
  const [name, setName] = useState(user.name || '');
  const [imageUrl, setImageUrl] = useState(user.image || '');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (name.trim().length < 2) {
      setError('Full name must be at least 2 characters long.');
      return;
    }

    const trimmedImage = imageUrl.trim();
    if (trimmedImage) {
      try {
        const parsed = new URL(trimmedImage);
        if (!['http:', 'https:'].includes(parsed.protocol)) {
          throw new Error('Invalid protocol');
        }
      } catch {
        setError('Please enter a valid image URL starting with http:// or https://.');
        return;
      }
    }

    setIsSubmitting(true);
    try {
      const payload = { name: name.trim() };
      if (trimmedImage) {
        payload.image = trimmedImage;
      }
      const { error: updateError } = await updateUser(payload);
      if (updateError) {
        setError('We could not update your profile. Please try again.');
        return;
      }
      setSuccess('Profile updated successfully.');
      router.refresh();
    } catch {
      setError('We could not update your profile. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      {error && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm leading-relaxed text-rose-700"
        >
          <FiAlertCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
          <p>{error}</p>
        </div>
      )}
      {success && !error && (
        <div
          role="status"
          aria-live="polite"
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm leading-relaxed text-[#15803D]"
        >
          <FiCheckCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
          <p>{success}</p>
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label
            htmlFor="profile-name"
            className="mb-1.5 block text-sm font-semibold text-gray-900"
          >
            Full name
          </label>
          <input
            id="profile-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={name}
            disabled={isSubmitting}
            onChange={(event) => setName(event.target.value)}
            className={inputClassName}
          />
        </div>

        <div>
          <label
            htmlFor="profile-email"
            className="mb-1.5 block text-sm font-semibold text-gray-900"
          >
            Email address
          </label>
          <input
            id="profile-email"
            type="email"
            value={user.email}
            disabled
            aria-describedby="profile-email-help"
            className={inputClassName}
          />
          <p id="profile-email-help" className="mt-1.5 text-xs text-gray-500">
            Your email is tied to your sign-in account and cannot be changed
            here.
          </p>
        </div>

        <div>
          <label
            htmlFor="profile-image"
            className="mb-1.5 block text-sm font-semibold text-gray-900"
          >
            Profile photo URL{' '}
            <span className="font-normal text-gray-400">(optional)</span>
          </label>
          <input
            id="profile-image"
            name="image"
            type="url"
            inputMode="url"
            placeholder="https://…"
            value={imageUrl}
            disabled={isSubmitting}
            onChange={(event) => setImageUrl(event.target.value)}
            aria-describedby="profile-image-help"
            className={inputClassName}
          />
          <p id="profile-image-help" className="mt-1.5 text-xs text-gray-500">
            {user.image
              ? 'Leave your current photo URL as-is to keep it, or paste a new one.'
              : 'BecheDaw does not host photo uploads yet — link a hosted image instead.'}
          </p>
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#16A34A] px-6 py-3 text-sm font-semibold whitespace-nowrap text-white shadow-md shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-px hover:bg-[#15803D] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <FiLoader aria-hidden="true" className="h-5 w-5 animate-spin" />
            Saving…
          </>
        ) : (
          <>
            <FiSave aria-hidden="true" className="h-5 w-5" />
            Save Profile
          </>
        )}
      </button>
    </form>
  );
}
