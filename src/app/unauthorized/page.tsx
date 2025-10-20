// app/unauthorized/page.tsx
export default function UnauthorizedPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center">
      <h1 className="text-3xl font-semibold text-red-600 mb-4">Access Denied</h1>
      <p className="text-gray-700">
        You don&apos;t have permission to access this page.
      </p>
    </div>
  );
}
