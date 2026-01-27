'use client';

import { OFFERINGS, ACUITY_PACK_ONE_ON_ONE_1, ACUITY_PACK_ONE_ON_ONE_4, ACUITY_PACK_ONE_ON_ONE_8, ACUITY_PACK_ONE_ON_ONE_12 } from '@/lib/acuity';
import CoachScheduler from '@/components/CoachScheduler';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function OneOnOnePage() {
  const config = OFFERINGS.oneOnOne;
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-2">{config.title}</h1>
      <p className="text-gray-600 mb-6">{config.description}</p>

      {(ACUITY_PACK_ONE_ON_ONE_1 || ACUITY_PACK_ONE_ON_ONE_4 || ACUITY_PACK_ONE_ON_ONE_8 || ACUITY_PACK_ONE_ON_ONE_12) && (
        <div className="flex flex-wrap gap-3 mb-8">
          {ACUITY_PACK_ONE_ON_ONE_1 && (
            <Button asChild variant="outline" className="border-brand-gold text-brand-gold">
              <Link href={ACUITY_PACK_ONE_ON_ONE_1} target="_blank" rel="noopener noreferrer">
                Single ($100)
              </Link>
            </Button>
          )}
          {ACUITY_PACK_ONE_ON_ONE_4 && (
            <Button asChild variant="outline" className="border-brand-gold text-brand-gold">
              <Link href={ACUITY_PACK_ONE_ON_ONE_4} target="_blank" rel="noopener noreferrer">
                Buy 4‑Pack ($360)
              </Link>
            </Button>
          )}
          {ACUITY_PACK_ONE_ON_ONE_8 && (
            <Button asChild variant="outline" className="border-brand-gold text-brand-gold">
              <Link href={ACUITY_PACK_ONE_ON_ONE_8} target="_blank" rel="noopener noreferrer">
                Buy 8‑Pack ($680)
              </Link>
            </Button>
          )}
          {ACUITY_PACK_ONE_ON_ONE_12 && (
            <Button asChild className="bg-brand-gold text-brand-black hover:bg-brand-gold/90">
              <Link href={ACUITY_PACK_ONE_ON_ONE_12} target="_blank" rel="noopener noreferrer">
                Buy 12‑Pack ($900)
              </Link>
            </Button>
          )}
        </div>
      )}

      <CoachScheduler appointmentType={config.appointmentType} />
    </div>
  );
}


