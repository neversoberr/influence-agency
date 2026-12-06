import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().min(2, 'Name is too short').max(120),
  email: z.string().email('Enter a valid email'),
  password: z.string().min(8, 'Use at least 8 characters').max(200),
  role: z.enum(['BRAND', 'INFLUENCER']).default('BRAND'),
  companyName: z.string().max(160).optional(),
});

export const campaignSchema = z.object({
  title: z.string().min(3).max(160),
  description: z.string().max(4000).optional(),
  brief: z.string().max(8000).optional(),
  status: z.enum(['DRAFT', 'ACTIVE', 'COMPLETED', 'CANCELLED']).default('DRAFT'),
  budget: z.coerce.number().positive('Budget must be greater than zero'),
  currency: z.string().default('GBP'),
  startDate: z.coerce.date().optional(),
  endDate: z.coerce.date().optional(),
  deliverablesDue: z.coerce.date().optional(),
});

export const deliverableSchema = z.object({
  campaignId: z.string().uuid(),
  influencerId: z.string().uuid(),
  platform: z.enum(['INSTAGRAM', 'TIKTOK', 'YOUTUBE', 'TWITTER', 'FACEBOOK', 'LINKEDIN', 'SNAPCHAT']),
  type: z.string().min(2).max(120),
  description: z.string().max(4000).optional(),
  dueDate: z.coerce.date().optional(),
});

export const deliverableUpdateSchema = z.object({
  status: z
    .enum(['PENDING', 'SUBMITTED', 'APPROVED', 'REVISION_REQUESTED', 'REJECTED'])
    .optional(),
  submissionUrl: z.string().url().optional().nullable(),
  submissionNote: z.string().max(4000).optional().nullable(),
  feedback: z.string().max(4000).optional().nullable(),
  approvedAt: z.coerce.date().optional().nullable(),
});

export const invoiceSchema = z.object({
  campaignId: z.string().uuid().optional(),
  subtotal: z.coerce.number().nonnegative(),
  tax: z.coerce.number().nonnegative().default(0),
  total: z.coerce.number().nonnegative(),
  currency: z.string().default('GBP'),
  status: z.enum(['DRAFT', 'SENT', 'PAID', 'OVERDUE', 'CANCELLED']).default('DRAFT'),
  dueDate: z.coerce.date().optional(),
});

export const briefSchema = z.object({
  name: z.string().min(1, 'Tell us your name').max(120),
  email: z.string().email('Enter a work email'),
  company: z.string().max(160).optional(),
  website: z.string().max(200).optional(),
  budgetMin: z.coerce.number().int().nonnegative().optional(),
  budgetMax: z.coerce.number().int().nonnegative().optional(),
  platforms: z.array(z.string()).default([]),
  goals: z.string().max(2000).optional(),
  brief: z.string().max(6000).optional(),
  profileId: z.string().optional(),
});

/** Inbound campaign brief (brand / agency). */
export const campaignBriefSchema = z.object({
  name: z.string().min(2, 'Tell us who you are').max(120),
  email: z.string().email('A working email is required'),
  company: z.string().max(160).optional().or(z.literal('')),
  website: z.string().max(300).optional().or(z.literal('')),
  message: z.string().min(20, 'A little more detail, 20 characters minimum').max(6000),
  budget: z.string().min(1, 'Select a budget range').max(60),
  objective: z.string().max(60).optional().or(z.literal('')),
  niche: z.string().max(60).optional().or(z.literal('')),
  creator: z.string().max(60).optional().or(z.literal('')),
  creators: z.string().max(2000).optional().or(z.literal('')),
  estimate: z.string().max(40).optional().or(z.literal('')),
  consent: z.union([z.boolean(), z.literal('on')]).optional(),
});

/** Creator roster application. */
export const creatorApplicationSchema = z.object({
  name: z.string().min(1, 'Your name is required').max(120),
  email: z.string().email('A working email is required'),
  niche: z.string().min(1, 'Pick a primary niche').max(60),
  city: z.string().min(2, 'Where are you based?').max(120),
  platforms: z.array(z.string()).min(1, 'Add at least one platform'),
  audience: z.union([z.string(), z.number()]).optional(),
  link: z.string().url('A profile or portfolio link is required').max(300),
  bio: z.string().min(40, 'At least 40 characters').max(2000),
  rateMin: z.union([z.string(), z.number()]).optional(),
  consent: z.union([z.boolean(), z.literal('on')]).optional(),
});

export const applySchema = z.object({
  name: z.string().min(1).max(120),
  email: z.string().email(),
  headline: z.string().min(4).max(160),
  niche: z.string().min(2).max(80),
  bio: z.string().max(4000).optional(),
  website: z.string().max(200).optional(),
  platforms: z.array(z.string()).default([]),
  audienceSize: z.coerce.number().int().nonnegative().optional(),
  avgEngagement: z.coerce.number().nonnegative().max(100).optional(),
  rateMin: z.coerce.number().int().nonnegative().optional(),
  rateMax: z.coerce.number().int().nonnegative().optional(),
  country: z.string().max(80).optional(),
});

export type BriefInput = z.infer<typeof briefSchema>;
export type ApplyInput = z.infer<typeof applySchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type CampaignBriefInput = z.infer<typeof campaignBriefSchema>;
export type CreatorApplicationInput = z.infer<typeof creatorApplicationSchema>;
