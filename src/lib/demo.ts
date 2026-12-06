/**
 * Demo workspace data used when no database is connected, so product screens are
 * explorable in a preview. All figures are illustrative.
 * Codes use the GZ_ convention from the design language.
 */

export const demoBookings = [
  {
    id: 'bkg-0412',
    code: 'GZ_0412',
    title: 'TUNNELS — all night',
    venue: 'Tunnels Arch, London',
    status: 'CONFIRMED',
    fee: 8400,
    date: '2026-03-14',
    artists: ['VANTA', 'KRV', 'SABLE HEX'],
    ticketsSold: 612,
    capacity: 800,
  },
  {
    id: 'bkg-0418',
    code: 'GZ_0418',
    title: 'BAHN — label showcase',
    venue: 'Bahn, Berlin',
    status: 'HOLD',
    fee: 5200,
    date: '2026-04-02',
    artists: ['NULLFIELD', 'ECHO CELL'],
    ticketsSold: 0,
    capacity: 450,
  },
  {
    id: 'bkg-0421',
    code: 'GZ_0421',
    title: 'SECTION 8 — hard groove',
    venue: 'Section 8, Rotterdam',
    status: 'CONFIRMED',
    fee: 6100,
    date: '2026-04-18',
    artists: ['FAULT LINE', 'IRIS VALE'],
    ticketsSold: 488,
    capacity: 650,
  },
  {
    id: 'bkg-0399',
    code: 'GZ_0399',
    title: 'GRID — opening night',
    venue: 'Grid, Manchester',
    status: 'COMPLETED',
    fee: 3900,
    date: '2026-01-24',
    artists: ['SABLE HEX', 'MONO SHIFT'],
    ticketsSold: 402,
    capacity: 420,
  },
];

export const demoDeliverables = [
  { id: 'd1', code: 'GZ_D01', campaign: 'TUNNELS — all night', artist: 'VANTA', platform: 'SoundCloud', type: 'Recorded set', status: 'APPROVED', dueDate: '2026-03-18' },
  { id: 'd2', code: 'GZ_D02', campaign: 'TUNNELS — all night', artist: 'KRV', platform: 'TikTok', type: 'Set clip', status: 'SUBMITTED', dueDate: '2026-03-19' },
  { id: 'd3', code: 'GZ_D03', campaign: 'BAHN — label showcase', artist: 'NULLFIELD', platform: 'YouTube', type: 'Aftermovie', status: 'PENDING', dueDate: '2026-04-10' },
  { id: 'd4', code: 'GZ_D04', campaign: 'SECTION 8 — hard groove', artist: 'IRIS VALE', platform: 'Instagram', type: 'Artist portrait', status: 'APPROVED', dueDate: '2026-04-14' },
  { id: 'd5', code: 'GZ_D05', campaign: 'SECTION 8 — hard groove', artist: 'FAULT LINE', platform: 'SoundCloud', type: 'Guest mix', status: 'REVISION_REQUESTED', dueDate: '2026-04-16' },
  { id: 'd6', code: 'GZ_D06', campaign: 'GRID — opening night', artist: 'MONO SHIFT', platform: 'Bandcamp', type: 'Limited edition', status: 'APPROVED', dueDate: '2026-02-02' },
];

export const demoInvoices = [
  { id: 'i1', code: 'GZ_INV_1042', booking: 'TUNNELS — all night', status: 'SENT', artistFees: 6720, commission: 1344, plan: 499, total: 8563, dueDate: '2026-04-13' },
  { id: 'i2', code: 'GZ_INV_1039', booking: 'SECTION 8 — hard groove', status: 'PAID', artistFees: 4880, commission: 976, plan: 499, total: 6355, dueDate: '2026-03-08' },
  { id: 'i3', code: 'GZ_INV_1031', booking: 'GRID — opening night', status: 'PAID', artistFees: 3120, commission: 624, plan: 499, total: 4243, dueDate: '2025-12-01' },
  { id: 'i4', code: 'GZ_INV_1044', booking: 'BAHN — label showcase', status: 'DRAFT', artistFees: 4160, commission: 832, plan: 499, total: 5491, dueDate: '2026-04-27' },
];

export const demoPayouts = [
  { id: 'p1', code: 'GZ_PAY_01', booking: 'TUNNELS — all night', amount: 2240, status: 'COMPLETED', paidAt: '2026-03-30' },
  { id: 'p2', code: 'GZ_PAY_02', booking: 'SECTION 8 — hard groove', amount: 1710, status: 'PENDING', paidAt: null },
  { id: 'p3', code: 'GZ_PAY_03', booking: 'GRID — opening night', amount: 1280, status: 'COMPLETED', paidAt: '2025-12-10' },
];

export const demoRequests = [
  { id: 'r1', code: 'GZ_R01', name: 'Jordan Lee', email: 'jordan@tunnels.example', company: 'TUNNELS', budget: 9000, platforms: ['SoundCloud', 'Instagram'], status: 'NEW', createdAt: '2026-03-01' },
  { id: 'r2', code: 'GZ_R02', name: 'Sasha Ivanova', email: 'sasha@bahn.example', company: 'BAHN', budget: 5200, platforms: ['SoundCloud'], status: 'REVIEWING', createdAt: '2026-02-27' },
  { id: 'r3', code: 'GZ_R03', name: 'Chris Doyle', email: 'chris@grid.example', company: 'GRID', budget: 15000, platforms: ['TikTok', 'Instagram', 'YouTube'], status: 'SENT', createdAt: '2026-02-24' },
  { id: 'r4', code: 'GZ_R04', name: 'Amara Nwosu', email: 'amara@section8.example', company: 'SECTION 8', budget: 3000, platforms: ['Instagram'], status: 'WON', createdAt: '2026-02-19' },
];

export const demoApplications = [
  { id: 'a1', code: 'GZ_A01', name: 'IFX', genre: 'Electro', platforms: ['SoundCloud', 'Bandcamp'], draw: 380, engagement: 4.6, status: 'PENDING' },
  { id: 'a2', code: 'GZ_A02', name: 'ROB K', genre: 'Jungle', platforms: ['SoundCloud', 'TikTok'], draw: 720, engagement: 6.9, status: 'PENDING' },
  { id: 'a3', code: 'GZ_A03', name: 'HANA', genre: 'Ambient', platforms: ['Bandcamp', 'YouTube'], draw: 160, engagement: 3.4, status: 'APPROVED' },
];
