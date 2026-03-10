import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 bg-white">
      <div className="text-center max-w-lg">
        <div className="text-8xl font-display text-brand-gold mb-4">404</div>
        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
          Page Not Found
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Looks like this page took a wrong turn on the field. Let&apos;s get you back in the game.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold rounded-md transition-all duration-300 hover:scale-105"
          >
            Back to Home
          </Link>
          <Link
            href="/programs"
            className="inline-flex items-center justify-center px-6 py-3 border-2 border-brand-gold text-brand-gold-accessible hover:bg-brand-gold hover:text-brand-black font-semibold rounded-md transition-all duration-300"
          >
            View Programs
          </Link>
        </div>
      </div>
    </div>
  );
}
