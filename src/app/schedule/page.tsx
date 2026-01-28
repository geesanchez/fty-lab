'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import CoachScheduler from '@/components/CoachScheduler';
import AcuityEmbed from '@/components/AcuityEmbed';
import { OFFERINGS, ACUITY_PACK_TWO_ON_ONE_12, ACUITY_PACK_TWO_ON_ONE_8, ACUITY_PACK_ONE_ON_ONE_1, ACUITY_PACK_ONE_ON_ONE_4, ACUITY_PACK_ONE_ON_ONE_8, ACUITY_PACK_ONE_ON_ONE_12 } from '@/lib/acuity';
import Link from 'next/link';
 

type TabKey = 'oneOnOne' | 'twoOnOne' | 'threeOnOne' | 'groups' | 'pickup' | 'rentals';

const TABS: Array<{ key: TabKey; label: string }> = [
  { key: 'oneOnOne', label: '1-on-1' },
  { key: 'twoOnOne', label: '2-on-1' },
  { key: 'threeOnOne', label: '3-on-1' },
  { key: 'groups', label: 'Groups' },
  { key: 'pickup', label: 'Private Pick-up' },
  { key: 'rentals', label: 'Field Rentals' },
];

export default function SchedulePage() {
  const [active, setActive] = useState<TabKey>('oneOnOne');

  const renderActive = () => {
    switch (active) {
      case 'oneOnOne':
        return <CoachScheduler appointmentType={OFFERINGS.oneOnOne.appointmentType} />;
      case 'twoOnOne':
        return <CoachScheduler appointmentType={OFFERINGS.twoOnOne.appointmentType} />;
      case 'threeOnOne':
        return <CoachScheduler appointmentType={OFFERINGS.threeOnOne.appointmentType} />;
      case 'groups':
        return <AcuityEmbed appointmentType={OFFERINGS.groups.appointmentType} />;
      case 'pickup':
        return <AcuityEmbed appointmentType={OFFERINGS.pickup.appointmentType} />;
      case 'rentals':
        return <AcuityEmbed appointmentType={OFFERINGS.rentals.appointmentType} />;
      default:
        return null;
    }
  };

  const title = (() => {
    switch (active) {
      case 'oneOnOne':
        return OFFERINGS.oneOnOne.title;
      case 'twoOnOne':
        return OFFERINGS.twoOnOne.title;
      case 'threeOnOne':
        return OFFERINGS.threeOnOne.title;
      case 'groups':
        return OFFERINGS.groups.title;
      case 'pickup':
        return OFFERINGS.pickup.title;
      case 'rentals':
        return OFFERINGS.rentals.title;
    }
  })();

  const description = (() => {
    switch (active) {
      case 'oneOnOne':
        return OFFERINGS.oneOnOne.description;
      case 'twoOnOne':
        return OFFERINGS.twoOnOne.description;
      case 'threeOnOne':
        return OFFERINGS.threeOnOne.description;
      case 'groups':
        return OFFERINGS.groups.description;
      case 'pickup':
        return OFFERINGS.pickup.description;
      case 'rentals':
        return OFFERINGS.rentals.description;
    }
  })();

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-2">Schedule</h1>
      <p className="text-gray-600 mb-6">View availability by offering and coach.</p>

      <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Training program types">
        {TABS.map((t) => (
          <Button
            key={t.key}
            role="tab"
            aria-selected={active === t.key}
            aria-controls={`${t.key}-panel`}
            variant={active === t.key ? 'default' : 'outline'}
            onClick={() => setActive(t.key)}
            className={active === t.key ? 'bg-brand-gold text-brand-black' : 'border-brand-gold text-brand-gold'}
          >
            {t.label}
          </Button>
        ))}
      </div>

      <h2 className="text-2xl font-semibold mb-2">{title}</h2>
      {description ? <p className="text-gray-600 mb-6">{description}</p> : null}

      {active === 'twoOnOne' ? (
        <div className="flex flex-wrap gap-3 mb-6">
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
      ) : null}

      {active === 'oneOnOne' && (ACUITY_PACK_ONE_ON_ONE_1 || ACUITY_PACK_ONE_ON_ONE_4 || ACUITY_PACK_ONE_ON_ONE_8 || ACUITY_PACK_ONE_ON_ONE_12) ? (
        <div className="flex flex-wrap gap-3 mb-6">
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
      ) : null}

      {renderActive()}
    </div>
  );
}


