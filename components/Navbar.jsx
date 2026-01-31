import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-primary/95 backdrop-blur-md border-b border-slate-800 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-accent hover:text-accent-hover">
          Abdux
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex gap-8">
          <Link href="/" className="text-slate-300 hover:text-white transition">
            Home
          </Link>
          <Link href="/privacy" className="text-slate-300 hover:text-white transition">
            Privacy
          </Link>
          <Link href="/terms" className="text-slate-300 hover:text-white transition">
            Terms
          </Link>
        </div>

        {/* CTA Button */}
        <a
          href="https://wa.me/15551898436"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-2 bg-accent hover:bg-accent-hover text-white font-medium rounded-lg transition"
        >
          Chat Now
        </a>
      </div>
    </nav>
  );
}
