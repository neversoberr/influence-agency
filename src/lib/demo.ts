/**
 * Demo workspace data used when no database is connected, so product screens are
 * explorable in a preview. All figures are illustrative.
 * Codes use the GZ_ convention from the design language.
 */

export const demoCampaigns = [
  {
    id: 'cmp-0412',
    code: 'GZ_0412',
    title: 'Summer SPF launch',
    channel: 'Beauty · Instagram + TikTok',
    status: 'ACTIVE',
    budget: 8400,
    date: '2026-03-14',
    creators: ['MARA OKAFOR', 'PRIYA RAMAN', 'ROSA BERG'],
    deliverables: 6,
    completed: 4,
  },
  {
    id: 'cmp-0418',
    code: 'GZ_0418',
    title: 'Protein range awareness',
    channel: 'Fitness · YouTube',
    status: 'DRAFT',
    budget: 5200,
    date: '2026-04-02',
    creators: ['PRIYA RAMAN', 'KOFI MENSAH'],
    deliverables: 3,
    completed: 0,
  },
  {
    id: 'cmp-0421',
    code: 'GZ_0421',
    title: 'Q2 UGC ad library',
    channel: 'Fashion · TikTok',
    status: 'ACTIVE',
    budget: 6100,
    date: '2026-04-18',
    creators: ['THEO VANCE', 'JULES TAM'],
    deliverables: 8,
    completed: 3,
  },
  {
    id: 'cmp-0399',
    code: 'GZ_0399',
    title: 'Home refresh partnership',
    channel: 'Home · Instagram + Pinterest',
    status: 'COMPLETED',
    budget: 3900,
    date: '2026-01-24',
    creators: ['BEA LINDQVIST'],
    deliverables: 4,
    completed: 4,
  },
];

export const demoDeliverables = [
  { id: 'd1', code: 'GZ_D01', campaign: 'Summer SPF launch', creator: 'MARA OKAFOR', platform: 'Instagram', type: 'Reel', status: 'APPROVED', dueDate: '2026-03-18' },
  { id: 'd2', code: 'GZ_D02', campaign: 'Summer SPF launch', creator: 'PRIYA RAMAN', platform: 'TikTok', type: 'Tutorial', status: 'SUBMITTED', dueDate: '2026-03-19' },
  { id: 'd3', code: 'GZ_D03', campaign: 'Protein range awareness', creator: 'KOFI MENSAH', platform: 'YouTube', type: 'Integration', status: 'PENDING', dueDate: '2026-04-10' },
  { id: 'd4', code: 'GZ_D04', campaign: 'Q2 UGC ad library', creator: 'THEO VANCE', platform: 'Instagram', type: 'Carousel', status: 'APPROVED', dueDate: '2026-04-14' },
  { id: 'd5', code: 'GZ_D05', campaign: 'Q2 UGC ad library', creator: 'JULES TAM', platform: 'TikTok', type: 'Spark Ad cut', status: 'REVISION_REQUESTED', dueDate: '2026-04-16' },
  { id: 'd6', code: 'GZ_D06', campaign: 'Home refresh partnership', creator: 'BEA LINDQVIST', platform: 'Pinterest', type: 'Idea pin', status: 'APPROVED', dueDate: '2026-02-02' },
];

export const demoInvoices = [
  { id: 'i1', code: 'GZ_INV_1042', campaign: 'Summer SPF launch', status: 'SENT', creatorFees: 6720, commission: 1344, plan: 499, total: 8563, dueDate: '2026-04-13' },
  { id: 'i2', code: 'GZ_INV_1039', campaign: 'Home refresh partnership', status: 'PAID', creatorFees: 3120, commission: 624, plan: 499, total: 4243, dueDate: '2026-02-23' },
  { id: 'i3', code: 'GZ_INV_1031', campaign: 'Q1 gifting programme', status: 'PAID', creatorFees: 4880, commission: 976, plan: 499, total: 6355, dueDate: '2025-12-01' },
  { id: 'i4', code: 'GZ_INV_1044', campaign: 'Q2 UGC ad library', status: 'DRAFT', creatorFees: 4880, commission: 976, plan: 499, total: 6355, dueDate: '2026-05-02' },
];

export const demoPayouts = [
  { id: 'p1', code: 'GZ_PAY_01', campaign: 'Summer SPF launch', amount: 2240, status: 'COMPLETED', paidAt: '2026-03-30' },
  { id: 'p2', code: 'GZ_PAY_02', campaign: 'Q2 UGC ad library', amount: 1710, status: 'PENDING', paidAt: null },
  { id: 'p3', code: 'GZ_PAY_03', campaign: 'Q1 gifting programme', amount: 1280, status: 'COMPLETED', paidAt: '2025-12-10' },
];

export const demoBriefs = [
  { id: 'r1', code: 'GZ_R01', name: 'Jordan Lee', email: 'jordan@nocturne.example', company: 'NOCTURNE', budget: 9000, platforms: ['Instagram', 'TikTok'], status: 'NEW', createdAt: '2026-03-01' },
  { id: 'r2', code: 'GZ_R02', name: 'Sasha Ivanova', email: 'sasha@fieldwork.example', company: 'FIELDWORK', budget: 5200, platforms: ['YouTube'], status: 'REVIEWING', createdAt: '2026-02-27' },
  { id: 'r3', code: 'GZ_R03', name: 'Chris Doyle', email: 'chris@arca.example', company: 'ARCA', budget: 15000, platforms: ['TikTok', 'Instagram', 'YouTube'], status: 'SENT', createdAt: '2026-02-24' },
  { id: 'r4', code: 'GZ_R04', name: 'Amara Nwosu', email: 'amara@studio8.example', company: 'STUDIO 8', budget: 3000, platforms: ['Instagram'], status: 'WON', createdAt: '2026-02-19' },
];

export const demoApplications = [
  { id: 'a1', code: 'GZ_A01', name: 'IFX', niche: 'Tech', platforms: ['YouTube', 'Instagram'], audience: 128000, engagement: 4.6, status: 'PENDING' },
  { id: 'a2', code: 'GZ_A02', name: 'ROB K', niche: 'Gaming', platforms: ['Twitch', 'TikTok'], audience: 214000, engagement: 6.9, status: 'PENDING' },
  { id: 'a3', code: 'GZ_A03', name: 'HANA', niche: 'Beauty', platforms: ['Instagram'], audience: 46000, engagement: 5.4, status: 'APPROVED' },
];
