/**
 * Demo roster for GATEZERO. All artists are fictional; names, draw figures and
 * fees are illustrative records for demonstration, not real people or claims.
 */
export type DemoArtist = {
  id: string;
  name: string;
  headline: string;
  bio: string;
  genre: string;
  city: string;
  platforms: { platform: string; handle: string; followers: number; engagement: number }[];
  followers: number;
  engagement: number;
  feeMin: number;
  feeMax: number;
  draw: number;
  availability: boolean;
  highlights: string[];
  code: string;
};

const raw: Omit<DemoArtist, 'followers' | 'engagement' | 'code'>[] = [
  {
    id: 'vanta',
    name: 'VANTA',
    headline: 'Hard techno with a broken kick and no patience',
    bio: 'VANTA plays 150bpm and does not apologise for it. Resident at a rotating warehouse series, with a recorded set archive that promoters actually check before booking.',
    genre: 'Hard Techno',
    city: 'Berlin, DE',
    platforms: [
      { platform: 'SoundCloud', handle: '@vanta', followers: 84000, engagement: 4.4 },
      { platform: 'Instagram', handle: '@vanta', followers: 41000, engagement: 3.8 },
      { platform: 'Resident Advisor', handle: '/vanta', followers: 12000, engagement: 2.1 },
    ],
    feeMin: 1800,
    feeMax: 4200,
    draw: 600,
    availability: true,
    highlights: ['Peak-time 3h sets', 'Live hardware', 'Warehouse / industrial rooms'],
  },
  {
    id: 'sable-hex',
    name: 'SABLE HEX',
    headline: 'Acid, electro and a box of broken machines',
    bio: 'SABLE HEX builds sets from hardware only — 303s, a battered drum machine and a refusal to press play. Excellent for rooms that want tension rather than a drop every four bars.',
    genre: 'Acid',
    city: 'Manchester, UK',
    platforms: [
      { platform: 'SoundCloud', handle: '@sablehex', followers: 52000, engagement: 5.2 },
      { platform: 'Bandcamp', handle: '/sablehex', followers: 18000, engagement: 3.1 },
      { platform: 'Instagram', handle: '@sablehex', followers: 27000, engagement: 4.1 },
    ],
    feeMin: 1400,
    feeMax: 3400,
    draw: 420,
    availability: true,
    highlights: ['All-hardware live', 'Acid / electro hybrid', 'Support-to-headline range'],
  },
  {
    id: 'nullfield',
    name: 'NULLFIELD',
    headline: 'Dub techno for the last hour of the night',
    bio: 'NULLFIELD closes rooms. Long, patient sets that hold a floor at 5am without a single obvious moment. Draws a loyal crowd that stays to the end.',
    genre: 'Dub Techno',
    city: 'Amsterdam, NL',
    platforms: [
      { platform: 'SoundCloud', handle: '@nullfield', followers: 63000, engagement: 3.9 },
      { platform: 'YouTube', handle: '@nullfield', followers: 22000, engagement: 2.8 },
    ],
    feeMin: 1200,
    feeMax: 3000,
    draw: 340,
    availability: false,
    highlights: ['Closing sets', 'All-night-long capable', 'Ambient openers'],
  },
  {
    id: 'krv',
    name: 'KRV',
    headline: 'Jungle, breakbeat and 200mph edits',
    bio: 'KRV plays fast and edits faster. Recent set recordings pull six-figure plays and the crowd is young, loud and buys tickets early.',
    genre: 'Jungle',
    city: 'Bristol, UK',
    platforms: [
      { platform: 'SoundCloud', handle: '@krv', followers: 118000, engagement: 6.2 },
      { platform: 'TikTok', handle: '@krv', followers: 96000, engagement: 7.4 },
      { platform: 'Instagram', handle: '@krv', followers: 54000, engagement: 4.6 },
    ],
    feeMin: 2200,
    feeMax: 5200,
    draw: 900,
    availability: true,
    highlights: ['Jungle / breakbeat', 'High-tempo edits', 'Festival main stage'],
  },
  {
    id: 'iris-vale',
    name: 'IRIS VALE',
    headline: 'Industrial, EBM and a room full of smoke',
    bio: 'IRIS VALE brings a live vocal element to a hard, industrial set. Works as a headline or as the strange middle slot that nobody forgets.',
    genre: 'Industrial',
    city: 'Paris, FR',
    platforms: [
      { platform: 'Instagram', handle: '@irisvale', followers: 48000, engagement: 5.1 },
      { platform: 'Bandcamp', handle: '/irisvale', followers: 26000, engagement: 3.6 },
      { platform: 'YouTube', handle: '@irisvale', followers: 19000, engagement: 2.9 },
    ],
    feeMin: 1600,
    feeMax: 4000,
    draw: 380,
    availability: true,
    highlights: ['Live vocals', 'Industrial / EBM', 'Visual rig included'],
  },
  {
    id: 'sub-rosa',
    name: 'SUB ROSA',
    headline: 'Ambient and drone for openings and galleries',
    bio: 'SUB ROSA plays the first two hours: ambient, drone and field recordings, with an install-friendly setup for galleries and brand spaces.',
    genre: 'Ambient',
    city: 'Copenhagen, DK',
    platforms: [
      { platform: 'Bandcamp', handle: '/subrosa', followers: 31000, engagement: 4.2 },
      { platform: 'SoundCloud', handle: '@subrosa', followers: 44000, engagement: 3.4 },
    ],
    feeMin: 800,
    feeMax: 2200,
    draw: 180,
    availability: true,
    highlights: ['Openers', 'Gallery installs', 'All-ages friendly'],
  },
  {
    id: 'hexline',
    name: 'HEXLINE',
    headline: 'Trance-revival, euphoric and completely unashamed',
    bio: 'HEXLINE plays the kind of trance that makes people put their arms in the air and forget they were being cool about it. Strong on youth audiences.',
    genre: 'Trance',
    city: 'Glasgow, UK',
    platforms: [
      { platform: 'TikTok', handle: '@hexline', followers: 142000, engagement: 8.1 },
      { platform: 'Instagram', handle: '@hexline', followers: 61000, engagement: 4.9 },
      { platform: 'SoundCloud', handle: '@hexline', followers: 38000, engagement: 3.7 },
    ],
    feeMin: 2000,
    feeMax: 4800,
    draw: 750,
    availability: true,
    highlights: ['Trance revival', 'Euphoric peak-time', 'Strong short-form reach'],
  },
  {
    id: 'mono-shift',
    name: 'MONO SHIFT',
    headline: 'Bass, dub and sub-heavy pressure',
    bio: 'MONO SHIFT is a sound-system act: their rider includes a specific sub requirement and they will walk a room to check it. Worth it when the rig is right.',
    genre: 'Bass',
    city: 'Lisbon, PT',
    platforms: [
      { platform: 'SoundCloud', handle: '@monoshift', followers: 57000, engagement: 4.7 },
      { platform: 'YouTube', handle: '@monoshift', followers: 24000, engagement: 3.2 },
    ],
    feeMin: 1300,
    feeMax: 3200,
    draw: 400,
    availability: true,
    highlights: ['Sound-system sets', 'Dub / bass', 'B2B capable'],
  },
  {
    id: 'zero-day',
    name: 'ZERO DAY',
    headline: 'Experimental, hyperpop and difficult to describe',
    bio: 'ZERO DAY makes sets that promoters either love or decline. When it lands, the room talks about it for a year. Brand-adjacent work available.',
    genre: 'Experimental',
    city: 'London, UK',
    platforms: [
      { platform: 'TikTok', handle: '@zeroday', followers: 88000, engagement: 6.6 },
      { platform: 'Instagram', handle: '@zeroday', followers: 33000, engagement: 4.3 },
      { platform: 'Bandcamp', handle: '/zeroday', followers: 21000, engagement: 3.0 },
    ],
    feeMin: 1100,
    feeMax: 2800,
    draw: 260,
    availability: true,
    highlights: ['Hyperpop / experimental', 'Brand collaborations', 'Live AV'],
  },
  {
    id: 'arc-light',
    name: 'ARC LIGHT',
    headline: 'Electro with a pop instinct',
    bio: 'ARC LIGHT sits between electro and pop production, which makes them the easiest artist on the roster to build a brand campaign around.',
    genre: 'Electro',
    city: 'Dublin, IE',
    platforms: [
      { platform: 'Instagram', handle: '@arclight', followers: 79000, engagement: 5.4 },
      { platform: 'TikTok', handle: '@arclight', followers: 121000, engagement: 6.9 },
      { platform: 'YouTube', handle: '@arclight', followers: 34000, engagement: 3.3 },
    ],
    feeMin: 1700,
    feeMax: 4100,
    draw: 520,
    availability: true,
    highlights: ['Electro / pop crossover', 'Brand campaigns', 'Vocal features'],
  },
  {
    id: 'fault-line',
    name: 'FAULT LINE',
    headline: 'Peak-time hard groove, no warm-up required',
    bio: 'FAULT LINE is a reliable closer for 800-cap rooms: hard groove, tight mixing, no surprises. The kind of artist a promoter books twice.',
    genre: 'Hard Techno',
    city: 'Rotterdam, NL',
    platforms: [
      { platform: 'SoundCloud', handle: '@faultline', followers: 71000, engagement: 4.5 },
      { platform: 'Resident Advisor', handle: '/faultline', followers: 15000, engagement: 2.4 },
    ],
    feeMin: 1900,
    feeMax: 4500,
    draw: 650,
    availability: true,
    highlights: ['Hard groove', 'Closing sets', 'Festival ready'],
  },
  {
    id: 'echo-cell',
    name: 'ECHO CELL',
    headline: 'Dub, ambient and late-night radio energy',
    bio: 'ECHO CELL runs a radio show that does the marketing for them. Deep, dubby, patient sets that suit listening rooms and brand spaces.',
    genre: 'Dub Techno',
    city: 'Barcelona, ES',
    platforms: [
      { platform: 'SoundCloud', handle: '@echocell', followers: 39000, engagement: 4.0 },
      { platform: 'Twitch', handle: '@echocell', followers: 12000, engagement: 5.8 },
    ],
    feeMin: 900,
    feeMax: 2400,
    draw: 200,
    availability: false,
    highlights: ['Radio show', 'Listening rooms', 'Dub / ambient'],
  },
];

