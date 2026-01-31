import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-primary flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-accent mb-4">404</h1>
        <h2 className="text-3xl font-semibold text-white mb-4">Page Not Found</h2>
        <p className="text-slate-400 mb-8 max-w-md">
          Sorry, the page you're looking for doesn't exist. Let's get you back on track.
        </p>
        <Link
          href="/"
          className="inline-block px-8 py-3 bg-accent hover:bg-accent-hover text-white font-medium rounded-lg transition"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
