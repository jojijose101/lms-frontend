import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold">LMS Frontend Initialized</h1>
        <p className="mt-2 text-slate-600">
          Base architecture is ready.
        </p>

        <Link
          href="/login"
          className="mt-4 inline-block rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white"
        >
          Go to Login
        </Link>
      </div>
    </main>
  );
}