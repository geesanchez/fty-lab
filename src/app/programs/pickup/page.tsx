'use client';

import { OFFERINGS } from '@/lib/acuity';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function PickupPage() {
  const config = OFFERINGS.pickup;
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-2">{config.title}</h1>
      <p className="text-gray-600 mb-4">{config.description}</p>

      <div className="bg-gray-50 rounded-lg p-6 mb-8 max-w-md">
        <h2 className="text-xl font-semibold mb-4">Details</h2>
        <ul className="space-y-2 text-gray-700">
          <li><span className="font-semibold">Price:</span> $10/player</li>
          <li><span className="font-semibold">Max players:</span> 20</li>
        </ul>
      </div>

      <Button asChild className="bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold">
        <Link href="https://book-ftylab.as.me/" target="_blank" rel="noopener noreferrer">
          Book Pick-up Session
        </Link>
      </Button>
    </div>
  );
}
