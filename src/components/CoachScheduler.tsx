'use client';

import { useState } from 'react';
import { COACHES } from '@/lib/acuity';
import { Button } from '@/components/ui/button';
import AcuityEmbed from '@/components/AcuityEmbed';

interface CoachSchedulerProps {
  appointmentType?: string;
}

export default function CoachScheduler({ appointmentType }: CoachSchedulerProps) {
  const [coachIdx, setCoachIdx] = useState(0);
  const coach = COACHES[coachIdx];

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

      <AcuityEmbed appointmentType={appointmentType} calendarId={coach.calendarId} />
    </div>
  );
}


