'use client';

import AcuityEmbed from '@/components/AcuityEmbed';
import { OFFERINGS } from '@/lib/acuity';

export default function GroupsPage() {
  const config = OFFERINGS.groups;
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-2">{config.title}</h1>
      <p className="text-gray-600 mb-4">{config.description}</p>
      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <p className="font-semibold text-gray-800 mb-2">Pricing:</p>
        <ul className="text-gray-600 space-y-1">
          <li><span className="font-medium">3–6 players:</span> $40/player, 1 hour</li>
          <li><span className="font-medium">7–10 players:</span> $30/player, 1 hour</li>
          <li><span className="font-medium">11+ players:</span> $25/player, 1 hr 15 min</li>
        </ul>
      </div>
      <AcuityEmbed appointmentType={config.appointmentType} height={900} />
    </div>
  );
}


