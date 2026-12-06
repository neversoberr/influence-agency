import { BaseProvider, type ProviderCapability, type ProviderRequest, type ProviderResponse } from '../provider';
import type { Creator, DataSource, ContentItem, MetricSnapshot } from '../types';

/**
 * Sample dataset adapter.
 *
 * The only adapter wired up in this build. It returns a hand-built set of
 * illustrative Indian fashion creators so the discovery, scoring and verification
 * logic can be exercised. Every record carries `sourceId: 'sample_dataset'` and
 * every screen labels results as illustrative — this is not Instagram data.
 */

export const SAMPLE_SOURCE: DataSource = {
  id: 'sample_dataset',
  label: 'Sample dataset',
  permission: 'licensed',
  scope:
    'Illustrative records supplied with the product to demonstrate discovery, scoring and verification. No live Instagram measurement.',
  requiresAccess: false,
};

const S = SAMPLE_SOURCE.id;

const iso = (daysAgo: number) => new Date(Date.UTC(2026, 11, 6) - daysAgo * 86_400_000).toISOString();

type Seed = {
  id: string;
  username: string;
  name: string;
  city: string | null;
  state: string;
  followers: number;
  engagement: number | null;
  avgViews: number | null;
  medianViews: number | null;
  daysAgo: number;
  languages: string[];
  subcategories: string[];
  style: ContentItem['style'];
  reels: { caption: string; daysAgo: number; hashtags: string[]; price?: number; topic: string; sub: string; views: number; likes: number; comments: number; lang: string[]; brand?: string }[];
  rate: number | null;
  rateSource: 'creator_submitted' | 'provider_estimated' | 'unknown';
  verification: 1 | 2 | 3 | 4;
  sponsored: number;
  audienceShare: number | null;
  anomalies?: { label: string; severity: 'low' | 'medium' | 'high'; detail: string }[];
  contact?: string | null;
  availability: 'open' | 'limited' | 'booked' | 'unknown';
};

