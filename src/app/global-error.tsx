"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center px-4">
          <h1 className="text-6xl font-bold text-gray-900 mb-4">500</h1>
          <h2 className="text-xl text-gray-600 mb-6">Something went wrong</h2>
          <button
            onClick={() => reset()}
            className="px-6 py-3 bg-brand-gold text-white rounded-lg hover:bg-brand-gold-400 transition-colors"
          >
            Try Again
          </button>
        </div>
      </body>
    </html>
  );
}
