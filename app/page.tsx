import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="max-w-3xl text-center">
        <p className="text-sm uppercase tracking-widest text-zinc-500 mb-4">
          Creator Brain
        </p>

        <h1 className="text-6xl font-bold mb-6">
          Your AI Creator Operating System
        </h1>

        <p className="text-zinc-400 text-xl mb-8">
          Strategy, analytics, creator coaching, workflow management, and AI-powered
          optimization in one platform.
        </p>

        <div className="flex items-center justify-center gap-4">
          <Link
            href="/dashboard"
            className="bg-white text-black px-6 py-3 rounded-2xl font-semibold hover:bg-zinc-300 transition"
          >
            Enter Dashboard
          </Link>

          <button className="border border-zinc-700 px-6 py-3 rounded-2xl text-zinc-300 hover:border-zinc-500 transition">
            Login
          </button>
        </div>
      </div>
    </main>
  );
}