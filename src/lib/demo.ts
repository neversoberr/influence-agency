/**
 * Demo workspace data used when no database is connected, so the product
 * screens are explorable in a preview deployment. All figures are illustrative.
 */

export const demoCampaigns = [
  {
    id: 'cmp-spring-launch',
    title: 'Spring launch — 6 creators',
    brand: 'Sample Brand Co.',
    status: 'ACTIVE',
    budget: 24000,
    currency: 'GBP',
    startDate: '2026-03-02',
    endDate: '2026-04-12',
    deliverables: 18,
    approved: 11,
    creators: ['Maya Rodriguez', 'Jonas Keller', 'Priya Shah', 'Theo Bennett', 'Aisha Noor', 'Sam Okafor'],
  },
  {
    id: 'cmp-summer-collection',
    title: 'Summer collection teaser',
    brand: 'Sample Brand Co.',
    status: 'DRAFT',
    budget: 12000,
    currency: 'GBP',
    startDate: '2026-05-06',
    endDate: '2026-06-01',
    deliverables: 6,
    approved: 0,
    creators: ['Lena Fischer', 'Marcus Hale'],
  },
  {
    id: 'cmp-always-on',
    title: 'Always-on creator programme',
    brand: 'Sample Brand Co.',
    status: 'ACTIVE',
    budget: 8000,
    currency: 'GBP',
    startDate: '2026-01-06',
    endDate: '2026-12-20',
    deliverables: 12,
    approved: 7,
    creators: ['Ruby Chen', 'Tom Whitfield', 'Diego Santos'],
  },
  {
    id: 'cmp-autumn-close',
    title: 'Autumn retention push',
    brand: 'Sample Brand Co.',
    status: 'COMPLETED',
    budget: 18000,
    currency: 'GBP',
    startDate: '2025-09-01',
    endDate: '2025-10-15',
    deliverables: 14,
    approved: 14,
    creators: ['Nadia Petrova', 'Maya Rodriguez'],
  },
];

export const demoDeliverables = [
  { id: 'd1', campaign: 'Spring launch — 6 creators', creator: 'Maya Rodriguez', platform: 'Instagram', type: 'Reel', status: 'APPROVED', dueDate: '2026-03-08' },
  { id: 'd2', campaign: 'Spring launch — 6 creators', creator: 'Jonas Keller', platform: 'TikTok', type: 'In-feed video', status: 'SUBMITTED', dueDate: '2026-03-10' },
  { id: 'd3', campaign: 'Spring launch — 6 creators', creator: 'Priya Shah', platform: 'YouTube', type: 'Dedicated review', status: 'APPROVED', dueDate: '2026-03-14' },
  { id: 'd4', campaign: 'Always-on creator programme', creator: 'Ruby Chen', platform: 'Instagram', type: 'Carousel', status: 'PENDING', dueDate: '2026-03-20' },
  { id: 'd5', campaign: 'Always-on creator programme', creator: 'Tom Whitfield', platform: 'YouTube', type: 'Shorts', status: 'REVISION_REQUESTED', dueDate: '2026-03-22' },
  { id: 'd6', campaign: 'Spring launch — 6 creators', creator: 'Sam Okafor', platform: 'Twitch', type: 'Stream segment', status: 'APPROVED', dueDate: '2026-03-26' },
];

export const demoInvoices = [
  { id: 'i1', number: 'INV-1042', campaign: 'Spring launch — 6 creators', status: 'SENT', creatorFees: 12000, commission: 2400, plan: 499, total: 14899, dueDate: '2026-04-11' },
  { id: 'i2', number: 'INV-1039', campaign: 'Always-on creator programme', status: 'PAID', creatorFees: 4000, commission: 800, plan: 499, total: 5299, dueDate: '2026-03-05' },
  { id: 'i3', number: 'INV-1031', campaign: 'Autumn retention push', status: 'PAID', creatorFees: 9000, commission: 1800, plan: 499, total: 11299, dueDate: '2025-11-01' },
  { id: 'i4', number: 'INV-1044', campaign: 'Summer collection teaser', status: 'DRAFT', creatorFees: 6000, commission: 1200, plan: 499, total: 7699, dueDate: '2026-05-31' },
];

export const demoPayouts = [
  { id: 'p1', campaign: 'Spring launch — 6 creators', amount: 1800, status: 'COMPLETED', paidAt: '2026-03-18' },
  { id: 'p2', campaign: 'Always-on creator programme', amount: 1400, status: 'PENDING', paidAt: null },
  { id: 'p3', campaign: 'Autumn retention push', amount: 3200, status: 'COMPLETED', paidAt: '2025-10-29' },
];

export const demoBriefs = [
  { id: 'b1', name: 'Jordan Lee', email: 'jordan@northwind.example', company: 'Northwind', budget: 15000, platforms: ['Instagram', 'TikTok'], status: 'NEW', createdAt: '2026-03-01' },
  { id: 'b2', name: 'Sasha Ivanova', email: 'sasha@lumen.example', company: 'Lumen Studio', budget: 7500, platforms: ['YouTube'], status: 'REVIEWING', createdAt: '2026-02-27' },
  { id: 'b3', name: 'Chris Doyle', email: 'chris@kite.example', company: 'Kite', budget: 30000, platforms: ['TikTok', 'Instagram', 'YouTube'], status: 'SENT', createdAt: '2026-02-24' },
  { id: 'b4', name: 'Amara Nwosu', email: 'amara@ardent.example', company: 'Ardent', budget: 3000, platforms: ['Instagram'], status: 'WON', createdAt: '2026-02-19' },
];

export const demoApplications = [
  { id: 'a1', name: 'Ify Adeyemi', niche: 'Beauty', platforms: ['Instagram', 'TikTok'], audience: 88000, engagement: 4.6, status: 'PENDING' },
  { id: 'a2', name: 'Rob Kaczmarek', niche: 'Gaming', platforms: ['Twitch'], audience: 240000, engagement: 6.9, status: 'PENDING' },
  { id: 'a3', name: 'Hana Suzuki', niche: 'Travel', platforms: ['Instagram', 'YouTube'], audience: 152000, engagement: 3.4, status: 'APPROVED' },
];
