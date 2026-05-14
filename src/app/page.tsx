import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="space-y-4 text-center">
        <h1 className="text-5xl font-bold">Landing Page</h1>

        <p>Welcome to NextAuth Google Login Demo</p>

        <Link
          href="/auth/login"
          className="bg-black text-white px-4 py-2 rounded-md"
        >
          Go To Login
        </Link>
      </div>
    </main>
  );
}
