'use client';

import AcuityEmbed from '@/components/AcuityEmbed';
import { OFFERINGS } from '@/lib/acuity';

export default function RentalsPage() {
  const config = OFFERINGS.rentals;
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-1">{config.title}</h1>
      <div className="text-4xl font-bold text-brand-gold mb-2">$250<span className="text-lg text-gray-500"> /hour</span></div>
      <p className="text-gray-600 mb-6">{config.description}</p>
      <AcuityEmbed appointmentType={config.appointmentType} height={900} />
    </div>
  );
}