export const demoRoster: DemoArtist[] = raw.map((artist, index) => {
  const followers = artist.platforms.reduce((sum, p) => sum + p.followers, 0);
  const engagement =
    artist.platforms.reduce((sum, p) => sum + p.engagement * p.followers, 0) / Math.max(followers, 1);
  return {
    ...artist,
    followers,
    engagement: Math.round(engagement * 10) / 10,
    code: `GZ_${String(index + 1).padStart(3, '0')}`,
  };
});

export const rosterGenres = Array.from(new Set(demoRoster.map((a) => a.genre))).sort();
export const rosterPlatforms = Array.from(
  new Set(demoRoster.flatMap((a) => a.platforms.map((p) => p.platform)))
).sort();

export function getDemoArtist(id: string) {
  return demoRoster.find((a) => a.id === id);
}

export const genreContent: Record<string, { intro: string; why: string[] }> = {
  'Hard Techno': {
    intro:
      'Hard techno is a physical booking. The crowd is not there for a playlist — they are there for a specific weight of kick and a set that commits.',
    why: [
      'Peak-time sets that hold an 800-cap room at 150bpm',
      'Artists with real draw history, not just stream counts',
      'Rooms that want tension, not a drop every four bars',
    ],
  },
  Acid: {
    intro:
      'Acid rewards hardware and nerve. The best acid sets are live, imperfect and impossible to fake from a laptop.',
    why: [
      'All-hardware live sets with genuine modulation',
      'Tension-building over four hours rather than singles',
      'Artists comfortable as support or headliner',
    ],
  },
  Electro: {
    intro:
      'Electro is the crossover genre: credible enough for the underground, melodic enough to build a campaign around.',
    why: [
      'Brand-safe without being background music',
      'Vocal features and remix rights available',
      'Strong short-form content performance',
    ],
  },
  Breakbeat: {
    intro:
      'Breakbeat is built for movement and edits. Sets move fast and the crowd expects to hear something they cannot Shazam.',
    why: [
      'High-tempo edits and unreleased bootlegs',
      'Younger audiences that buy early',
      'Good fit for all-night programming',
    ],
  },
  Jungle: {
    intro:
      'Jungle is having a moment, and the artists who were doing it for a decade are the ones worth booking.',
    why: [
      'Set recordings that pull six-figure plays',
      'Crowds that arrive early and stay',
      'Festival and warehouse crossover',
    ],
  },
  'Dub Techno': {
    intro:
      'Dub techno closes rooms. It is the last-hour genre, and it needs an artist who understands patience.',
    why: [
      'Closing and all-night-long sets',
      'Listening rooms, galleries and brand spaces',
      'Loyal audiences that stay to the end',
    ],
  },
  Industrial: {
    intro:
      'Industrial bookings are about atmosphere as much as sound. Live elements and visual rigs change what a promoter can sell.',
    why: [
      'Live vocals and hardware integration',
      'Visual rigs included in the rider',
      'Distinct programming that stands out',
    ],
  },
  Ambient: {
    intro:
      'Ambient is the opening hour, the gallery install and the brand space. It needs a different kind of booking conversation.',
    why: [
      'Install-friendly setups and long durations',
      'All-ages and daytime programming',
      'Brand and gallery placements',
    ],
  },
  Hyperpop: {
    intro:
      'Hyperpop is the loudest, youngest audience on the roster. High reach, high energy, short attention span.',
    why: [
      'Short-form content that travels',
      'Brand campaigns built on personality',
      'Live AV options',
    ],
  },
  Bass: {
    intro:
      'Bass is a sound-system genre. The rig matters as much as the artist, and the good ones will check it before they play.',
    why: [
      'Sound-system riders handled for you',
      'Dub and bass crossover programming',
      'B2B and back-to-back flexibility',
    ],
  },
  Trance: {
    intro:
      'Trance is back and unashamed. The audience is young, emotional and buys tickets the day they drop.',
    why: [
      'Peak-time euphoric sets',
      'Strong youth demographic',
      'Short-form reach that converts to tickets',
    ],
  },
  Experimental: {
    intro:
      'Experimental is a programming risk with a programming reward. When it lands, the room talks about it for a year.',
    why: [
      'Live AV and hybrid setups',
      'Brand collaborations that need edge',
      'Line-ups that get written about',
    ],
  },
};

