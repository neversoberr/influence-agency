export const AGENCY_COMMISSION_RATE = 0.2;
export const PAYMENT_TERMS_DAYS = 30;
export const INVOICE_PREFIX = 'INV';

export const genres = [
  'Hard Techno',
  'Acid',
  'Electro',
  'Breakbeat',
  'Jungle',
  'Dub Techno',
  'Industrial',
  'Ambient',
  'Hyperpop',
  'Bass',
  'Trance',
  'Experimental',
] as const;

/** Retained alias while legacy dashboard code catches up. */
export const niches = genres;

export const platformLabels: Record<string, string> = {
  INSTAGRAM: 'Instagram',
  TIKTOK: 'TikTok',
  YOUTUBE: 'YouTube',
  TWITTER: 'X',
  FACEBOOK: 'Facebook',
  LINKEDIN: 'LinkedIn',
  SNAPCHAT: 'Snapchat',
};

export function commissionFor(creatorSpend: number) {
  return Math.round(creatorSpend * AGENCY_COMMISSION_RATE * 100) / 100;
}

export function lineItemsFor(creatorSpend: number) {
  const commission = commissionFor(creatorSpend);
  return [
    { description: 'Artist fees', amount: creatorSpend },
    { description: `Agency commission (${AGENCY_COMMISSION_RATE * 100}%)`, amount: commission },
  ];
}