const seeds: Seed[] = [
  {
    id: 'cr_in_001', username: 'aanya.styles', name: 'Aanya Mehra', city: 'Mumbai', state: 'Maharashtra',
    followers: 78200, engagement: 4.6, avgViews: 41200, medianViews: 38700, daysAgo: 3,
    languages: ['English', 'Hindi'], subcategories: ['Budget fashion', 'Everyday styling'], style: 'styling',
    reels: [
      { caption: 'Five office outfits from one ₹1,500 kurta set. Which one are you wearing Monday?', daysAgo: 4, hashtags: ['#affordablefashion', '#officeoutfits', '#ootdindia'], price: 1500, topic: 'Office outfits', sub: 'Budget fashion', views: 48200, likes: 3100, comments: 214, lang: ['English'], brand: 'FabIndia' },
      { caption: 'Under ₹2,000 haul: three kurtas, two trousers, one dupatta.', daysAgo: 12, hashtags: ['#budgetfashion', '#fashionhaul', '#indianfashion'], price: 2000, topic: 'Haul', sub: 'Budget fashion', views: 39100, likes: 2650, comments: 180, lang: ['English', 'Hindi'] },
      { caption: 'What would you wear to a brunch? Styling three looks from my wardrobe.', daysAgo: 26, hashtags: ['#outfitideas', '#stylingtips'], topic: 'Outfit ideas', sub: 'Everyday styling', views: 33800, likes: 2100, comments: 142, lang: ['English'] },
    ],
    rate: 22000, rateSource: 'creator_submitted', verification: 4, sponsored: 0.28, audienceShare: 0.94,
    contact: 'collabs@aanyastyles.example', availability: 'open',
  },
  {
    id: 'cr_in_002', username: 'thebudgetcloset', name: 'Ritika Shah', city: 'Ahmedabad', state: 'Gujarat',
    followers: 64500, engagement: 5.9, avgViews: 36400, medianViews: 35100, daysAgo: 9,
    languages: ['Hindi', 'Gujarati'], subcategories: ['Budget fashion', 'Hauls'], style: 'haul',
    reels: [
      { caption: '₹999 me pura outfit. Sach me.', daysAgo: 9, hashtags: ['#budgetfashion', '#sasta', '#affordablefashion'], price: 999, topic: 'Budget haul', sub: 'Budget fashion', views: 40200, likes: 3900, comments: 410, lang: ['Hindi'], brand: 'Meesho' },
      { caption: 'Wardrobe essentials under ₹500 each.', daysAgo: 21, hashtags: ['#wardrobeessentials', '#under500'], price: 500, topic: 'Wardrobe essentials', sub: 'Budget fashion', views: 31200, likes: 2800, comments: 260, lang: ['Hindi', 'Gujarati'] },
    ],
    rate: 15000, rateSource: 'creator_submitted', verification: 3, sponsored: 0.41, audienceShare: 0.91,
    contact: 'ritika@thebudgetcloset.example', availability: 'open',
    anomalies: [{ label: 'Engagement spike', severity: 'low', detail: 'One Reel in the last 90 days carries 3.1× the median comment count. Reviewed manually, no pattern.' }],
  },
  {
    id: 'cr_in_003', username: 'delhi.drip', name: 'Kabir Ahluwalia', city: 'New Delhi', state: 'Delhi',
    followers: 91800, engagement: 3.1, avgViews: 28900, medianViews: 26400, daysAgo: 21,
    languages: ['English', 'Hindi'], subcategories: ['Streetwear', 'Menswear'], style: 'styling',
    reels: [
      { caption: 'Streetwear fit check: ₹1,800 total, Delhi winter edition.', daysAgo: 22, hashtags: ['#streetwearindia', '#outfitideas', '#delhistyle'], price: 1800, topic: 'Fit check', sub: 'Streetwear', views: 28400, likes: 1600, comments: 96, lang: ['English'] },
      { caption: 'Three sneakers that go with everything in my closet.', daysAgo: 40, hashtags: ['#sneakerhead', '#mensfashion'], topic: 'Footwear styling', sub: 'Menswear', views: 24100, likes: 1400, comments: 88, lang: ['English'] },
    ],
    rate: 26000, rateSource: 'provider_estimated', verification: 2, sponsored: 0.35, audienceShare: 0.88, availability: 'limited',
  },
  {
    id: 'cr_in_004', username: 'saree.and.sons', name: 'Meera Iyer', city: 'Chennai', state: 'Tamil Nadu',
    followers: 56700, engagement: 6.4, avgViews: 33100, medianViews: 31800, daysAgo: 2,
    languages: ['Tamil', 'English'], subcategories: ['Ethnic wear', 'Budget fashion'], style: 'tutorial',
    reels: [
      { caption: 'Five saree drapes under ₹1,200 each, with the shop names.', daysAgo: 2, hashtags: ['#ethnicwear', '#sareelove', '#affordablefashion'], price: 1200, topic: 'Saree draping', sub: 'Ethnic wear', views: 44600, likes: 4200, comments: 355, lang: ['Tamil', 'English'] },
      { caption: 'College outfits that are actually affordable.', daysAgo: 18, hashtags: ['#collegeoutfits', '#budgetfashion'], price: 800, topic: 'College outfits', sub: 'Budget fashion', views: 30200, likes: 2900, comments: 240, lang: ['Tamil'] },
    ],
    rate: 12000, rateSource: 'creator_submitted', verification: 4, sponsored: 0.22, audienceShare: 0.96,
    contact: 'meera@sareeandsons.example', availability: 'open',
  },
  {
    id: 'cr_in_005', username: 'minimal.by.sana', name: 'Sana Qureshi', city: 'Hyderabad', state: 'Telangana',
    followers: 83400, engagement: 4.1, avgViews: 35500, medianViews: 34200, daysAgo: 5,
    languages: ['English', 'Hindi'], subcategories: ['Minimal fashion', 'Workwear'], style: 'styling',
    reels: [
      { caption: 'Capsule wardrobe: 12 pieces, 30 outfits, all under ₹2,000 per piece.', daysAgo: 5, hashtags: ['#minimalfashion', '#capsulewardrobe', '#wardrobeessentials'], price: 2000, topic: 'Capsule wardrobe', sub: 'Minimal fashion', views: 37900, likes: 2600, comments: 190, lang: ['English'] },
      { caption: 'Styling one white shirt six ways for the office.', daysAgo: 33, hashtags: ['#officeoutfits', '#stylingtips'], topic: 'Styling ideas', sub: 'Workwear', views: 32100, likes: 2050, comments: 150, lang: ['English'] },
    ],
    rate: 24000, rateSource: 'creator_submitted', verification: 3, sponsored: 0.31, audienceShare: 0.9, availability: 'open',
    contact: 'sana@minimalbysana.example',
  },
  {
    id: 'cr_in_006', username: 'pooja.pretty.thrift', name: 'Pooja Nair', city: 'Kochi', state: 'Kerala',
    followers: 61300, engagement: 5.2, avgViews: 29800, medianViews: 28100, daysAgo: 45,
    languages: ['Malayalam', 'English'], subcategories: ['Thrift', 'Sustainable fashion'], style: 'haul',
    reels: [
      { caption: 'Thrift haul: ₹1,400 for four pieces in Kochi.', daysAgo: 46, hashtags: ['#thriftindia', '#sustainablefashion', '#budgetfashion'], price: 1400, topic: 'Thrift haul', sub: 'Thrift', views: 27400, likes: 1900, comments: 130, lang: ['Malayalam'] },
    ],
    rate: 11000, rateSource: 'provider_estimated', verification: 2, sponsored: 0.18, audienceShare: 0.93, availability: 'unknown',
  },
  {
    id: 'cr_in_007', username: 'stylewithananya', name: 'Ananya Bose', city: 'Kolkata', state: 'West Bengal',
    followers: 74200, engagement: 4.9, avgViews: 37300, medianViews: 36100, daysAgo: 6,
    languages: ['Bengali', 'English', 'Hindi'], subcategories: ['Everyday styling', 'Budget fashion'], style: 'tutorial',
    reels: [
      { caption: 'Everyday outfit combinations for the Kolkata heat, all under ₹1,000.', daysAgo: 6, hashtags: ['#outfitideas', '#affordablefashion', '#dailywear'], price: 1000, topic: 'Everyday outfits', sub: 'Everyday styling', views: 39800, likes: 3050, comments: 232, lang: ['Bengali', 'English'] },
      { caption: 'How to style a plain white tee five ways.', daysAgo: 25, hashtags: ['#stylingtips', '#fashioninspiration'], topic: 'Styling ideas', sub: 'Everyday styling', views: 34400, likes: 2400, comments: 175, lang: ['English'] },
      { caption: 'College fits that cost less than a pizza.', daysAgo: 52, hashtags: ['#collegeoutfits', '#budgetfashion'], price: 700, topic: 'College outfits', sub: 'Budget fashion', views: 29000, likes: 1850, comments: 120, lang: ['Bengali'] },
    ],
    rate: 18000, rateSource: 'creator_submitted', verification: 3, sponsored: 0.26, audienceShare: 0.95,
    contact: null, availability: 'limited',
  },
  {
    id: 'cr_in_008', username: 'the.office.stylist', name: 'Neha Kulkarni', city: 'Pune', state: 'Maharashtra',
    followers: 68900, engagement: 4.4, avgViews: 31200, medianViews: 30400, daysAgo: 11,
    languages: ['Marathi', 'English'], subcategories: ['Workwear', 'Budget fashion'], style: 'styling',
    reels: [
      { caption: 'Office outfit ideas that do not look like office outfits. Under ₹1,800.', daysAgo: 11, hashtags: ['#officeoutfits', '#workwear', '#affordablefashion'], price: 1800, topic: 'Office outfits', sub: 'Workwear', views: 32500, likes: 2300, comments: 165, lang: ['Marathi', 'English'] },
    ],
    rate: 16000, rateSource: 'creator_submitted', verification: 3, sponsored: 0.29, audienceShare: 0.92, availability: 'open',
    contact: 'neha@theofficestylist.example',
  },
  {
    id: 'cr_in_009', username: 'jaipur.junction.style', name: 'Divya Rathore', city: 'Jaipur', state: 'Rajasthan',
    followers: 52900, engagement: 5.7, avgViews: 27600, medianViews: 26900, daysAgo: 15,
    languages: ['Hindi'], subcategories: ['Ethnic wear', 'Budget fashion'], style: 'styling',
    reels: [
      { caption: '₹500 me ethnic outfit combination for a daytime function.', daysAgo: 16, hashtags: ['#ethnicwear', '#budgetfashion', '#indianfashion'], price: 500, topic: 'Ethnic styling', sub: 'Ethnic wear', views: 28800, likes: 2600, comments: 210, lang: ['Hindi'] },
    ],
    rate: 9000, rateSource: 'provider_estimated', verification: 2, sponsored: 0.33, audienceShare: 0.97, availability: 'open',
  },
  {
    id: 'cr_in_010', username: 'fitcheck.rahul', name: 'Rahul Verma', city: 'Bengaluru', state: 'Karnataka',
    followers: 97600, engagement: 3.6, avgViews: 34200, medianViews: 33900, daysAgo: 4,
    languages: ['English', 'Hindi', 'Kannada'], subcategories: ['Streetwear', 'Menswear'], style: 'review',
    reels: [
      { caption: 'Are ₹800 sneakers worth it? Fit check and honest review.', daysAgo: 4, hashtags: ['#streetwearindia', '#budgetfashion', '#fitcheck'], price: 800, topic: 'Footwear review', sub: 'Streetwear', views: 41200, likes: 2200, comments: 310, lang: ['English', 'Kannada'] },
      { caption: 'Outfit ideas for a night out, budget edition.', daysAgo: 20, hashtags: ['#outfitideas', '#mensfashion'], topic: 'Outfit ideas', sub: 'Menswear', views: 33500, likes: 1800, comments: 190, lang: ['English'] },
    ],
    rate: 28000, rateSource: 'creator_submitted', verification: 3, sponsored: 0.38, audienceShare: 0.87,
    contact: 'business@fitcheckrahul.example', availability: 'limited',
  },
  {
    id: 'cr_in_011', username: 'ishita.wears', name: 'Ishita Dutta', city: 'Chandigarh', state: 'Punjab',
    followers: 58400, engagement: 4.2, avgViews: 25400, medianViews: 24800, daysAgo: 60,
    languages: ['Hindi', 'English'], subcategories: ['Budget fashion', 'Everyday styling'], style: 'styling',
    reels: [
      { caption: 'Winter outfit ideas under ₹2,000.', daysAgo: 61, hashtags: ['#winteroutfits', '#affordablefashion'], price: 2000, topic: 'Winter outfits', sub: 'Budget fashion', views: 24100, likes: 1500, comments: 90, lang: ['Hindi'] },
    ],
    rate: 10000, rateSource: 'unknown', verification: 1, sponsored: 0.24, audienceShare: null, availability: 'unknown',
    anomalies: [{ label: 'Stale metrics', severity: 'medium', detail: 'Latest follower snapshot is 60 days old and the most recent Reel is outside the 30-day activity window.' }],
  },
  {
    id: 'cr_in_012', username: 'gurgaon.glam', name: 'Tanya Malhotra', city: 'Gurugram', state: 'Haryana',
    followers: 88600, engagement: 2.4, avgViews: 19800, medianViews: 18200, daysAgo: 70,
    languages: ['English'], subcategories: ['Fashion', 'Beauty'], style: 'commentary',
    reels: [
      { caption: 'GRWM for a launch event.', daysAgo: 74, hashtags: ['#grwm', '#fashionreels'], topic: 'Get ready with me', sub: 'Fashion', views: 18700, likes: 900, comments: 55, lang: ['English'] },
    ],
    rate: 30000, rateSource: 'provider_estimated', verification: 1, sponsored: 0.55, audienceShare: 0.72, availability: 'unknown',
    anomalies: [
      { label: 'Follow growth anomaly', severity: 'medium', detail: 'Follower count rose 18% in one week with no matching change in engagement.' },
      { label: 'Generic comments', severity: 'low', detail: 'Recurring low-specificity comments observed across recent posts. Flagged for manual review, not a conclusion.' },
    ],
  },
  {
    id: 'cr_in_013', username: 'kurta.couture', name: 'Anjali Menon', city: 'Thiruvananthapuram', state: 'Kerala',
    followers: 76300, engagement: 4.8, avgViews: 33400, medianViews: 32700, daysAgo: 8,
    languages: ['Malayalam', 'English'], subcategories: ['Ethnic wear', 'Budget fashion'], style: 'tutorial',
    reels: [
      { caption: 'Kurta styling for work, under ₹1,400.', daysAgo: 8, hashtags: ['#ethnicwear', '#workwear', '#affordablefashion'], price: 1400, topic: 'Kurta styling', sub: 'Ethnic wear', views: 35200, likes: 2700, comments: 205, lang: ['Malayalam', 'English'] },
    ],
    rate: 14000, rateSource: 'creator_submitted', verification: 3, sponsored: 0.27, audienceShare: 0.94, availability: 'open',
    contact: 'anjali@kurtacouture.example',
  },
  {
    id: 'cr_in_014', username: 'north.east.nest', name: 'Lalrin Puii', city: 'Aizawl', state: 'Mizoram',
    followers: 54100, engagement: 6.1, avgViews: 28200, medianViews: 27500, daysAgo: 13,
    languages: ['Mizo', 'English'], subcategories: ['Streetwear', 'Budget fashion'], style: 'haul',
    reels: [
      { caption: 'Thrift finds from Aizawl market, ₹900 for three pieces.', daysAgo: 13, hashtags: ['#thriftindia', '#budgetfashion', '#northeastindia'], price: 900, topic: 'Thrift haul', sub: 'Streetwear', views: 29400, likes: 2450, comments: 198, lang: ['Mizo', 'English'] },
    ],
    rate: 8000, rateSource: 'provider_estimated', verification: 2, sponsored: 0.19, audienceShare: 0.89, availability: 'open',
  },
  {
    id: 'cr_in_015', username: 'aisha.affordable', name: 'Aisha Khan', city: 'Lucknow', state: 'Uttar Pradesh',
    followers: 71500, engagement: 5.5, avgViews: 36200, medianViews: 35800, daysAgo: 1,
    languages: ['Hindi', 'Urdu'], subcategories: ['Budget fashion', 'Ethnic wear'], style: 'styling',
    reels: [
      { caption: 'Eid outfit combinations under ₹2,500. Everything linked.', daysAgo: 1, hashtags: ['#ethnicwear', '#budgetfashion', '#outfitideas'], price: 2500, topic: 'Festive outfits', sub: 'Ethnic wear', views: 42100, likes: 3800, comments: 320, lang: ['Hindi', 'Urdu'], brand: 'Libas' },
      { caption: 'Daily wear kurtis under ₹700.', daysAgo: 14, hashtags: ['#dailywear', '#affordablefashion'], price: 700, topic: 'Daily wear', sub: 'Budget fashion', views: 33900, likes: 2900, comments: 240, lang: ['Hindi'] },
    ],
    rate: 17000, rateSource: 'creator_submitted', verification: 4, sponsored: 0.3, audienceShare: 0.98,
    contact: 'aisha@aishaaffordable.example', availability: 'open',
  },
  {
    id: 'cr_in_016', username: 'indore.wardrobe', name: 'Shreya Jain', city: 'Indore', state: 'Madhya Pradesh',
    followers: 49800, engagement: 4.7, avgViews: 24100, medianViews: 23600, daysAgo: 7,
    languages: ['Hindi'], subcategories: ['Budget fashion', 'Everyday styling'], style: 'styling',
    reels: [
      { caption: 'Wardrobe essentials for a first job, ₹3,000 total.', daysAgo: 7, hashtags: ['#wardrobeessentials', '#affordablefashion'], price: 3000, topic: 'Wardrobe essentials', sub: 'Budget fashion', views: 24800, likes: 1900, comments: 145, lang: ['Hindi'] },
    ],
    rate: 7000, rateSource: 'provider_estimated', verification: 2, sponsored: 0.21, audienceShare: 0.95, availability: 'open',
  },
  {
    id: 'cr_in_017', username: 'the.reel.stylist', name: 'Farah Siddiqui', city: 'Bhopal', state: 'Madhya Pradesh',
    followers: 62200, engagement: 3.8, avgViews: 22700, medianViews: 21900, daysAgo: 120,
    languages: ['Hindi', 'English'], subcategories: ['Budget fashion'], style: 'styling',
    reels: [
      { caption: 'Outfit ideas for weddings, budget version.', daysAgo: 125, hashtags: ['#outfitideas', '#weddingseason'], price: 2200, topic: 'Wedding outfits', sub: 'Budget fashion', views: 21300, likes: 1200, comments: 70, lang: ['Hindi'] },
    ],
    rate: null, rateSource: 'unknown', verification: 1, sponsored: 0.2, audienceShare: null, availability: 'unknown',
    anomalies: [{ label: 'Dormant profile', severity: 'high', detail: 'No qualifying Reel in 120 days and no metric snapshot in 4 months.' }],
  },
  {
    id: 'cr_in_018', username: 'south.side.style', name: 'Lakshmi Reddy', city: 'Visakhapatnam', state: 'Andhra Pradesh',
    followers: 80300, engagement: 4.3, avgViews: 30800, medianViews: 30100, daysAgo: 17,
    languages: ['Telugu', 'English'], subcategories: ['Ethnic wear', 'Budget fashion'], style: 'tutorial',
    reels: [
      { caption: 'Dupatta draping styles for ₹1,000 outfits.', daysAgo: 17, hashtags: ['#ethnicwear', '#stylingtips', '#budgetfashion'], price: 1000, topic: 'Dupatta styling', sub: 'Ethnic wear', views: 31700, likes: 2200, comments: 168, lang: ['Telugu', 'English'] },
    ],
    rate: 19000, rateSource: 'creator_submitted', verification: 3, sponsored: 0.25, audienceShare: 0.93, availability: 'open',
    contact: 'lakshmi@southsidestyle.example',
  },
  {
    id: 'cr_in_019', username: 'goa.casual', name: 'Nikhil Fernandes', city: 'Panaji', state: 'Goa',
    followers: 59300, engagement: 4.0, avgViews: 23900, medianViews: 23200, daysAgo: 28,
    languages: ['English', 'Konkani'], subcategories: ['Resort wear', 'Menswear'], style: 'styling',
    reels: [
      { caption: 'Resort looks under ₹1,600 for a Goa weekend.', daysAgo: 29, hashtags: ['#resortwear', '#budgetfashion', '#mensfashion'], price: 1600, topic: 'Resort outfits', sub: 'Resort wear', views: 25200, likes: 1600, comments: 110, lang: ['English'] },
    ],
    rate: 12000, rateSource: 'provider_estimated', verification: 2, sponsored: 0.23, audienceShare: 0.9, availability: 'limited',
  },
  {
    id: 'cr_in_020', username: 'amritsar.aesthetics', name: 'Simran Kaur', city: 'Amritsar', state: 'Punjab',
    followers: 66700, engagement: 5.0, avgViews: 32400, medianViews: 31900, daysAgo: 10,
    languages: ['Punjabi', 'Hindi'], subcategories: ['Ethnic wear', 'Budget fashion'], style: 'haul',
    reels: [
      { caption: 'Punjabi suit haul: three suits under ₹4,000.', daysAgo: 10, hashtags: ['#ethnicwear', '#budgetfashion', '#punjabifashion'], price: 4000, topic: 'Ethnic haul', sub: 'Ethnic wear', views: 33800, likes: 2700, comments: 205, lang: ['Punjabi'] },
    ],
    rate: 15000, rateSource: 'creator_submitted', verification: 3, sponsored: 0.3, audienceShare: 0.96, availability: 'open',
    contact: 'simran@amritsaraesthetics.example',
  },
  {
    id: 'cr_in_021', username: 'reel.ritual', name: 'Dhruv Kapoor', city: 'Noida', state: 'Uttar Pradesh',
    followers: 94100, engagement: 2.9, avgViews: 26400, medianViews: 25800, daysAgo: 35,
    languages: ['English', 'Hindi'], subcategories: ['Fashion', 'Menswear'], style: 'commentary',
    reels: [
      { caption: 'Fashion trends I am done with.', daysAgo: 36, hashtags: ['#fashionreels', '#fashiontrends'], topic: 'Trend commentary', sub: 'Fashion', views: 26100, likes: 1400, comments: 220, lang: ['English'] },
    ],
    rate: 27000, rateSource: 'provider_estimated', verification: 2, sponsored: 0.47, audienceShare: 0.81, availability: 'booked',
  },
  {
    id: 'cr_in_022', username: 'style.with.suhani', name: 'Suhani Patel', city: 'Surat', state: 'Gujarat',
    followers: 63500, engagement: 5.3, avgViews: 30600, medianViews: 30200, daysAgo: 19,
    languages: ['Gujarati', 'Hindi'], subcategories: ['Budget fashion', 'Everyday styling'], style: 'tutorial',
    reels: [
      { caption: 'Five ways to style one ₹800 top. Save this.', daysAgo: 19, hashtags: ['#stylingtips', '#affordablefashion', '#outfitideas'], price: 800, topic: 'Styling ideas', sub: 'Budget fashion', views: 31500, likes: 2600, comments: 195, lang: ['Gujarati', 'Hindi'] },
    ],
    rate: 13000, rateSource: 'creator_submitted', verification: 3, sponsored: 0.28, audienceShare: 0.94, availability: 'open',
    contact: 'suhani@stylewithsuhani.example',
  },
  {
    id: 'cr_in_023', username: 'the.mumbai.fit', name: 'Arjun Desai', city: 'Mumbai', state: 'Maharashtra',
    followers: 71900, engagement: 3.4, avgViews: 24300, medianViews: 23900, daysAgo: 25,
    languages: ['English', 'Marathi'], subcategories: ['Streetwear', 'Menswear'], style: 'styling',
    reels: [
      { caption: 'Budget streetwear fit check, Mumbai local edition.', daysAgo: 26, hashtags: ['#streetwearindia', '#budgetfashion', '#fitcheck'], price: 1900, topic: 'Fit check', sub: 'Streetwear', views: 25100, likes: 1350, comments: 95, lang: ['English'] },
    ],
    rate: 20000, rateSource: 'provider_estimated', verification: 2, sponsored: 0.36, audienceShare: 0.86, availability: 'open',
  },
  {
    id: 'cr_in_024', username: 'everyday.ethnic', name: 'Nandini Rao', city: 'Mysuru', state: 'Karnataka',
    followers: 57900, engagement: 5.8, avgViews: 29100, medianViews: 28600, daysAgo: 12,
    languages: ['Kannada', 'English'], subcategories: ['Ethnic wear', 'Budget fashion'], style: 'tutorial',
    reels: [
      { caption: 'Everyday ethnic looks for ₹1,200, with the store names.', daysAgo: 12, hashtags: ['#ethnicwear', '#dailywear', '#affordablefashion'], price: 1200, topic: 'Daily ethnic', sub: 'Ethnic wear', views: 30400, likes: 2500, comments: 188, lang: ['Kannada', 'English'] },
    ],
    rate: 11000, rateSource: 'creator_submitted', verification: 3, sponsored: 0.24, audienceShare: 0.97, availability: 'open',
    contact: 'nandini@everydayethnic.example',
  },
  {
    id: 'cr_in_025', username: 'kolkata.kurta.co', name: 'Rituparna Sen', city: 'Kolkata', state: 'West Bengal',
    followers: 85400, engagement: 4.0, avgViews: 31200, medianViews: 30800, daysAgo: 23,
    languages: ['Bengali', 'Hindi'], subcategories: ['Ethnic wear', 'Budget fashion'], style: 'haul',
    reels: [
      { caption: 'Kurta haul under ₹2,000 from Gariahat.', daysAgo: 24, hashtags: ['#ethnicwear', '#budgetfashion', '#kolkata'], price: 2000, topic: 'Kurta haul', sub: 'Ethnic wear', views: 32000, likes: 2100, comments: 160, lang: ['Bengali'] },
    ],
    rate: 16000, rateSource: 'provider_estimated', verification: 2, sponsored: 0.29, audienceShare: 0.95, availability: 'open',
  },
  {
    id: 'cr_in_026', username: 'wardrobe.notes', name: 'Tanvi Joshi', city: 'Nagpur', state: 'Maharashtra',
    followers: 52400, engagement: 4.9, avgViews: 25800, medianViews: 25400, daysAgo: 14,
    languages: ['Marathi', 'Hindi'], subcategories: ['Budget fashion', 'Workwear'], style: 'styling',
    reels: [
      { caption: 'Office wardrobe on a ₹5,000 budget.', daysAgo: 15, hashtags: ['#officeoutfits', '#wardrobeessentials', '#affordablefashion'], price: 5000, topic: 'Office wardrobe', sub: 'Workwear', views: 26400, likes: 2000, comments: 152, lang: ['Marathi'] },
    ],
    rate: 9000, rateSource: 'creator_submitted', verification: 3, sponsored: 0.22, audienceShare: 0.96, availability: 'open',
    contact: 'tanvi@wardrobenotes.example',
  },
  {
    id: 'cr_in_027', username: 'chandigarh.chic', name: 'Gurleen Gill', city: 'Chandigarh', state: 'Punjab',
    followers: 79100, engagement: 3.3, avgViews: 24500, medianViews: 24100, daysAgo: 55,
    languages: ['Punjabi', 'English'], subcategories: ['Fashion', 'Ethnic wear'], style: 'review',
    reels: [
      { caption: 'Trying viral ₹699 dresses so you do not have to.', daysAgo: 56, hashtags: ['#fashionreels', '#budgetfashion'], price: 699, topic: 'Product review', sub: 'Fashion', views: 23800, likes: 1500, comments: 130, lang: ['Punjabi'] },
    ],
    rate: 21000, rateSource: 'provider_estimated', verification: 2, sponsored: 0.42, audienceShare: 0.88, availability: 'limited',
  },
  {
    id: 'cr_in_028', username: 'deccan.drapes', name: 'Sridevi Prasad', city: 'Vijayawada', state: 'Andhra Pradesh',
    followers: 68200, engagement: 5.4, avgViews: 31800, medianViews: 31200, daysAgo: 9,
    languages: ['Telugu'], subcategories: ['Ethnic wear', 'Budget fashion'], style: 'tutorial',
    reels: [
      { caption: 'Half saree draping for ₹1,500, step by step.', daysAgo: 9, hashtags: ['#ethnicwear', '#stylingtips', '#affordablefashion'], price: 1500, topic: 'Drape tutorial', sub: 'Ethnic wear', views: 32600, likes: 2800, comments: 210, lang: ['Telugu'] },
    ],
    rate: 14000, rateSource: 'creator_submitted', verification: 3, sponsored: 0.26, audienceShare: 0.98, availability: 'open',
    contact: 'sridevi@deccandrapes.example',
  },
  {
    id: 'cr_in_029', username: 'style.scout.india', name: 'Vikram Shetty', city: 'Mangaluru', state: 'Karnataka',
    followers: 60500, engagement: 3.9, avgViews: 23100, medianViews: 22700, daysAgo: 42,
    languages: ['Tulu', 'Kannada', 'English'], subcategories: ['Menswear', 'Budget fashion'], style: 'haul',
    reels: [
      { caption: 'Menswear haul: five shirts under ₹1,500 total.', daysAgo: 43, hashtags: ['#mensfashion', '#budgetfashion', '#affordablefashion'], price: 1500, topic: 'Menswear haul', sub: 'Menswear', views: 22400, likes: 1200, comments: 80, lang: ['Kannada'] },
    ],
    rate: 12000, rateSource: 'provider_estimated', verification: 2, sponsored: 0.31, audienceShare: 0.9, availability: 'unknown',
  },
  {
    id: 'cr_in_030', username: 'the.daily.drape', name: 'Pallavi Nanda', city: 'Bhubaneswar', state: 'Odisha',
    followers: 55600, engagement: 5.1, avgViews: 26800, medianViews: 26400, daysAgo: 16,
    languages: ['Odia', 'Hindi'], subcategories: ['Ethnic wear', 'Budget fashion'], style: 'styling',
    reels: [
      { caption: 'Daily saree looks under ₹1,000.', daysAgo: 16, hashtags: ['#ethnicwear', '#dailywear', '#budgetfashion'], price: 1000, topic: 'Daily saree', sub: 'Ethnic wear', views: 27500, likes: 2200, comments: 170, lang: ['Odia'] },
    ],
    rate: 10000, rateSource: 'creator_submitted', verification: 3, sponsored: 0.25, audienceShare: 0.97, availability: 'open',
    contact: 'pallavi@thedailydrape.example',
  },
];