export const platformContent: Record<string, { intro: string; formats: string[] }> = {
  Instagram: {
    intro:
      'Instagram is the announcement channel: line-up drops, artist portraits and story countdowns that convert to ticket links.',
    formats: ['Line-up carousel', 'Artist portrait', 'Story countdown', 'Reel recap'],
  },
  TikTok: {
    intro:
      'TikTok is discovery. Clips have to work with sound off and hold attention for the first two seconds of a drop.',
    formats: ['Set clip', 'Crowd POV', 'Artist intro', 'Ticket-link CTA'],
  },
  SoundCloud: {
    intro:
      'SoundCloud is the proof. Promoters check recorded sets before they book, and a good archive closes the deal.',
    formats: ['Recorded set', 'Guest mix', 'Premiere', 'Track upload'],
  },
  YouTube: {
    intro:
      'YouTube carries long-form set recordings and aftermovies that keep selling the next date for months.',
    formats: ['Full set recording', 'Aftermovie', 'Artist documentary', 'Shorts'],
  },
  Bandcamp: {
    intro:
      'Bandcamp is where the music is bought. Release drops, limited editions and artwork direction live here.',
    formats: ['Release drop', 'Limited edition', 'Artwork reveal'],
  },
  Twitch: {
    intro:
      'Twitch is the always-on channel: radio shows, studio streams and live hardware sessions between dates.',
    formats: ['Studio stream', 'Radio show', 'Live hardware session'],
  },
  'Resident Advisor': {
    intro:
      'Resident Advisor is where the scene checks credibility. A maintained profile with real event history is worth more than follower counts.',
    formats: ['Event listing', 'Artist profile', 'Mix feature'],
  },
};

export const rosterStats = {
  artists: demoRoster.length,
  genres: rosterGenres.length,
  platforms: rosterPlatforms.length,
};
