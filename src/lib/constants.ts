export const AGENCY_COMMISSION_RATE = 0.2;
export const PAYMENT_TERMS_DAYS = 30;
export const INVOICE_PREFIX = 'INV';

export const niches = [
  'Beauty',
  'Fashion',
  'Fitness & Wellbeing',
  'Food & Drink',
  'Home & Interiors',
  'Tech',
  'Gaming',
  'Travel',
  'Parenting',
  'Money & Finance',
  'Sustainability',
  'Entertainment',
] as const;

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
    { description: 'Creator fees', amount: creatorSpend },
    { description: `Agency commission (${AGENCY_COMMISSION_RATE * 100}%)`, amount: commission },
  ];
}
