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
