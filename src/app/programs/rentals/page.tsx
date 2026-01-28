'use client';

import { OFFERINGS } from '@/lib/acuity';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function RentalsPage() {
  const config = OFFERINGS.rentals;
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-2">{config.title}</h1>
      <p className="text-gray-600 mb-6">Reserve our professional indoor facility for team training, events, or private sessions.</p>

      <div className="bg-gray-50 rounded-lg p-6 mb-8 max-w-md">
        <h2 className="text-xl font-semibold mb-4">Pricing</h2>
        <ul className="space-y-3 text-gray-700">
          <li className="flex justify-between items-center">
            <span>Single Hour</span>
            <span className="font-semibold">$200/hour</span>
          </li>
          <li className="flex justify-between items-center border-t pt-3">
            <div>
              <span className="font-medium">Multi-Session Package</span>
              <span className="block text-sm text-gray-500">3+ hours</span>
            </div>
            <span className="font-semibold text-brand-gold">$150/hour</span>
          </li>
        </ul>
        <p className="text-sm text-gray-500 mt-4 pt-4 border-t">
          All equipment available for use. Contact us to discuss your needs and get a custom quote.
        </p>
      </div>

      <Button asChild className="bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold">
        <Link href="/contact">
          Contact Us to Reserve
        </Link>
      </Button>
    </div>
  );
}
