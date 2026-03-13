import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FTY LAB - Links',
  description: 'Train like a pro, with a pro. Small group & 1-on-1 sessions available in Watsonville, CA.',
  openGraph: {
    title: 'FTY LAB - Elite Soccer Training',
    description: 'Train like a pro, with a pro. Small group & 1-on-1 sessions in Watsonville, CA.',
    url: 'https://theftylab.com/links',
    images: [{ url: 'https://theftylab.com/ftylab-logo.png', width: 512, height: 512, alt: 'FTY LAB Logo' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FTY LAB - Links',
    description: 'Train like a pro, with a pro. Small group & 1-on-1 sessions available in Watsonville, CA.',
    images: ['https://theftylab.com/opengraph-image'],
  },
  alternates: {
    canonical: 'https://theftylab.com/links',
  },
};

const links = [
  {
    label: 'Book a Training Session',
    href: '/contact',
    external: false,
    primary: true,
  },
  {
    label: 'Reyes Del Barrio Tournament',
    href: 'https://reyesdelbarrio.theftylab.com/',
    external: true,
  },
  {
    label: 'View Programs & Pricing',
    href: '/programs',
    external: false,
  },
  {
    label: 'Join the Waitlist (Spots Limited)',
    href: '/waitlist',
    external: false,
  },
  {
    label: 'Find Us',
    href: 'https://www.google.com/maps/dir/?api=1&destination=121A+Hall+Rd,+Watsonville,+CA+95076',
    external: true,
  },
];

export default function LinksPage() {
  return (
    <div className="min-h-[100dvh] bg-brand-black flex flex-col items-center px-4 py-12 pb-[max(3rem,env(safe-area-inset-bottom))]">
      {/* Profile */}
      <div className="flex flex-col items-center mb-8">
        <Image
          src="/ftylab-logo.png"
          alt="FTY LAB Logo"
          width={96}
          height={96}
          className="rounded-full mb-4"
        />
        <h1 className="text-white text-xl font-bold">fty_lab</h1>
        <p className="text-gray-400 text-sm text-center mt-2 max-w-xs">
          Train like a pro, with a pro. Small group & 1-on-1 sessions available. Watsonville, CA.
        </p>
      </div>

      {/* Social */}
      <div className="flex gap-4 mb-8">
        <a
          href="https://instagram.com/fty.lab"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="FTY LAB on Instagram"
          className="text-gray-400 hover:text-white transition-colors"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
          </svg>
        </a>
        <a
          href="mailto:ftylab831@gmail.com"
          aria-label="Email FTY LAB"
          className="text-gray-400 hover:text-white transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </a>
      </div>

      {/* Links */}
      <div className="w-full max-w-md space-y-3">
        {links.map((link) => {
          const className = link.primary
            ? 'block w-full text-center py-3.5 px-4 rounded-lg font-semibold transition-all bg-brand-gold text-brand-black hover:bg-brand-gold/90'
            : 'block w-full text-center py-3.5 px-4 rounded-lg font-semibold transition-all border border-gray-700 text-white hover:border-brand-gold hover:text-brand-gold';

          if (link.external) {
            return (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
              >
                {link.label}
              </a>
            );
          }
          return (
            <Link key={link.href} href={link.href} className={className}>
              {link.label}
            </Link>
          );
        })}
      </div>

    </div>
  );
}
