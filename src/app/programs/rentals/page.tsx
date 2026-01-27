'use client';

import { OFFERINGS } from '@/lib/acuity';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function RentalsPage() {
  const config = OFFERINGS.rentals;
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-2">{config.title}</h1>
      <div className="text-4xl font-bold text-brand-gold mb-2">$200<span className="text-lg text-gray-500"> /hour</span></div>
      <p className="text-gray-600 mb-8">{config.description}</p>

      <Button asChild className="bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold">
        <Link href="https://book-ftylab.as.me/" target="_blank">
          Reserve Field
        </Link>
      </Button>
    </div>
  );
}
