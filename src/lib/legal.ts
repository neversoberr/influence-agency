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
    summary: 'The terms on which brands, creators and visitors may use GATEZERO.',
    updated: '2026-12-01',
    sections: [
      { heading: 'About these terms', body: [DRAFT_NOTE] },
      {
        heading: '1. Who we are',
        body: [
          'GATEZERO Ltd ("GATEZERO", "we", "us") operates an influencer marketing agency and creator campaign platform. These terms apply to every person or organisation using the platform or the desk ("you").',
        ],
      },
      {
        heading: '2. Accounts',
        body: [
          'You must provide accurate information when creating an account and keep your credentials secure. You are responsible for activity under your account. We may suspend an account that breaches these terms, misrepresents a creator\'s audience, or interferes with the platform.',
        ],
      },
      {
        heading: '3. The service',
        body: [
          'We provide creator sourcing, campaign management, UGC production, paid amplification, measurement and compliance support, as described on our services page. The scope of each engagement is set out in the applicable brief confirmation, statement of work or master agreement.',
          'We act as principal when contracting creators on your behalf unless expressly agreed otherwise in writing. This means you contract with GATEZERO, and we contract each creator.',
        ],
      },
      {
        heading: '4. Fees, commission and payment',
        body: [
          'Fees comprise creator fees, usage and amplification costs, agency commission and, where applicable, a monthly plan fee. Each line is itemised separately on every invoice.',
          'Commission is charged to the brand. It is never deducted from a creator fee.',
          'Our standard payment terms are 30 days from invoice date unless otherwise agreed. Late payment may delay creator payment and may incur statutory interest.',
          'All amounts are exclusive of VAT, which is charged where applicable.',
        ],
      },
      {
        heading: '5. Confirmation, holds and cancellation',
        body: [
          'A creator is held, not booked, until a signed contract and any agreed deposit are in place. Holds expire automatically at the stated date unless extended in writing.',
          'Cancellation terms, including any deposit treatment and costs already incurred, are set out in the campaign contract for each engagement.',
        ],
      },
      {
        heading: '6. Content, footage and approvals',
        body: [
          'You are responsible for approving campaign content within the agreed review window. Content not reviewed within the window may be approved by default where the schedule requires it.',
          'You warrant that any claims, trademarks, products and materials you supply are accurate and that you hold the rights necessary to use them.',
        ],
      },
      {
        heading: '7. Usage, sync and exclusivity rights',
        body: [
          'Usage, whitelisting and paid amplification rights are licensed only where agreed in writing, for a stated period and territory. An organic post does not grant paid media rights.',
          'Category exclusivity must be agreed in writing, time-limited, and reflected in the creator fee.',
        ],
      },
      {
        heading: '8. Conduct and safety',
        body: [
          'We may decline or end an engagement where a creator or brand behaves in a way that puts staff, creators or audiences at risk, including harassment, discrimination or brand-unsafe content.',
        ],
      },
      {
        heading: '9. Liability',
        body: [
          'Our liability for any engagement is limited to the total fees paid for that engagement, except where the law does not permit such a limit. We are not liable for indirect or consequential loss.',
        ],
      },
      {
        heading: '10. Governing law',
        body: ['These terms are governed by the laws of England and Wales, and the courts of England and Wales have exclusive jurisdiction.'],
      },
      {
        heading: '11. Contact',
        body: ['Questions about these terms: campaigns@gatezero.co.'],
      },
    ],
  },
  {
    slug: 'privacy',
    title: 'Privacy policy',
    summary: 'What personal data we collect from brands, creators and visitors, and how we use it.',
    updated: '2026-12-01',
    sections: [
      { heading: 'About this policy', body: [DRAFT_NOTE] },
      {
        heading: '1. Data we collect',
        body: [
          'Campaign briefs: your name, email, organisation, campaign details, budget range, and the message you send.',
          'Creator applications: name, contact email, city, niche, platform handles, audience figures, rate range and the link you submit.',
          'Accounts: name, email, hashed password, role, and activity within the workspace.',
          'Technical: IP address, browser and device information, and pages visited, collected through server logs and analytics.',
        ],
      },
      {
        heading: '2. Why we use it',
        body: [
          'To respond to briefs, build shortlists, issue contracts and invoices, pay creators, run campaigns, prevent fraud, and meet legal and accounting obligations.',
          'Where we rely on legitimate interests for analytics or marketing, you can object at any time.',
        ],
      },
      {
        heading: '3. Who we share it with',
        body: [
          'Creators and their representatives, where necessary to progress a campaign you have briefed.',
          'Brands, where you are a creator and a campaign requires it.',
          'Service providers who process data on our behalf under contract: hosting, payments, email and analytics.',
          'Professional advisers, and authorities where legally required.',
        ],
      },
      {
        heading: '4. Retention',
        body: [
          'Briefs that do not become campaigns are deleted after 24 months. Contract, invoice and payment records are kept for six years to meet accounting requirements. Applications that are declined are deleted after 12 months unless you ask us to keep them.',
        ],
      },
      {
        heading: '5. Your rights',
        body: [
          'You can request access, correction, deletion, restriction or portability of your data, and you can object to processing. Email info@gatezero.co and we will respond within one month.',
          'You can complain to the Information Commissioner\'s Office (ico.org.uk) if you are unhappy with our response.',
        ],
      },
      {
        heading: '6. International transfers',
        body: [
          'Where a processor is outside the UK, we use appropriate safeguards such as the UK International Data Transfer Addendum or standard contractual clauses.',
        ],
      },
      {
        heading: '7. Security',
        body: [
          'We use encryption in transit, access controls, hashed credentials and least-privilege access. No system is completely secure, and we will notify you and the regulator of a breach where the law requires it.',
        ],
      },
    ],
  },
  {
    slug: 'cookies',
    title: 'Cookie policy',
    summary: 'What cookies the platform sets, what they do, and how to control them.',
    updated: '2026-12-01',
    sections: [
      { heading: 'About this policy', body: [DRAFT_NOTE] },
      {
        heading: '1. Strictly necessary',
        body: [
          'Session and authentication cookies keep you signed in and protect forms against cross-site request forgery. These cannot be switched off without breaking sign-in.',
        ],
      },
      {
        heading: '2. Functional',
        body: ['Preference cookies remember choices such as your last roster filter. They are not used for advertising.'],
      },
      {
        heading: '3. Analytics',
        body: [
          'We use aggregated analytics to understand which pages are used and where the booking flow fails. Where required, these are only set after consent.',
        ],
      },
      {
        heading: '4. Marketing',
        body: ['We do not set third-party advertising cookies on this site. Where campaign tracking is used, it is disclosed in the campaign contract.'],
      },
      {
        heading: '5. Managing cookies',
        body: [
          'You can clear or block cookies in your browser settings. Blocking strictly necessary cookies will prevent sign-in and booking forms from working.',
        ],
      },
    ],
  },
  {
    slug: 'creator-terms',
    title: 'Creator terms',
    summary: 'The terms that apply when you apply to the roster or accept a campaign.',
    updated: '2026-12-01',
    sections: [
      { heading: 'About these terms', body: [DRAFT_NOTE] },
      {
        heading: '1. Joining the roster',
        body: [
          'Listing is free and non-exclusive unless a separate exclusivity term is agreed in writing. We review applications on audience authenticity, content quality, past campaign reliability and brand safety, and may decline or remove a listing.',
        ],
      },
      {
        heading: '2. Accurate audience data',
        body: [
          'You must not purchase followers, engagement or views, and must not misrepresent audience size, geography or engagement. If we find inflated figures, the listing is removed and outstanding campaign obligations may be cancelled.',
          'We may ask for platform or campaign data to verify a claim. Refusal to provide it is normally treated as a decline.',
        ],
      },
      {
        heading: '3. Fees and payment',
        body: [
          'You set a rate range and a floor. We negotiate within that range and will not agree a rate below your floor without your written agreement.',
          'Commission is charged to the brand and is not deducted from your fee. Your quoted rate is what you are paid.',
          'Payment is made within 30 days of content approval, subject to valid invoicing details being supplied.',
        ],
      },
      {
        heading: '4. Acceptance, holds and cancellation',
        body: [
          'We will not confirm a campaign on your behalf without your approval of the fee, deliverables, usage rights and exclusivity. A confirmed campaign is contractually binding once signed.',
          'If you cancel a confirmed campaign outside the agreed terms, the cancellation fee in the contract applies and future campaigns may be affected.',
        ],
      },
      {
        heading: '5. Delivery and conduct',
        body: [
          'You are expected to deliver the agreed formats and counts by the agreed dates, and to meet the brand-safety and disclosure requirements in the contract.',
          'Harassment, discrimination, undisclosed promotion or brand-unsafe content will end the engagement.',
        ],
      },
      {
        heading: '6. Content and disclosure',
        body: [
          'You retain creative control within an agreed brief and may decline a brief. Where content is paid promotion, you must disclose it prominently in line with our advertising disclosure policy.',
          'You must not make claims you cannot substantiate, even where a brand asks you to.',
        ],
      },
      {
        heading: '7. Usage, sync and exclusivity',
        body: [
          'Usage and whitelisting rights are granted only as specified in the campaign contract, with a stated period and territory. An organic post does not grant paid media rights by default.',
          'Any exclusivity or radius clause must be agreed in writing, time-limited, and reflected in your fee.',
        ],
      },
      {
        heading: '8. Leaving the roster',
        body: [
          'You can leave at any time by written notice. Campaigns already contracted must be completed or cancelled on the agreed terms.',
        ],
      },
    ],
  },
  {
    slug: 'disclosure',
    title: 'Advertising disclosure policy',
    summary: 'How paid, gifted and sponsored partnerships must be disclosed across every campaign.',
    updated: '2026-12-01',
    sections: [
      { heading: 'About this policy', body: [DRAFT_NOTE] },
      {
        heading: '1. Principle',
        body: [
          'Every audience must be able to tell, without effort, that content is advertising. Disclosure must be prominent, unambiguous and visible before any "read more" cut-off.',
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
        heading: '4. Gifted and seeded product',
        body: [
          'Gifted and seeded product still requires clear disclosure where there is any expectation of content, and must not be presented as an independent recommendation.',
        ],
      },
      {
        heading: '5. Platform tools',
        body: [
          'Platform paid-partnership labels are helpful but not sufficient on their own. State the relationship in the content as well.',
        ],
      },
      {
        heading: '6. Enforcement',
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
