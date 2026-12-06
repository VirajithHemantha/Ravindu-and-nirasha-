// Single source of truth for the wedding details shown on the site,
// used by the admin link generator and the WhatsApp message.

export const WEDDING = {
  groomName: 'Ravindu',
  brideName: 'Nirasha',
  groomParents: 'Mr & Mrs K. S. Nandadasa',
  brideParents: 'Mr & Mrs W. D. M. Suraj Roy',

  // ISO date-time of the Holy Mass (used for the countdown)
  dateTimeISO: '2027-01-09T09:00:00+05:30',
  dateLong: 'Saturday, January 9, 2027',
  dateShort: '09 . 01 . 2027',

  church: {
    name: 'St Mary’s Church',
    town: 'Maggona',
    massTime: '9:00 AM',
    mapsUrl: 'https://maps.app.goo.gl/wUg2miz5xLJAr9ih7',
    image: '/venue/church.jpeg',
  },

  reception: {
    name: 'Dutch Gate Hotel',
    address: 'Welipenna Road, Aluthgama',
    startTime: '11:30 AM',
    endTime: '4:00 PM',
    mapsUrl: 'https://maps.app.goo.gl/pP72dtnEvDp4Ltpv9',
    image: '/venue/hotel.jpg',
    mapEmbedUrl: 'https://www.google.com/maps?q=Dutch+Gate+Hotel,+Welipenna+Road,+Aluthgama,+Sri+Lanka&z=15&output=embed',
  },

  rsvpContacts: [
    { name: 'Roy', phone: '077 343 8962', tel: '+94773438962' },
    { name: 'Nandadasa', phone: '076 452 3484', tel: '+94764523484' },
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Guest prefix handling                                               */
/* ------------------------------------------------------------------ */

export const GUEST_PREFIXES = [
  { key: 'mr', label: 'Mr.' },
  { key: 'mrs', label: 'Mrs.' },
  { key: 'miss', label: 'Miss' },
  { key: 'mrmrs', label: 'Mr. & Mrs.' },
  { key: 'family', label: 'Family' },
  { key: 'dear', label: 'Dear' },
] as const;

export type GuestPrefixKey = (typeof GUEST_PREFIXES)[number]['key'];

const isPrefixKey = (value: string | null): value is GuestPrefixKey =>
  !!value && GUEST_PREFIXES.some((p) => p.key === value);

/** Collapse whitespace so "  Sanjaya   Perera " becomes "Sanjaya Perera". */
export const cleanName = (name: string) => name.replace(/\s+/g, ' ').trim();

/**
 * Combine prefix + name into the name shown to the guest.
 * "Dear" is a message-style option: it adds nothing to the name, because
 * the greeting already starts with "Dear".
 */
export function buildDisplayName(prefix: GuestPrefixKey, rawName: string): string {
  const name = cleanName(rawName);
  if (!name) return '';
  switch (prefix) {
    case 'mr':
      return `Mr. ${name}`;
    case 'mrs':
      return `Mrs. ${name}`;
    case 'miss':
      return `Miss ${name}`;
    case 'mrmrs':
      return `Mr. & Mrs. ${name}`;
    case 'family':
      return `${name} and Family`;
    case 'dear':
    default:
      return name;
  }
}

/** Greeting line for the WhatsApp message. Never produces "Dear Dear ...". */
export const buildGreeting = (displayName: string) => `Dear ${displayName} ❤️`;

/** Sentence shown on the invitation website. */
export const buildInviteSentence = (displayName: string) =>
  `We cordially invite ${displayName} to celebrate our special day with us.`;

/**
 * Personalised link: {baseURL}/{guestName}
 * The prefix travels as a short ?p= key so the site can show the full display name.
 * "Dear" is the plain form, so it needs no ?p at all.
 */
export function buildInviteLink(baseUrl: string, prefix: GuestPrefixKey, rawName: string): string {
  const name = cleanName(rawName);
  const base = baseUrl.replace(/\/+$/, '');
  const link = `${base}/${encodeURIComponent(name)}`;
  return prefix === 'dear' ? link : `${link}?p=${prefix}`;
}

/** Read the guest from the current URL. Returns null when no guest is in the link. */
export function getGuestFromUrl(): { name: string; prefix: GuestPrefixKey; displayName: string } | null {
  const segment = window.location.pathname.replace(/^\/+|\/+$/g, '');
  const params = new URLSearchParams(window.location.search);

  let name = '';
  if (segment && segment.toLowerCase() !== 'admin') {
    try {
      name = cleanName(decodeURIComponent(segment));
    } catch {
      name = cleanName(segment);
    }
  }
  // Support the older ?name= links as well
  if (!name) name = cleanName(params.get('name') ?? '');
  if (!name) return null;

  const p = params.get('p');
  const prefix: GuestPrefixKey = isPrefixKey(p) ? p : 'dear';
  return { name, prefix, displayName: buildDisplayName(prefix, name) };
}
