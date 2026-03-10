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
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none gap-4 p-8">
        <div className="relative w-10 h-10">
          <div className="absolute inset-0 rounded-full border-2 border-gray-200" />
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-brand-gold animate-spin" />
        </div>
        <p className="text-gray-400 text-sm">Loading scheduler...</p>
        {/* Skeleton placeholder */}
        <div className="w-full max-w-md space-y-4 mt-4">
          <div className="h-8 bg-gray-100 rounded animate-pulse w-3/4 mx-auto" />
          <div className="h-10 bg-gray-100 rounded animate-pulse" />
          <div className="h-10 bg-gray-100 rounded animate-pulse" />
          <div className="grid grid-cols-3 gap-2">
            <div className="h-16 bg-gray-100 rounded animate-pulse" />
            <div className="h-16 bg-gray-100 rounded animate-pulse" />
            <div className="h-16 bg-gray-100 rounded animate-pulse" />
          </div>
        </div>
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


