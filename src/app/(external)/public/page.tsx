export default function Public() {
  return (
    <div className="rounded-xl bg-white p-8 shadow-md w-96">
      <h1 className="text-xl font-semibold mb-4">Login</h1>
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
          Sign In
        </button>
      </form>
    </div>
  );
}
