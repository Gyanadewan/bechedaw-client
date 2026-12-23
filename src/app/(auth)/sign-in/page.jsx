import SignInForm from '@/components/auth/SignInForm';

export const metadata = {
  title: 'Sign In | BecheDaw',
  description:
    'Sign in to your BecheDaw account to buy, sell and manage your listings.',
};

export default function SignInPage() {
  return (
    <section
      aria-labelledby="sign-in-heading"
      className="relative overflow-hidden bg-white font-sans"
    >
      {/* Soft emerald background accents, matching the Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-6rem] h-96 w-96 rounded-full bg-emerald-100/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-8rem] left-[-6rem] h-80 w-80 rounded-full bg-emerald-50 blur-3xl"
      />

      <div className="relative mx-auto flex w-full max-w-7xl justify-center px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <SignInForm />
      </div>
    </section>
  );
}
