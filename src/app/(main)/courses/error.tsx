"use client";

import { useRouter } from "next/navigation";
import { startTransition } from "react";

export default function ErrorPage({ error, reset }: { error: Error, reset: () => void }) {
    const router = useRouter();

    const handleRetry = () => {
        startTransition(() => {
            router.refresh();
            reset();
        });
    };

    return (
        <div>
            <h1 className="text-2xl font-bold">Error</h1>
            <p className="mt-2 text-gray-600 dark:text-gray-300">
                An error occurred while fetching the courses. Please try again later.
            </p>
            <p className="mt-2 text-red-600 dark:text-red-400">{error.message}</p>
            <button
                className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
                onClick={handleRetry}
            >
                Retry
            </button>
        </div>
    );
}