export interface Coach {
  name: string;
  slug: string; // URL slug like "coach-walmer"
  calendarId?: string; // Acuity calendarID (for API use)
}

export interface OfferingConfig {
  slug: string;
  title: string;
  description?: string;
  appointmentType?: string; // numeric ID or category:XYZ
  coaches?: Coach[];
}

export const ACUITY_BASE_URL = 'https://book-ftylab.as.me/';
export const ACUITY_OWNER_ID = process.env.NEXT_PUBLIC_ACUITY_OWNER_ID || '36478958';

export const COACHES: Coach[] = [
  { name: 'Walmer Martinez', slug: 'coach-walmer', calendarId: process.env.NEXT_PUBLIC_ACUITY_WALMER || '' },
  { name: 'Julio Varela', slug: 'coach-julio', calendarId: process.env.NEXT_PUBLIC_ACUITY_JULIO || '' },
  { name: 'Adrian Rebollar', slug: 'coach-adrian', calendarId: process.env.NEXT_PUBLIC_ACUITY_ADRIAN || '' },
];

export const OFFERINGS: Record<string, OfferingConfig> = {
  oneOnOne: {
    slug: 'one-on-one',
    title: '1-on-1 Training',
    description: 'Private training tailored to the individual. Maximum reps and fully customized coaching.',
    appointmentType: process.env.NEXT_PUBLIC_ACUITY_APPT_ONE_ON_ONE || '',
    coaches: COACHES,
  },
  twoOnOne: {
    slug: 'two-on-one',
    title: '2-on-1 Training',
    description: 'Focused partner training with high reps and detailed feedback.',
    appointmentType: process.env.NEXT_PUBLIC_ACUITY_APPT_TWO_ON_ONE || '',
    coaches: COACHES,
  },
  threeOnOne: {
    slug: 'three-on-one',
    title: '3-on-1 Training',
    description: 'Small unit play (triangles/combos) with individual coaching.',
    appointmentType: process.env.NEXT_PUBLIC_ACUITY_APPT_THREE_ON_ONE || '',
    coaches: COACHES,
  },
  groups: {
    slug: 'groups',
    title: 'Group Sessions',
    description: '3–6 players (60m), 7–10 players (60m), 11+ players (75m).',
    appointmentType: process.env.NEXT_PUBLIC_ACUITY_APPT_GROUPS || '',
    coaches: COACHES,
  },
  pickup: {
    slug: 'pickup',
    title: 'Private Pick-up',
    description: 'Schedule a private pick-up game.',
    appointmentType: process.env.NEXT_PUBLIC_ACUITY_APPT_PICKUP || '',
    coaches: COACHES,
  },
  rentals: {
    slug: 'rentals',
    title: 'Field Rentals',
    description: 'Reserve the facility for team training, events, or private sessions. $200 per hour.',
    appointmentType: process.env.NEXT_PUBLIC_ACUITY_APPT_RENTALS || '',
  },
};

export function buildAcuityUrl(params: { appointmentType?: string; coachSlug?: string; calendarId?: string }) {
  // If we have a coach slug, use the direct URL format
  if (params.coachSlug) {
    const base = `${ACUITY_BASE_URL}${params.coachSlug}`;
    const query = new URLSearchParams();
    query.set('embed', 'true');
    if (params.appointmentType && params.appointmentType.trim().length > 0) {
      query.set('appointmentType', params.appointmentType);
    }
    return `${base}?${query.toString()}`;
  }
  // Fallback to calendarId approach
  const query = new URLSearchParams();
  query.set('embed', 'true');
  if (params.appointmentType && params.appointmentType.trim().length > 0) {
    query.set('appointmentType', params.appointmentType);
  }
  if (params.calendarId && params.calendarId.trim().length > 0) {
    query.set('calendarID', params.calendarId);
  }
  return `${ACUITY_BASE_URL}?${query.toString()}`;
}

