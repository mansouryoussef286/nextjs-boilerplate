"use client";
import Footer from "@/components/footer";
import Header from "@/components/header";
import { ClerkProvider } from "@clerk/nextjs";
import { useEffect } from "react";

export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Global error occurred", error.message);
  });

  return (
    <html lang="en">
      <body>
        <ClerkProvider>

          <Header />

          <main className="container mx-auto p-8 text-center">
            <h2 className="text-2xl font-bold text-red-600">Oops! Something went wrong Globally.</h2>
            <p className="mt-4 text-gray-600">{error.message}</p>

            <button
              onClick={() => reset()}
              className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Try Again
            </button>
          </main>

          <Footer /> {/* keep footer */}
        </ClerkProvider>
      </body>
    </html>
  );

}
