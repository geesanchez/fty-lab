'use client';

import { OFFERINGS, ACUITY_PACK_TWO_ON_ONE_12, ACUITY_PACK_TWO_ON_ONE_8 } from '@/lib/acuity';
import CoachScheduler from '@/components/CoachScheduler';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function TwoOnOnePage() {
  const config = OFFERINGS.twoOnOne;
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-2">{config.title}</h1>
      <p className="text-gray-600 mb-6">{config.description}</p>
      <div className="flex flex-wrap gap-3 mb-8">
        <Button asChild variant="outline" className="border-brand-gold text-brand-gold">
          <Link href={ACUITY_PACK_TWO_ON_ONE_8} target="_blank" rel="noopener noreferrer">
            Buy 8‑Pack ($400)
          </Link>
        </Button>
        <Button asChild className="bg-brand-gold text-brand-black hover:bg-brand-gold/90">
          <Link href={ACUITY_PACK_TWO_ON_ONE_12} target="_blank" rel="noopener noreferrer">
            Buy 12‑Pack ($540)
          </Link>
        </Button>
      </div>
      <CoachScheduler appointmentType={config.appointmentType} />
    </div>
  );
}