export const sampleCreators: Creator[] = seeds.map((seed) => {
  const capturedAt = iso(seed.daysAgo);
  const metric: MetricSnapshot = {
    id: `${seed.id}_m1`,
    capturedAt,
    followers: seed.followers,
    following: null,
    totalPosts: null,
    engagementRate: seed.engagement,
    avgReelViews: seed.avgViews,
    medianReelViews: seed.medianViews,
    sourceId: S,
    verification: seed.verification >= 3 ? 'verified' : 'provider_reported',
  };
  const previous: MetricSnapshot = {
    ...metric,
    id: `${seed.id}_m0`,
    capturedAt: iso(seed.daysAgo + 45),
    followers: Math.round(seed.followers * 0.965),
  };

  const content: ContentItem[] = seed.reels.map((reel, index) => ({
    id: `${seed.id}_c${index + 1}`,
    format: 'REEL',
    publishedAt: iso(reel.daysAgo),
    caption: reel.caption,
    hashtags: reel.hashtags,
    languages: reel.lang,
    mainTopic: reel.topic,
    secondaryTopics: reel.hashtags.map((h) => h.replace('#', '')),
    subcategory: reel.sub,
    products: reel.brand ? ['Clothing', reel.brand] : ['Clothing'],
    brands: reel.brand ? [reel.brand] : [],
    priceRefs: reel.price ? [reel.price] : [],
    durationSec: null,
    views: reel.views,
    likes: reel.likes,
    comments: reel.comments,
    style: seed.style,
    intent: 'inspiration',
    commercialRelevance: 'high',
    analysis: {
      model: 'sample-analyser-v1',
      confidence: 0.78 + ((index * 7) % 15) / 100,
      analysedAt: iso(Math.max(0, reel.daysAgo - 1)),
      sourceRef: `${seed.id}_c${index + 1}@sample_dataset`,
    },
  }));

  return {
    id: seed.id,
    username: seed.username,
    displayName: seed.name,
    bio: `${seed.subcategories.join(' · ')} creator based in ${seed.city ?? seed.state}. Content in ${seed.languages.join(', ')}.`,
    country: 'IN' as const,
    state: seed.state,
    city: seed.city,
    accountType: 'professional' as const,
    languages: seed.languages,
    primaryNiche: 'Fashion',
    secondaryNiches: seed.subcategories.slice(1),
    categoryConfidence: 0.82,
    subcategories: seed.subcategories,
    metrics: [metric, previous],
    content,
    audienceGeography:
      seed.audienceShare === null
        ? null
        : {
            country: 'IN',
            countryShare: seed.audienceShare,
            states: [{ state: seed.state, share: 0.32 }],
            capturedAt,
            sourceId: S,
            verified: seed.verification >= 3,
          },
    contact: {
      available: Boolean(seed.contact),
      email: seed.contact ?? null,
      status: 'uncontacted',
    },
    rate:
      seed.rate === null
        ? null
        : { min: Math.round(seed.rate * 0.85), max: seed.rate, currency: 'INR', source: seed.rateSource, per: 'REEL' },
    availability: seed.availability,
    sponsoredShare: seed.sponsored,
    collaborationBrands: Array.from(new Set(content.flatMap((c) => c.brands))),
    sourceId: S,
    firstSeenAt: iso(seed.daysAgo + 180),
    lastCheckedAt: capturedAt,
    verification: {
      level: seed.verification,
      evidence: [
        { label: 'Sample profile record', at: iso(seed.daysAgo + 180), sourceId: S },
        ...(seed.verification >= 2
          ? [{ label: `Follower count checked (${seed.followers.toLocaleString('en-IN')})`, at: capturedAt, sourceId: S }]
          : []),
        ...(seed.verification >= 3
          ? [{ label: 'Reel views and engagement snapshot', at: capturedAt, sourceId: S }]
          : []),
        ...(seed.verification >= 4
          ? [{ label: 'Contact confirmed and rate provided by creator', at: iso(seed.daysAgo + 10), sourceId: S }]
          : []),
      ],
      anomalies: seed.anomalies ?? [],
    },
  };
});

