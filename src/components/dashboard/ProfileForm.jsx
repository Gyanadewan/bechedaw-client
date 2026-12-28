
"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  FiAlertCircle,
  FiCamera,
  FiCheckCircle,
  FiImage,
  FiLoader,
  FiSave,
  FiTrash2,
  FiUpload,
  FiUser,
} from "react-icons/fi";
import { updateUser } from "@/lib/auth-client";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const inputClassName =
  "w-full rounded-xl border border-gray-200 bg-white py-3 px-4 text-[15px] text-gray-900 shadow-sm outline-none transition placeholder:text-gray-400 focus:border-[#16A34A]/50 focus:ring-4 focus:ring-[#16A34A]/10 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500";

export default function ProfileForm({ user }) {
  const router = useRouter();
  const fileInputRef = useRef(null);

  const [name, setName] = useState(user.name || "");
  const [profileImage, setProfileImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(user.image || "");
  const [removeImage, setRemoveImage] = useState(false);

  // After a successful save, router.refresh() supplies the persisted
  // image as a new prop. Adopt it unless the user has since staged a
  // local selection/removal, so the preview always matches the saved
  // state in the database (render-phase prop sync, per React docs).
  const serverImage = user.image || "";
  const [lastServerImage, setLastServerImage] = useState(serverImage);
  if (serverImage !== lastServerImage) {
    setLastServerImage(serverImage);
    if (!profileImage && !removeImage) {
      setPreviewUrl(serverImage);
    }
  }

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Revoke a temporary preview object URL (never a persisted URL).
  const revokePreviewUrl = (url) => {
    if (url && url.startsWith("blob:")) {
      URL.revokeObjectURL(url);
    }
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setError("");
    setSuccess("");

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setError("Profile image must be 5 MB or smaller.");
      event.target.value = "";
      return;
    }

    revokePreviewUrl(previewUrl);

    const objectUrl = URL.createObjectURL(file);

    setProfileImage(file);
    setPreviewUrl(objectUrl);
    setRemoveImage(false);
  };

  const handleRemoveImage = () => {
    revokePreviewUrl(previewUrl);

    setProfileImage(null);
    setPreviewUrl("");
    setRemoveImage(true);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (name.trim().length < 2) {
      setError("Full name must be at least 2 characters long.");
      return;
    }

    setIsSubmitting(true);

    try {
      let uploadedImageUrl = user.image || "";

      // Upload the newly selected image to ImgBB.
      if (profileImage) {
        const formData = new FormData();
        formData.append("image", profileImage);

        const response = await fetch("/api/upload-image", {
          method: "POST",
          body: formData,
        });

        const result = await response.json();

        if (!response.ok || !result.imageUrl) {
          throw new Error(
            result.error || "Unable to upload profile image."
          );
        }

        uploadedImageUrl = result.imageUrl;
      }

      // Prepare the existing Better Auth profile update.
      const payload = {
        name: name.trim(),
      };

      if (removeImage) {
        payload.image = "";
      } else if (profileImage) {
        payload.image = uploadedImageUrl;
      }

      const { error: updateError } = await updateUser(payload);

      if (updateError) {
        throw new Error(
          updateError.message || "We could not update your profile."
        );
      }

      setSuccess("Profile updated successfully.");

      // Sync the preview with what was persisted in MongoDB (the
      // uploaded URL, or nothing after removal) instead of keeping
      // the temporary blob: URL alive past the save.
      if (removeImage) {
        setPreviewUrl("");
      } else if (profileImage) {
        setPreviewUrl(uploadedImageUrl);
      }
      revokePreviewUrl(previewUrl);

      setProfileImage(null);
      setRemoveImage(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      router.refresh();
    } catch (error) {
      setError(
        error.message || "We could not update your profile. Please try again."
      );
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
          <FiAlertCircle
            aria-hidden="true"
            className="mt-0.5 h-5 w-5 shrink-0"
          />
          <p>{error}</p>
        </div>
      )}

      {success && !error && (
        <div
          role="status"
          aria-live="polite"
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm leading-relaxed text-[#15803D]"
        >
          <FiCheckCircle
            aria-hidden="true"
            className="mt-0.5 h-5 w-5 shrink-0"
          />
          <p>{success}</p>
        </div>
      )}

      <div className="space-y-5">
        {/* Profile Image */}
        <div>
          <label className="mb-3 block text-sm font-semibold text-gray-900">
            Profile Photo
          </label>

          <div className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-gray-50/70 p-4 sm:flex-row sm:items-center">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-emerald-50 shadow-sm">
              {previewUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={previewUrl}
                  alt="Profile preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <FiUser className="h-10 w-10 text-emerald-600" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-gray-900">
                Your profile picture
              </p>

              <p className="mt-1 text-xs leading-relaxed text-gray-500">
                Upload a photo to personalize your BecheDaw account.
                JPG, PNG or WEBP. Maximum 5 MB.
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#15803D] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {previewUrl ? (
                    <FiCamera className="h-4 w-4" />
                  ) : (
                    <FiUpload className="h-4 w-4" />
                  )}
                  {previewUrl ? "Change Image" : "Choose Photo"}
                </button>

                {previewUrl && (
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-50 disabled:opacity-60"
                  >
                    <FiTrash2 className="h-4 w-4" />
                    Remove Image
                  </button>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleImageChange}
                disabled={isSubmitting}
                className="hidden"
              />

              {profileImage && (
                <p className="mt-2 truncate text-xs font-medium text-gray-600">
                  <FiImage className="mr-1 inline h-3.5 w-3.5" />
                  {profileImage.name}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Full Name */}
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

        {/* Email */}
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

          <p
            id="profile-email-help"
            className="mt-1.5 text-xs text-gray-500"
          >
            Your email is tied to your sign-in account and cannot be
            changed here.
          </p>
        </div>
      </div>

      {/* Save Profile */}
      <button
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#16A34A] px-6 py-3 text-sm font-semibold whitespace-nowrap text-white shadow-md shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-px hover:bg-[#15803D] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <FiLoader
              aria-hidden="true"
              className="h-5 w-5 animate-spin"
            />
            Saving...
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
