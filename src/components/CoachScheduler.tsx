'use client';

import { useState } from 'react';
import { COACHES, buildAcuityExternalUrl } from '@/lib/acuity';
import { Button } from '@/components/ui/button';
import AcuityEmbed from '@/components/AcuityEmbed';
import Link from 'next/link';

interface CoachSchedulerProps {
  appointmentType?: string;
}

export default function CoachScheduler({ appointmentType }: CoachSchedulerProps) {
  const [coachIdx, setCoachIdx] = useState(0);
  const coach = COACHES[coachIdx];
  const externalHref = buildAcuityExternalUrl({ appointmentType, coachSlug: coach.slug });

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-6">
        {COACHES.map((c, i) => (
          <Button
            key={c.name}
            variant={i === coachIdx ? 'default' : 'outline'}
            onClick={() => setCoachIdx(i)}
            className={i === coachIdx ? 'bg-brand-gold text-brand-black' : 'border-brand-gold text-brand-gold-accessible'}
          >
            {c.name}
          </Button>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
        <h3 className="text-lg font-medium">Availability for {coach.name}</h3>
        <Button asChild variant="outline" className="border-brand-gold text-brand-gold-accessible">
          <Link href={externalHref} target="_blank" rel="noopener noreferrer">
            Open full calendar
          </Link>
        </Button>
      </div>

      <AcuityEmbed appointmentType={appointmentType} coachSlug={coach.slug} />
    </div>
  );
}


