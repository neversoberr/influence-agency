const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('password123', 10);

  // Create admin user
  const admin = await prisma.user.upsert({
    where: { email: 'admin@influenceagency.com' },
    update: {},
    create: {
      email: 'admin@influenceagency.com',
      password: passwordHash,
      name: 'Agency Admin',
      role: 'ADMIN',
    },
  });

  // Create a brand user
  const brandUser = await prisma.user.upsert({
    where: { email: 'brand@nike.com' },
    update: {},
    create: {
      email: 'brand@nike.com',
      password: passwordHash,
      name: 'Sarah Johnson',
      role: 'BRAND',
    },
  });

  await prisma.brand.create({
    data: {
      userId: brandUser.id,
      companyName: 'Nike',
      website: 'https://nike.com',
      industry: 'Sportswear',
      contactName: 'Sarah Johnson',
      phone: '+1-555-0100',
      address: '1 Bowerman Drive, Beaverton, OR 97005',
    },
  });

  // Create an influencer user
  const influencerUser = await prisma.user.upsert({
    where: { email: 'creator@example.com' },
    update: {},
    create: {
      email: 'creator@example.com',
      password: passwordHash,
      name: 'Maya Rodriguez',
      role: 'INFLUENCER',
    },
  });

  const influencer = await prisma.influencer.create({
    data: {
      userId: influencerUser.id,
      stageName: 'MayaStyle',
      realName: 'Maya Rodriguez',
      email: 'creator@example.com',
      phone: '+1-555-0199',
      bio: 'Fashion and lifestyle content creator based in Los Angeles. Sharing daily outfits, styling tips, and travel adventures.',
      location: 'Los Angeles, CA',
      headline: 'Fashion & Lifestyle Influencer',
      categories: ['fashion', 'lifestyle', 'travel'],
      minRate: 5000,
      maxRate: 15000,
      availability: true,
      totalFollowers: 250000,
      avgEngagement: 4.2,
      platforms: {
        create: [
          {
            platform: 'INSTAGRAM',
            handle: '@mayastyle',
            url: 'https://instagram.com/mayastyle',
            followers: 250000,
            engagementRate: 4.2,
            isPrimary: true,
          },
          {
            platform: 'TIKTOK',
            handle: '@mayastyle',
            url: 'https://tiktok.com/@mayastyle',
            followers: 180000,
            engagementRate: 6.1,
            isPrimary: false,
          },
        ],
      },
      mediaKitItems: {
        create: [
          {
            title: 'Spring 2024 Collection',
            type: 'photo',
            url: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80',
            description: 'Featured in Vogue Spring editorial',
          },
        ],
      },
    },
  });

  // Create a second influencer
  const influencerUser2 = await prisma.user.upsert({
    where: { email: 'travelguy@example.com' },
    update: {},
    create: {
      email: 'travelguy@example.com',
      password: passwordHash,
      name: 'David Chen',
      role: 'INFLUENCER',
    },
  });

  await prisma.influencer.create({
    data: {
      userId: influencerUser2.id,
      stageName: 'WanderDavid',
      realName: 'David Chen',
      email: 'travelguy@example.com',
      phone: '+1-555-0299',
      bio: 'Travel photographer and videographer. Exploring the world one city at a time.',
      location: 'Bali, Indonesia',
      headline: 'Travel & Adventure Creator',
      categories: ['travel', 'photography', 'adventure'],
      minRate: 3000,
      maxRate: 10000,
      availability: true,
      totalFollowers: 180000,
      avgEngagement: 5.8,
      platforms: {
        create: [
          {
            platform: 'INSTAGRAM',
            handle: '@wanderdavid',
            url: 'https://instagram.com/wanderdavid',
            followers: 180000,
            engagementRate: 5.8,
            isPrimary: true,
          },
          {
            platform: 'YOUTUBE',
            handle: 'WanderDavid',
            url: 'https://youtube.com/c/WanderDavid',
            followers: 95000,
            engagementRate: 3.4,
            isPrimary: false,
          },
        ],
      },
    },
  });

  console.log('Seed data created successfully!');
  console.log('Admin: admin@influenceagency.com / password123');
  console.log('Brand: brand@nike.com / password123');
  console.log('Influencer: creator@example.com / password123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });