'use client';

import { useState } from 'react';
import { COACHES, buildAcuityUrl, buildAcuityExternalUrl } from '@/lib/acuity';
import { Button } from '@/components/ui/button';
import AcuityEmbed from '@/components/AcuityEmbed';
import Link from 'next/link';

interface CoachSchedulerProps {
  appointmentType?: string;
}

export default function CoachScheduler({ appointmentType }: CoachSchedulerProps) {
  const [coachIdx, setCoachIdx] = useState(0);
  const coach = COACHES[coachIdx];
  const externalHref = buildAcuityExternalUrl({ appointmentType, calendarId: coach.calendarId });

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-6">
        {COACHES.map((c, i) => (
          <Button
            key={c.name}
            variant={i === coachIdx ? 'default' : 'outline'}
            onClick={() => setCoachIdx(i)}
            className={i === coachIdx ? 'bg-brand-gold text-brand-black' : 'border-brand-gold text-brand-gold'}
          >
            {c.name}
          </Button>
        ))}
      </div>

      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-medium">Availability for {coach.name}</h3>
        <Button asChild variant="outline" className="border-brand-gold text-brand-gold">
          <Link href={externalHref} target="_blank" rel="noopener noreferrer">
            Open full calendar
          </Link>
        </Button>
      </div>

      <AcuityEmbed appointmentType={appointmentType} calendarId={coach.calendarId} />
    </div>
  );
}


