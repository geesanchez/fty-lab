'use client';

import { OFFERINGS } from '@/lib/acuity';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function OneOnOnePage() {
  const config = OFFERINGS.oneOnOne;
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-2">{config.title}</h1>
      <p className="text-gray-600 mb-4">{config.description}</p>

      <div className="bg-gray-50 rounded-lg p-6 mb-8 max-w-md">
        <h2 className="text-xl font-semibold mb-4">Pricing</h2>
        <ul className="space-y-2 text-gray-700">
          <li className="flex justify-between"><span>Single Session</span><span className="font-semibold">$100</span></li>
          <li className="flex justify-between"><span>4-Pack</span><span className="font-semibold">$360 <span className="text-sm text-gray-500">($90/session)</span></span></li>
          <li className="flex justify-between"><span>8-Pack</span><span className="font-semibold">$680 <span className="text-sm text-gray-500">($85/session)</span></span></li>
          <li className="flex justify-between"><span>12-Pack</span><span className="font-semibold">$900 <span className="text-sm text-gray-500">($75/session)</span></span></li>
        </ul>
      </div>

      <Button asChild className="bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold">
        <Link href="https://book-ftylab.as.me/" target="_blank">
          Book 1-on-1 Training
        </Link>
      </Button>
    </div>
  );
}
