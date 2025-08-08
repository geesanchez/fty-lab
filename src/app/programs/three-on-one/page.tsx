'use client';

import { OFFERINGS } from '@/lib/acuity';
import CoachScheduler from '@/components/CoachScheduler';

export default function ThreeOnOnePage() {
  const config = OFFERINGS.threeOnOne;
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-2">{config.title}</h1>
      <p className="text-gray-600 mb-6">{config.description}</p>
      <CoachScheduler appointmentType={config.appointmentType} />
    </div>
  );
}


