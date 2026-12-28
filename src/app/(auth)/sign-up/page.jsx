"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FiAlertCircle,
  FiCamera,
  FiCheck,
  FiCheckCircle,
  FiEye,
  FiEyeOff,
  FiLoader,
  FiLock,
  FiMail,
  FiUser,
  FiUserPlus,
  FiX,
} from "react-icons/fi";
import { getDashboardPathForRole, signIn, signUp } from "@/lib/auth-client";
import { FcGoogle } from "react-icons/fc";
/**
 * BecheDaw Sign Up page.
 *
 * Registers with Better Auth email/password (`signUp.email`), sending the
 * Buy/Sell selection as `sellerStatus` ("none" for Buy, "pending" for
 * Sell). The server assigns the saved role from that validated
 * selection ("user" for Buy, "seller" for Sell — see the `databaseHooks`
 * create hook in `@/lib/auth`). A client-sent `role` must never be
 * included: the admin plugin marks it `input: false`, so Better Auth
 * rejects the whole sign-up with FIELD_NOT_ALLOWED (400).
 *
 * The profile image is uploaded to ImgBB through the Next.js API route
 * (`/api/upload-image`) during registration. The returned image URL is
 * passed to Better Auth and saved in the user's account.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PROFILE_IMAGE_BYTES = 5 * 1024 * 1024;
const UPPERCASE_PATTERN = /[A-Z]/;
const LOWERCASE_PATTERN = /[a-z]/;
const DIGIT_OR_SYMBOL_PATTERN = /(\d|[^A-Za-z0-9\s])/;

const inputClassName = (hasError) =>
  `w-full rounded-xl border bg-white py-3 pr-4 pl-11 text-[15px] text-gray-900 shadow-sm transition outline-none placeholder:text-gray-400 ${
    hasError
      ? "border-rose-300 focus:border-rose-400 focus:ring-4 focus:ring-rose-500/10"
      : "border-gray-200 focus:border-[#16A34A]/50 focus:ring-4 focus:ring-[#16A34A]/10"
  }`;

const focusRingClassName =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/40";

const STRENGTH_LEVELS = [
  {
    label: "Weak",
    barClassName: "bg-rose-500",
    textClassName: "text-rose-600",
  },
  {
    label: "Fair",
    barClassName: "bg-amber-400",
    textClassName: "text-amber-600",
  },
  {
    label: "Good",
    barClassName: "bg-emerald-400",
    textClassName: "text-emerald-600",
  },
  {
    label: "Strong",
    barClassName: "bg-[#16A34A]",
    textClassName: "text-[#15803D]",
  },
];

function joinWithAnd(items) {
  if (items.length <= 1) {
    return items.join("");
  }
  if (items.length === 2) {
    return `${items[0]} and ${items[1]}`;
  }
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

function validateField(name, value, values) {
  if (name === "fullName") {
    if (!value.trim()) {
      return "Please enter your full name.";
    }
    if (value.trim().length < 2) {
      return "Full name must be at least 2 characters long.";
    }
  }

  if (name === "email") {
    if (!value.trim()) {
      return "Please enter your email address.";
    }
    if (!EMAIL_PATTERN.test(value.trim())) {
      return "Please enter a valid email address.";
    }
  }

  if (name === "password") {
    if (!value) {
      return "Please create a password.";
    }

    const missing = [];
    if (value.length < MIN_PASSWORD_LENGTH) {
      missing.push(`at least ${MIN_PASSWORD_LENGTH} characters`);
    }
    if (!UPPERCASE_PATTERN.test(value)) {
      missing.push("one uppercase letter");
    }
    if (!LOWERCASE_PATTERN.test(value)) {
      missing.push("one lowercase letter");
    }
    if (missing.length > 0) {
      return `Your password must include ${joinWithAnd(missing)}.`;
    }
  }

  if (name === "confirmPassword") {
    if (!value) {
      return "Please confirm your password.";
    }
    if (value !== values.password) {
      return "Passwords do not match.";
    }
  }

  return "";
}

function validateProfileImage(file) {
  if (!file) {
    return "";
  }
  if (!file.type.startsWith("image/")) {
    return "Please choose an image file for your profile photo.";
  }
  if (file.size > MAX_PROFILE_IMAGE_BYTES) {
    return "Profile image must be 5 MB or smaller.";
  }
  return "";
}

function getPasswordStrength(password) {
  let score = 0;

  if (password.length >= MIN_PASSWORD_LENGTH) {
    score += 1;
  }
  if (password.length >= 10) {
    score += 1;
  }
  if (UPPERCASE_PATTERN.test(password) && LOWERCASE_PATTERN.test(password)) {
    score += 1;
  }
  if (DIGIT_OR_SYMBOL_PATTERN.test(password)) {
    score += 1;
  }

  const level =
    score <= 1
      ? STRENGTH_LEVELS[0]
      : STRENGTH_LEVELS[Math.min(score, STRENGTH_LEVELS.length) - 1];

  return { score, ...level };
}

function getFriendlyAuthError(error) {
  if (
    error?.code === "USER_ALREADY_EXISTS" ||
    error?.code === "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL" ||
    error?.status === 422
  ) {
    return "An account with this email already exists. Please sign in instead.";
  }
  if (error?.status === 429) {
    return "Too many attempts. Please wait a moment and try again.";
  }
  if (error?.status === 400) {
    return "Please check your details and password, then try again.";
  }
  return "We could not create your account right now. Please try again in a moment.";
}

function FieldError({ id, message }) {
  if (!message) {
    return null;
  }

  return (
    <p
      id={id}
      className="mt-1.5 flex items-center gap-1.5 text-sm text-rose-600"
    >
      <FiAlertCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
      {message}
    </p>
  );
}

function PasswordVisibilityToggle({ visible, onToggle, label }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={visible ? `Hide ${label}` : `Show ${label}`}
      aria-pressed={visible}
      className={`absolute top-1/2 right-1.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-gray-500 transition-colors duration-200 hover:bg-emerald-50 hover:text-[#16A34A] ${focusRingClassName}`}
    >
      {visible ? (
        <FiEyeOff aria-hidden="true" className="h-5 w-5" />
      ) : (
        <FiEye aria-hidden="true" className="h-5 w-5" />
      )}
    </button>
  );
}

export default function SignUpPage() {
  const router = useRouter();
  const fullNameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const confirmPasswordRef = useRef(null);
  const profileImageRef = useRef(null);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  // "I want to Buy" saves role "user"; "I want to Sell" saves role
  // "seller" with sellerStatus "pending" (assigned server-side).
  const [selectedRole, setSelectedRole] = useState("user");
  const [profileImage, setProfileImage] = useState(null);
  const [profilePreviewUrl, setProfilePreviewUrl] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    profileImage: "",
  });
  const [formError, setFormError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleSubmitting, setIsGoogleSubmitting] = useState(false);

  const clearFeedback = () => {
    setFormError("");
    setSuccessMessage("");
  };

  const passwordStrength = getPasswordStrength(password);
  const passwordRequirements = [
    {
      label: `At least ${MIN_PASSWORD_LENGTH} characters`,
      met: password.length >= MIN_PASSWORD_LENGTH,
    },
    {
      label: "One uppercase letter",
      met: UPPERCASE_PATTERN.test(password),
    },
    {
      label: "One lowercase letter",
      met: LOWERCASE_PATTERN.test(password),
    },
  ];

  // Revoke the in-memory preview URL when it is replaced or the page unmounts.
  useEffect(() => {
    return () => {
      if (profilePreviewUrl) {
        URL.revokeObjectURL(profilePreviewUrl);
      }
    };
  }, [profilePreviewUrl]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    if (name === "fullName") {
      setFullName(value);
    } else if (name === "email") {
      setEmail(value);
    } else if (name === "password") {
      setPassword(value);
    } else if (name === "confirmPassword") {
      setConfirmPassword(value);
    }

    clearFeedback();
    setErrors((current) => {
      const next = { ...current };

      // Re-validate live only once the field has shown an error, so typing
      // feels responsive without nagging before the first blur/submit.
      next[name] = current[name]
        ? validateField(name, value, {
            password: name === "password" ? value : password,
          })
        : "";

      // Keep Confirm Password in sync while the password changes.
      if (name === "password" && confirmPassword && current.confirmPassword) {
        next.confirmPassword = validateField(
          "confirmPassword",
          confirmPassword,
          {
            password: value,
          },
        );
      }

      return next;
    });
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setErrors((current) => ({
      ...current,
      [name]: validateField(name, value, { password }),
    }));
  };

  const handleRoleChange = (event) => {
    setSelectedRole(event.target.value);
    clearFeedback();
  };

  const handleProfileImageChange = (event) => {
    const file = event.target.files?.[0] ?? null;
    clearFeedback();

    if (!file) {
      setProfileImage(null);
      setProfilePreviewUrl("");
      setErrors((current) => ({ ...current, profileImage: "" }));
      return;
    }

    const imageError = validateProfileImage(file);

    if (imageError) {
      setProfileImage(null);
      setProfilePreviewUrl("");
      setErrors((current) => ({ ...current, profileImage: imageError }));
      // Reset so choosing the same file again re-triggers onChange.
      event.target.value = "";
      return;
    }

    setProfileImage(file);
    setProfilePreviewUrl(URL.createObjectURL(file));
    setErrors((current) => ({ ...current, profileImage: "" }));
  };

  const removeProfileImage = () => {
    setProfileImage(null);
    setProfilePreviewUrl("");
    clearFeedback();
    setErrors((current) => ({ ...current, profileImage: "" }));
    if (profileImageRef.current) {
      profileImageRef.current.value = "";
    }
  };

  const focusFirstError = (nextErrors) => {
    const fieldRefs = [
      ["fullName", fullNameRef],
      ["email", emailRef],
      ["password", passwordRef],
      ["confirmPassword", confirmPasswordRef],
      ["profileImage", profileImageRef],
    ];

    for (const [field, ref] of fieldRefs) {
      if (nextErrors[field]) {
        ref.current?.focus();
        break;
      }
    }
  };

  const handleGoogleSignIn = async () => {
    setIsGoogleSubmitting(true);
    clearFeedback();

    try {
      const { error } = await signIn.social({
        provider: "google",
        callbackURL: "/",
      });

      if (error) {
        setFormError(
          error.message || "Google sign-in failed. Please try again.",
        );
        setIsGoogleSubmitting(false);
      }
    } catch {
      setFormError("Google sign-in failed. Please try again.");
      setIsGoogleSubmitting(false);
    }
  };

  
const handleSubmit = async (event) => {
  event.preventDefault();

  const nextErrors = {
    fullName: validateField("fullName", fullName, { password }),
    email: validateField("email", email, { password }),
    password: validateField("password", password, { password }),
    confirmPassword: validateField("confirmPassword", confirmPassword, {
      password,
    }),
    profileImage: validateProfileImage(profileImage),
  };

  setErrors(nextErrors);

  if (Object.values(nextErrors).some(Boolean)) {
    clearFeedback();
    focusFirstError(nextErrors);
    return;
  }

  setIsSubmitting(true);
  clearFeedback();

  try {
    let uploadedImageUrl = "";

    if (profileImage) {
      const formData = new FormData();
      formData.append("image", profileImage);

      const response = await fetch("/api/upload-image", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error);
      }

      uploadedImageUrl = result.imageUrl;
    }

    const { data, error } = await signUp.email({
      name: fullName.trim(),
      email: email.trim().toLowerCase(),
      password,
      image: uploadedImageUrl || undefined,
      sellerStatus: selectedRole === "seller" ? "pending" : "none",
    });

    if (error || !data?.user) {
      setFormError(getFriendlyAuthError(error));
      return;
    }

    setSuccessMessage("Account created successfully. Redirecting…");

    router.replace(
      getDashboardPathForRole(
        data.user.role,
        data.user.sellerStatus,
        data.user.sellerApplicationStatus,
      ),
    );

    router.refresh();
  } catch (error) {
    setFormError(error.message || getFriendlyAuthError(error));
  } finally {
    setIsSubmitting(false);
  }
};

  
  return (
    <section
      aria-labelledby="sign-up-heading"
      className="relative overflow-hidden bg-white font-sans"
    >
      {/* Soft emerald background accents, matching the Hero and Sign In page */}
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
          {/* Card header */}
          <div className="text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#16A34A] text-white shadow-sm shadow-emerald-600/25">
              <FiUserPlus className="h-6 w-6" aria-hidden="true" />
            </span>
            <h1
              id="sign-up-heading"
              className="mt-5 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl"
            >
              Create your account
            </h1>
            <p className="mt-2 text-[15px] leading-relaxed text-gray-600">
              Join BecheDaw to buy and sell pre-loved products in your
              community.
            </p>
          </div>

          {/* Registration feedback */}
          {formError && (
            <div
              role="alert"
              className="mt-6 flex items-start gap-2.5 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm leading-relaxed text-rose-700"
            >
              <FiAlertCircle
                aria-hidden="true"
                className="mt-0.5 h-5 w-5 shrink-0"
              />
              <p>{formError}</p>
            </div>
          )}
          {successMessage && !formError && (
            <div
              role="status"
              aria-live="polite"
              className="mt-6 flex items-start gap-2.5 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm leading-relaxed text-[#15803D]"
            >
              <FiCheckCircle
                aria-hidden="true"
                className="mt-0.5 h-5 w-5 shrink-0"
              />
              <p>{successMessage}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {/* Full name */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="full-name"
                  className="mb-1.5 block text-sm font-semibold text-gray-900"
                >
                  Full name
                </label>
                <div className="relative">
                  <FiUser
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 ${
                      errors.fullName ? "text-rose-400" : "text-gray-400"
                    }`}
                  />
                  <input
                    ref={fullNameRef}
                    id="full-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    value={fullName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.fullName ? true : undefined}
                    aria-describedby={
                      errors.fullName ? "full-name-error" : undefined
                    }
                    className={inputClassName(errors.fullName)}
                  />
                </div>
                <FieldError id="full-name-error" message={errors.fullName} />
              </div>

              {/* Email */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-semibold text-gray-900"
                >
                  Email address
                </label>
                <div className="relative">
                  <FiMail
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 ${
                      errors.email ? "text-rose-400" : "text-gray-400"
                    }`}
                  />
                  <input
                    ref={emailRef}
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={inputClassName(errors.email)}
                  />
                </div>
                <FieldError id="email-error" message={errors.email} />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-sm font-semibold text-gray-900"
                >
                  Password
                </label>
                <div className="relative">
                  <FiLock
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 ${
                      errors.password ? "text-rose-400" : "text-gray-400"
                    }`}
                  />
                  <input
                    ref={passwordRef}
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Create a password"
                    value={password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.password ? true : undefined}
                    aria-describedby={
                      [
                        errors.password ? "password-error" : "",
                        "password-strength",
                      ]
                        .filter(Boolean)
                        .join(" ") || undefined
                    }
                    className={`${inputClassName(errors.password)} pr-12`}
                  />
                  <PasswordVisibilityToggle
                    label="password"
                    visible={showPassword}
                    onToggle={() => setShowPassword((visible) => !visible)}
                  />
                </div>
                <FieldError id="password-error" message={errors.password} />

                {/* Password strength + requirements */}
                <div id="password-strength" className="mt-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-gray-500">
                      Password strength
                    </span>
                    <span
                      className={`font-semibold ${passwordStrength.textClassName}`}
                    >
                      {password ? passwordStrength.label : "—"}
                    </span>
                  </div>
                  <div aria-hidden="true" className="mt-1.5 flex gap-1.5">
                    {STRENGTH_LEVELS.map((level, index) => (
                      <span
                        key={level.label}
                        className={`h-1.5 flex-1 rounded-full ${
                          password && index < passwordStrength.score
                            ? level.barClassName
                            : "bg-gray-200"
                        }`}
                      />
                    ))}
                  </div>
                  <ul
                    className="mt-2 space-y-1"
                    aria-label="Password requirements"
                  >
                    {passwordRequirements.map(({ label, met }) => (
                      <li
                        key={label}
                        className={`flex items-center gap-1.5 text-xs ${
                          met ? "text-gray-700" : "text-gray-400"
                        }`}
                      >
                        <FiCheck
                          aria-hidden="true"
                          className={`h-3.5 w-3.5 shrink-0 ${
                            met ? "text-[#16A34A]" : "text-gray-300"
                          }`}
                        />
                        {label}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Confirm password */}
              <div>
                <label
                  htmlFor="confirm-password"
                  className="mb-1.5 block text-sm font-semibold text-gray-900"
                >
                  Confirm password
                </label>
                <div className="relative">
                  <FiLock
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 ${
                      errors.confirmPassword ? "text-rose-400" : "text-gray-400"
                    }`}
                  />
                  <input
                    ref={confirmPasswordRef}
                    id="confirm-password"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Repeat your password"
                    value={confirmPassword}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.confirmPassword ? true : undefined}
                    aria-describedby={
                      errors.confirmPassword
                        ? "confirm-password-error"
                        : undefined
                    }
                    className={`${inputClassName(errors.confirmPassword)} pr-12`}
                  />
                  <PasswordVisibilityToggle
                    label="confirm password"
                    visible={showConfirmPassword}
                    onToggle={() =>
                      setShowConfirmPassword((visible) => !visible)
                    }
                  />
                </div>
                <FieldError
                  id="confirm-password-error"
                  message={errors.confirmPassword}
                />
              </div>
            </div>

            {/* Profile image (optional, preview only) */}
            <div className="mt-4">
              <span
                id="profile-image-label"
                className="mb-1.5 block text-sm font-semibold text-gray-900"
              >
                Profile image{" "}
                <span className="font-normal text-gray-400">(optional)</span>
              </span>
              <div className="flex items-center gap-4 rounded-2xl border border-dashed border-gray-300 bg-gray-50/60 p-4 transition-colors duration-200 hover:border-emerald-300 hover:bg-emerald-50/50">
                {profilePreviewUrl ? (
                  // In-memory blob preview only — not uploaded or stored.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={profilePreviewUrl}
                    alt="Profile preview"
                    className="h-16 w-16 shrink-0 rounded-full object-cover shadow-sm ring-2 ring-white"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-[#16A34A]"
                  >
                    <FiCamera className="h-7 w-7" />
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      ref={profileImageRef}
                      id="profile-image"
                      name="profileImage"
                      type="file"
                      accept="image/*"
                      onChange={handleProfileImageChange}
                      aria-labelledby="profile-image-label"
                      aria-invalid={errors.profileImage ? true : undefined}
                      aria-describedby={
                        errors.profileImage
                          ? "profile-image-error"
                          : "profile-image-help"
                      }
                      className="peer sr-only"
                    />
                    <label
                      htmlFor="profile-image"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold whitespace-nowrap text-gray-800 shadow-sm transition-all duration-200 hover:-translate-y-px hover:border-emerald-200 hover:bg-emerald-50 hover:text-[#16A34A] peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-[#16A34A]/40"
                    >
                      <FiCamera aria-hidden="true" className="h-4 w-4" />
                      Upload photo
                    </label>
                    {profileImage && (
                      <button
                        type="button"
                        onClick={removeProfileImage}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-2 text-sm font-medium text-gray-500 transition-colors duration-200 hover:text-rose-600 ${focusRingClassName}`}
                      >
                        <FiX aria-hidden="true" className="h-4 w-4" />
                        Remove
                      </button>
                    )}
                  </div>
                  <p
                    id="profile-image-help"
                    className="mt-1.5 text-xs leading-relaxed text-gray-500"
                  >
                    Image up to 5 MB. Preview only for now — your photo isn’t
                    saved to your account yet.
                  </p>
                  {profileImage && (
                    <p className="mt-1 truncate text-xs font-medium text-gray-600">
                      {profileImage.name}
                    </p>
                  )}
                </div>
              </div>
              <FieldError
                id="profile-image-error"
                message={errors.profileImage}
              />
            </div>

            {/* Account role */}
            <fieldset className="mt-5">
              <legend className="mb-1.5 text-sm font-semibold text-gray-900">
                I want to
              </legend>
              <div className="grid gap-3 sm:grid-cols-2">
                <label
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 shadow-sm transition outline-none ${
                    selectedRole === "user"
                      ? "border-[#16A34A]/50 bg-emerald-50 ring-4 ring-[#16A34A]/10"
                      : "border-gray-200 bg-white hover:border-emerald-300 hover:bg-emerald-50/50"
                  }`}
                >
                  <input
                    type="radio"
                    name="role"
                    value="user"
                    checked={selectedRole === "user"}
                    onChange={handleRoleChange}
                    className={`h-4 w-4 shrink-0 accent-[#16A34A] ${focusRingClassName}`}
                  />
                  <span className="text-[15px] font-medium text-gray-900">
                    I want to Buy
                  </span>
                </label>
                <label
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 shadow-sm transition outline-none ${
                    selectedRole === "seller"
                      ? "border-[#16A34A]/50 bg-emerald-50 ring-4 ring-[#16A34A]/10"
                      : "border-gray-200 bg-white hover:border-emerald-300 hover:bg-emerald-50/50"
                  }`}
                >
                  <input
                    type="radio"
                    name="role"
                    value="seller"
                    checked={selectedRole === "seller"}
                    onChange={handleRoleChange}
                    className={`h-4 w-4 shrink-0 accent-[#16A34A] ${focusRingClassName}`}
                  />
                  <span className="text-[15px] font-medium text-gray-900">
                    I want to Sell
                  </span>
                </label>
              </div>
            </fieldset>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
              className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#16A34A] px-6 py-3.5 text-[15px] font-semibold whitespace-nowrap text-white shadow-md shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-px hover:bg-[#15803D] hover:shadow-lg hover:shadow-emerald-600/25 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:shadow-md ${focusRingClassName}`}
            >
              {isSubmitting ? (
                <>
                  <FiLoader
                    aria-hidden="true"
                    className="h-5 w-5 animate-spin"
                  />
                  Creating account…
                </>
              ) : (
                <>
                  <FiUserPlus aria-hidden="true" className="h-5 w-5" />
                  Create Account
                </>
              )}
            </button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-3 text-sm text-gray-500">
                  Or continue with
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={isGoogleSubmitting || isSubmitting}
              className={`flex w-full items-center justify-center gap-3 rounded-full border border-gray-200 bg-white px-6 py-3.5 text-[15px] font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60 ${focusRingClassName}`}
            >
              {isGoogleSubmitting ? (
                <FiLoader className="h-5 w-5 animate-spin" />
              ) : (
                <FcGoogle className="h-5 w-5" />
              )}

              {isGoogleSubmitting
                ? "Connecting to Google..."
                : "Continue with Google"}
            </button>
          </form>

          {/* Sign in link */}
          <p className="mt-6 border-t border-gray-100 pt-5 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link
              href="/sign-in"
              className={`rounded font-semibold text-[#16A34A] transition-colors duration-200 hover:text-[#15803D] hover:underline hover:underline-offset-4 ${focusRingClassName}`}
            >
              Sign in
            </Link>
          </p>
        </article>
      </div>
    </section>
  );
}
