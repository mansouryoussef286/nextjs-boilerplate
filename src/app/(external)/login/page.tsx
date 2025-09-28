import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      {/* Logo */}
      <div className="mb-6">
        <img
          src="/logo.png" // put your logo under /public/logo.png
          alt="Company Logo"
          className="h-16 w-auto"
        />
      </div>

      {/* Login box */}
      <div className="rounded-xl bg-white p-8 shadow-md w-96">
        <h1 className="text-xl font-semibold mb-4 text-center">Login</h1>
        <form className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-md border px-3 py-2"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full rounded-md border px-3 py-2"
          />
          <button
            type="submit"
            className="w-full rounded-md bg-indigo-600 py-2 text-white hover:bg-indigo-700"
          >
            <Link href="/" className="w-full">
              Sign In
            </Link>
          </button>
        </form>
      </div>
    </div>
  );
}
