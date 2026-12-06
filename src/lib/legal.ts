export type LegalSection = { heading: string; body: string[] };
export type LegalDoc = {
  slug: string;
  title: string;
  summary: string;
  updated: string;
  sections: LegalSection[];
};

const DRAFT_NOTE =
  'This document is a working template provided for product completeness. It is not legal advice. Have a qualified solicitor review and adapt it to your entity, jurisdiction and commercial terms before relying on it.';

export const legalDocs: LegalDoc[] = [
  {
    slug: 'terms',
    title: 'Terms of service',
    summary: 'The terms on which brands, creators and visitors may use Influence Agency.',
    updated: '2026-12-01',
    sections: [
      { heading: 'About these terms', body: [DRAFT_NOTE] },
      {
        heading: '1. Who we are',
        body: [
          'Influence Agency Ltd ("we", "us") operates an influencer marketing agency and an online campaign platform. These terms apply to every person or organisation using the platform ("you").',
        ],
      },
      {
        heading: '2. Accounts',
        body: [
          'You must provide accurate information when creating an account and keep your credentials secure. You are responsible for activity under your account. We may suspend an account that breaches these terms, misrepresents an audience, or attempts to interfere with the platform.',
        ],
      },
      {
        heading: '3. The service',
        body: [
          'We provide creator sourcing, campaign management, contracting, invoicing and reporting, as described on our services page. The scope of each engagement is set out in the applicable brief, order form or statement of work.',
          'We act as principal when contracting creators on your behalf unless expressly agreed otherwise in writing.',
        ],
      },
      {
        heading: '4. Fees and payment',
        body: [
          'Fees comprise creator fees, agency commission and, where applicable, a monthly plan fee. Commission and creator fees are itemised separately on every invoice.',
          'Our standard payment terms are 30 days from invoice date unless otherwise agreed. Late payment may delay campaign activity and may incur statutory interest.',
          'All amounts are exclusive of VAT, which is charged where applicable.',
        ],
      },
      {
        heading: '5. Campaign approvals and content',
        body: [
          'You are responsible for reviewing and approving content within the agreed review window. Content not reviewed within the window may be approved by default where the campaign schedule requires it.',
          'You warrant that any claims, trademarks, products and materials you supply are accurate and that you hold the rights necessary to use them.',
        ],
      },
      {
        heading: '6. Usage rights',
        body: [
          'Usage rights, whitelisting and paid amplification are licensed only where they are agreed in writing for a stated period and territory. Organic posting rights do not imply paid media rights.',
        ],
      },
      {
        heading: '7. Creator conduct and disclosure',
        body: [
          'Creators are contractually required to disclose paid partnerships prominently and in accordance with applicable advertising rules. We check disclosure at content review, but you remain responsible for the compliance of claims you instruct us to make.',
        ],
      },
      {
        heading: '8. Results and estimates',
        body: [
          'Audience figures, engagement rates and performance ranges are estimates or historical observations. We do not guarantee a particular reach, engagement rate, conversion rate or return on spend.',
        ],
      },
      {
        heading: '9. Intellectual property',
        body: [
          'Each party retains its own intellectual property. Content ownership and licensing are governed by the campaign terms agreed for each engagement.',
        ],
      },
      {
        heading: '10. Liability',
        body: [
          'Nothing in these terms excludes liability that cannot lawfully be excluded. Subject to that, our aggregate liability in connection with an engagement is limited to the fees paid for that engagement, and we are not liable for indirect or consequential loss.',
        ],
      },
      {
        heading: '11. Termination',
        body: [
          'Monthly plans may be cancelled with 30 days notice. Campaigns already contracted with creators must be completed or cancelled on terms agreed with those creators.',
        ],
      },
      {
        heading: '12. Governing law',
        body: ['These terms are governed by the laws of England and Wales, and the courts of England and Wales have exclusive jurisdiction.'],
      },
    ],
  },
  {
    slug: 'privacy',
    title: 'Privacy policy',
    summary: 'What personal data we collect, why, how long we keep it, and your rights.',
    updated: '2026-12-01',
    sections: [
      { heading: 'About this policy', body: [DRAFT_NOTE] },
      {
        heading: '1. Who is responsible for your data',
        body: [
          'Influence Agency Ltd is the data controller for personal data processed through this website and platform. Contact us at the address on our contact page for any privacy request.',
        ],
      },
      {
        heading: '2. What we collect',
        body: [
          'Information you give us: name, work email, company, phone number, campaign brief content, and creator application details such as niche, audience size and rate range.',
          'Account data: authentication identifiers and a hashed password. We never store passwords in plain text.',
          'Payment data: invoicing details and payment status. Card data is handled by our payment processor and is not stored on our servers.',
          'Technical data: IP address, device and browser information, and pages visited, collected through server logs and, where you consent, analytics.',
        ],
      },
      {
        heading: '3. Why we use it',
        body: [
          'To respond to briefs and applications, deliver and administer campaigns, issue invoices and pay creators, meet legal and accounting obligations, prevent fraud, and improve the service. Where consent is required for marketing or non-essential analytics, we ask for it separately.',
        ],
      },
      {
        heading: '4. Lawful bases',
        body: [
          'We rely on performance of a contract (delivering campaigns), legitimate interests (running and improving the business, preventing fraud), legal obligation (tax and accounting records) and consent (optional marketing and analytics).',
        ],
      },
      {
        heading: '5. Who we share it with',
        body: [
          'Creators and brands involved in a campaign receive the information needed to deliver it. We use processors for hosting, email, payments and analytics, under written data processing terms. We do not sell personal data.',
        ],
      },
      {
        heading: '6. International transfers',
        body: [
          'Where a processor is outside the UK, transfers are protected by an adequacy decision or the UK International Data Transfer Addendum.',
        ],
      },
      {
        heading: '7. How long we keep it',
        body: [
          'Enquiries that do not become engagements are deleted within 24 months. Contract, invoice and tax records are kept for six years. Creator applications that are declined are kept for 12 months unless you ask us to delete them sooner.',
        ],
      },
      {
        heading: '8. Your rights',
        body: [
          'You have the right to access, correct, delete, restrict or object to processing of your personal data, and to data portability. You can withdraw consent at any time. You may complain to the Information Commissioner\'s Office (ico.org.uk).',
        ],
      },
      {
        heading: '9. Cookies',
        body: ['We use strictly necessary cookies for sign-in and security. Non-essential analytics cookies are only set with your consent. See our cookie policy.'],
      },
    ],
  },
  {
    slug: 'cookies',
    title: 'Cookie policy',
    summary: 'The cookies this site sets, what they do, and how to control them.',
    updated: '2026-12-01',
    sections: [
      { heading: 'About this policy', body: [DRAFT_NOTE] },
      {
        heading: '1. What cookies are',
        body: [
          'Cookies are small text files stored by your browser. We also use similar technologies such as local storage for session management.',
        ],
      },
      {
        heading: '2. Cookies we set',
        body: [
          'Strictly necessary: session and authentication cookies (for example the NextAuth session token) that keep you signed in and protect forms against cross-site request forgery. These cannot be switched off without breaking the service.',
          'Analytics (optional): aggregate page-view measurement, set only after you consent. No advertising or cross-site tracking cookies are set by default.',
        ],
      },
      {
        heading: '3. Third parties',
        body: [
          'Where we enable optional analytics, the provider may set its own cookies under its own policy. Payment flows may set fraud-prevention cookies from our payment processor.',
        ],
      },
      {
        heading: '4. Managing cookies',
        body: [
          'You can clear or block cookies in your browser settings. Blocking strictly necessary cookies will prevent sign-in and checkout from working.',
        ],
      },
    ],
  },
  {
    slug: 'creator-terms',
    title: 'Creator terms',
    summary: 'The terms that apply when you join the roster or accept a campaign.',
    updated: '2026-12-01',
    sections: [
      { heading: 'About these terms', body: [DRAFT_NOTE] },
      {
        heading: '1. Joining the roster',
        body: [
          'Listing is free and non-exclusive unless a separate exclusivity term is agreed in writing. We review applications against audience authenticity, content quality and brand fit, and may decline or remove a listing.',
        ],
      },
      {
        heading: '2. Accurate audience data',
        body: [
          'You must not purchase followers, engagement or views, and must not misrepresent audience size, geography or engagement. If we find inflated metrics, the listing is removed and outstanding campaign obligations may be cancelled.',
        ],
      },
      {
        heading: '3. Rates and payment',
        body: [
          'You set a rate range. We negotiate within that range and will not agree a fee below your floor without your agreement.',
          'Commission is charged to the brand and is not deducted from your fee. Payment is made within 30 days of the deliverable being approved, subject to valid invoicing details.',
        ],
      },
      {
        heading: '4. Content and disclosure',
        body: [
          'You retain creative control within the agreed brief, and you may decline a brief. You must disclose paid partnerships prominently in accordance with applicable advertising rules and the wording in the campaign contract.',
          'You must not make claims you cannot substantiate, even where a brand asks you to.',
        ],
      },
      {
        heading: '5. Usage rights',
        body: [
          'Usage rights are granted only as specified in the campaign contract, with a stated period and territory. Paid amplification and whitelisting must be agreed in writing and priced separately.',
        ],
      },
      {
        heading: '6. Exclusivity and conflicts',
        body: [
          'Any category exclusivity must be agreed in writing, time-limited, and reflected in your fee. Existing brand relationships must be disclosed before acceptance.',
        ],
      },
      {
        heading: '7. Leaving the roster',
        body: [
          'You can leave at any time by written notice. Campaigns already contracted must be completed or cancelled on agreed terms.',
        ],
      },
    ],
  },
  {
    slug: 'disclosure',
    title: 'Advertising disclosure policy',
    summary: 'How paid and gifted partnerships must be disclosed across every campaign.',
    updated: '2026-12-01',
    sections: [
      { heading: 'About this policy', body: [DRAFT_NOTE] },
      {
        heading: '1. Principle',
        body: [
          'Every audience must be able to tell, without effort, that a post is advertising. Disclosure must be prominent, unambiguous and visible before any "read more" cut-off.',
        ],
      },
      {
        heading: '2. Required wording',
        body: [
          'Use "Ad" or "#ad" for paid partnerships. Use "Gifted" only where no payment or content control exists, and still make it prominent. Do not use "#sp", "#collab" or "#partner" as the only disclosure.',
        ],
      },
      {
        heading: '3. Placement',
        body: [
          'In the first two lines of a caption, on the image itself where the format hides captions, and spoken or on-screen in video within the first few seconds. Do not bury disclosure in a block of hashtags.',
        ],
      },
      {
        heading: '4. Platform tools',
        body: [
          'Platform paid-partnership labels are helpful but not sufficient on their own. State the relationship in the content as well.',
        ],
      },
      {
        heading: '5. Enforcement',
        body: [
          'Disclosure is checked at content review. Content that is not compliant will not be approved for publication, and repeated failures may end a creator\'s listing or a brand engagement.',
        ],
      },
    ],
  },
];

export function getLegalDoc(slug: string) {
  return legalDocs.find((d) => d.slug === slug);
}
