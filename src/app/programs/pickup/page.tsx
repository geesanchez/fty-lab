'use client';

import AcuityEmbed from '@/components/AcuityEmbed';
import { OFFERINGS } from '@/lib/acuity';

export default function PrivatePickupPage() {
  const config = OFFERINGS.pickup;
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-2">{config.title}</h1>
      <p className="text-gray-600 mb-6">{config.description}</p>
      <AcuityEmbed appointmentType={config.appointmentType} height={900} />
    </div>
  );
}