// Build a URL for opening the full Acuity calendar in a new tab, filtered by type and coach
export function buildAcuityExternalUrl(params: { appointmentType?: string; coachSlug?: string; calendarId?: string }) {
  // If we have a coach slug, use the direct URL format
  if (params.coachSlug) {
    const base = `${ACUITY_BASE_URL}${params.coachSlug}`;
    const query = new URLSearchParams();
    if (params.appointmentType && params.appointmentType.trim().length > 0) {
      query.set('appointmentType', params.appointmentType);
    }
    return `${base}?${query.toString()}`;
  }
  // Fallback to schedule.php with calendarId
  const base = 'https://app.acuityscheduling.com/schedule.php';
  const query = new URLSearchParams();
  query.set('owner', ACUITY_OWNER_ID);
  if (params.appointmentType && params.appointmentType.trim().length > 0) {
    query.set('appointmentType', params.appointmentType);
  }
  if (params.calendarId && params.calendarId.trim().length > 0) {
    query.set('calendarID', params.calendarId);
    query.set('calendarIds', params.calendarId);
  }
  query.set('ref', 'booking_button');
  return `${base}?${query.toString()}`;
}

// Build a URL intended for embedding the direct date/time grid view
export function buildAcuityEmbedDirectUrl(params: { appointmentType?: string; coachSlug?: string; calendarId?: string }) {
  // If we have a coach slug, use the direct URL format for embedding
  if (params.coachSlug) {
    const base = `${ACUITY_BASE_URL}${params.coachSlug}`;
    const query = new URLSearchParams();
    query.set('embed', 'true');
    if (params.appointmentType && params.appointmentType.trim().length > 0) {
      query.set('appointmentType', params.appointmentType);
    }
    return `${base}?${query.toString()}`;
  }
  // Fallback to schedule.php approach
  const base = 'https://app.acuityscheduling.com/schedule.php';
  const query = new URLSearchParams();
  query.set('owner', ACUITY_OWNER_ID);
  if (params.appointmentType && params.appointmentType.trim().length > 0) {
    query.set('appointmentType', params.appointmentType);
  }
  if (params.calendarId && params.calendarId.trim().length > 0) {
    query.set('calendarID', params.calendarId);
    query.set('calendarIds', params.calendarId);
  }
  query.set('ref', 'embedded_csp');
  return `${base}?${query.toString()}`;
}

// Direct purchase links for packages (provided by Acuity)
// 2-on-1 Packs
export const ACUITY_PACK_TWO_ON_ONE_12 =
  'https://app.acuityscheduling.com/catalog.php?owner=36478958&action=addCart&clear=1&id=2025038';
export const ACUITY_PACK_TWO_ON_ONE_8 =
  'https://app.acuityscheduling.com/catalog.php?owner=36478958&action=addCart&clear=1&id=2025037';

// 1-on-1 Packs (fall back to known catalog links if env is missing)
export const ACUITY_PACK_ONE_ON_ONE_4 =
  process.env.NEXT_PUBLIC_ACUITY_PACK_ONE_ON_ONE_4 ||
  'https://app.acuityscheduling.com/catalog.php?owner=36478958&action=addCart&clear=1&id=2038183';
export const ACUITY_PACK_ONE_ON_ONE_8 =
  process.env.NEXT_PUBLIC_ACUITY_PACK_ONE_ON_ONE_8 ||
  'https://app.acuityscheduling.com/catalog.php?owner=36478958&action=addCart&clear=1&id=2038185';
export const ACUITY_PACK_ONE_ON_ONE_12 =
  process.env.NEXT_PUBLIC_ACUITY_PACK_ONE_ON_ONE_12 ||
  'https://app.acuityscheduling.com/catalog.php?owner=36478958&action=addCart&clear=1&id=2038186';
export const ACUITY_PACK_ONE_ON_ONE_1 = process.env.NEXT_PUBLIC_ACUITY_PACK_ONE_ON_ONE_1 || '';


