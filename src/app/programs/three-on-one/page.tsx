'use client';

import { OFFERINGS } from '@/lib/acuity';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ThreeOnOnePage() {
  const config = OFFERINGS.threeOnOne;
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-2">{config.title}</h1>
      <p className="text-gray-600 mb-4">{config.description}</p>

      <p className="text-brand-gold font-semibold mb-8">Contact us for pricing</p>

      <Button asChild className="bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold">
        <Link href="https://book-ftylab.as.me/" target="_blank">
          Book 3-on-1 Training
        </Link>
      </Button>
    </div>
  );
}
