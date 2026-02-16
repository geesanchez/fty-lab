'use client';

import Script from 'next/script';
import { buildAcuityUrl, buildAcuityEmbedDirectUrl } from '@/lib/acuity';

interface AcuityEmbedProps {
  appointmentType?: string;
  coachSlug?: string;
  calendarId?: string;
  height?: number;
}

export default function AcuityEmbed({ appointmentType, coachSlug, calendarId, height = 900 }: AcuityEmbedProps) {
  // Use coach slug for direct URLs, fall back to calendarId
  const src = buildAcuityEmbedDirectUrl({ appointmentType, coachSlug, calendarId }) || buildAcuityUrl({ appointmentType, coachSlug, calendarId });
  return (
    <div className="w-full relative">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <p className="text-gray-400 text-sm">Loading scheduler...</p>
      </div>
      <Script src="https://embed.acuityscheduling.com/js/embed.js" strategy="lazyOnload" />
      <iframe
        key={src}
        src={src}
        title="Acuity Scheduling"
        width="100%"
        height={height}
        frameBorder="0"
        className="rounded-lg border relative z-10 bg-white"
      />
    </div>
  );
}