export class SampleDatasetProvider extends BaseProvider {
  readonly id = 'sample_dataset';
  readonly label = SAMPLE_SOURCE.label;
  readonly source = SAMPLE_SOURCE;
  readonly capabilities: ProviderCapability[] = ['discovery', 'profile', 'metrics', 'content', 'audience', 'contact', 'rates'];
  readonly requirements = ['None — illustrative records bundled with the product.'];

  protected isConfigured() {
    return true;
  }

  protected async run(request: ProviderRequest): Promise<ProviderResponse> {
    const { min, max } = request.followerRange;
    const matched = sampleCreators.filter((creator) => {
      const latest = creator.metrics[0];
      if (!latest) return false;
      if (latest.followers < min || latest.followers > max) return false;
      if (request.country && creator.country !== request.country) return false;
      return true;
    });

    return {
      creators: matched.slice(0, request.limit),
      nextCursor: null,
      capabilities: this.capabilities,
      rejected: sampleCreators
        .filter((c) => !matched.includes(c))
        .map((c) => ({ ref: c.username, reason: 'Outside the follower range or country for this request.' })),
    };
  }
}

/**
 * Adapters that exist as interfaces only. They are not operational in this build
 * and say so: each requires credentials, contracts or platform approval that the
 * product does not have.
 */
