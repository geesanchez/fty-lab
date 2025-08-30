'use client';

import Script from 'next/script';
import { buildAcuityUrl, buildAcuityEmbedDirectUrl } from '@/lib/acuity';

interface AcuityEmbedProps {
  appointmentType?: string;
  calendarId?: string;
  height?: number;
}

export default function AcuityEmbed({ appointmentType, calendarId, height = 900 }: AcuityEmbedProps) {
  // Use the direct grid when possible (appointmentType+calendarId)
  const src = buildAcuityEmbedDirectUrl({ appointmentType, calendarId }) || buildAcuityUrl({ appointmentType, calendarId });
  return (
    <div className="w-full">
      <Script src="https://embed.acuityscheduling.com/js/embed.js" strategy="lazyOnload" />
      <iframe
        key={src}
        src={src}
        title="Acuity Scheduling"
        width="100%"
        height={height}
        frameBorder="0"
        className="rounded-lg border"
      />
    </div>
  );
}