export class NotConfiguredProvider extends BaseProvider {
  constructor(
    readonly id: string,
    readonly label: string,
    readonly source: DataSource,
    readonly capabilities: ProviderCapability[],
    readonly requirements: string[]
  ) {
    super();
  }

  protected isConfigured() {
    return false;
  }

  protected async run(): Promise<ProviderResponse> {
    throw new Error('Unreachable: run() is only called once isConfigured() is true.');
  }
}

export const metaMarketplaceProvider = new NotConfiguredProvider(
  'meta_creator_marketplace',
  'Meta Creator Marketplace',
  {
    id: 'meta_creator_marketplace',
    label: 'Meta Creator Marketplace',
    permission: 'licensed',
    scope:
      'Creator discovery and eligible content where the account and app hold the required access. Not an unrestricted directory of Instagram accounts.',
    requiresAccess: true,
  },
  ['discovery', 'profile', 'content', 'audience'],
  [
    'Meta app review with the relevant Creator Marketplace permissions',
    'Business verification',
    'Per-tenant OAuth connection',
    'Documented data-use policy matching Meta platform terms',
  ]
);

export const approvedProviderAdapter = new NotConfiguredProvider(
  'approved_provider',
  'Approved data provider',
  {
    id: 'approved_provider',
    label: 'Approved data provider',
    permission: 'licensed',
    scope: 'Metric and discovery data under a commercial licence with the provider.',
    requiresAccess: true,
  },
  ['discovery', 'metrics', 'audience'],
  ['Signed data licence', 'API credentials', 'Agreed retention and re-use terms']
);

export const creatorAuthorisedAdapter = new NotConfiguredProvider(
  'creator_authorised',
  'Creator-authorised connection',
  {
    id: 'creator_authorised',
    label: 'Creator-authorised connection',
    permission: 'creator_authorised',
    scope: 'Insights the creator explicitly grants through an OAuth connection.',
    requiresAccess: true,
  },
  ['metrics', 'audience', 'contact', 'rates'],
  ['Creator OAuth consent flow', 'Token storage and rotation', 'Revocation handling']
);

export const creatorRegistrationAdapter = new NotConfiguredProvider(
  'creator_registration',
  'Creator registration',
  {
    id: 'creator_registration',
    label: 'Creator registration',
    permission: 'self_declared',
    scope: 'Profile, rates, location and campaign preferences supplied by the creator.',
    requiresAccess: true,
  },
  ['profile', 'rates', 'contact'],
  ['Application form persistence (database)', 'Consent record']
);

export const allProviders = [
  new SampleDatasetProvider(),
  metaMarketplaceProvider,
  approvedProviderAdapter,
  creatorAuthorisedAdapter,
  creatorRegistrationAdapter,
];
