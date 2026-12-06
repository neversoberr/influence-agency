import type { DemoCreator } from '@/lib/roster';
import { commission } from '@/lib/site';

/**
 * Indicative budget maths for the planner.
 *
 * Every figure derives from the roster rate cards plus the published commercial
 * rules (20% commission charged to the brand, usage and amplification as
 * percentages of the creator fee). Labels say "indicative" everywhere because
 * rates are always negotiated per deliverable.
 */

export const USAGE_OPTIONS = [
  { id: 'none', label: 'Organic only', detail: 'Creator posts, no paid reuse', rate: 0 },
  { id: 'paid', label: 'Paid media — 3 months', detail: 'Whitelisting / Spark Ads', rate: 0.15 },
  { id: 'perpetual', label: 'Perpetual usage', detail: 'Any channel, no expiry', rate: 0.25 },
] as const;

export type UsageId = (typeof USAGE_OPTIONS)[number]['id'];

export const UTILISATION_OPTIONS = [
  { id: 'full', label: 'Full fee per asset', rate: 1 },
  { id: 'multi', label: '30% per extra asset', rate: 0.3 },
  { id: 'integration', label: 'Integration, 60%', rate: 0.6 },
] as const;

export type UtilisationId = (typeof UTILISATION_OPTIONS)[number]['id'];

export type PlannerInput = {
  creatorId: string;
  assets: number;
  utilisation: UtilisationId;
  usage: UsageId;
};

export type LineEstimate = {
  creatorId: string;
  creatorFee: number;
  usageFee: number;
  commission: number;
  total: number;
};

export function baseFeeFor(creator: DemoCreator) {
  return Math.round((creator.rateMin + creator.rateMax) / 2);
}

export function estimateLine(creator: DemoCreator, input: Omit<PlannerInput, 'creatorId'>): LineEstimate {
  const utilisation = UTILISATION_OPTIONS.find((u) => u.id === input.utilisation) ?? UTILISATION_OPTIONS[0];
  const usage = USAGE_OPTIONS.find((u) => u.id === input.usage) ?? USAGE_OPTIONS[0];
  const assets = Math.max(1, Math.min(12, input.assets || 1));

  const base = baseFeeFor(creator);
  // First asset at the tier rate, each extra asset at the utilisation rate.
  const creatorFee = Math.round(base * utilisation.rate * (1 + (assets - 1) * 0.3));
  const usageFee = Math.round(creatorFee * usage.rate);
  const commissionFee = Math.round((creatorFee + usageFee) * commission.agency);
  return {
    creatorId: creator.id,
    creatorFee,
    usageFee,
    commission: commissionFee,
    total: creatorFee + usageFee + commissionFee,
  };
}

export type PlannerTotals = {
  lines: LineEstimate[];
  creatorFees: number;
  usageFees: number;
  commissionTotal: number;
  total: number;
  reach: number;
  averageEngagement: number;
  costPerThousand: number;
};

export function estimatePlan(creators: DemoCreator[], inputs: PlannerInput[]): PlannerTotals {
  const byId = new Map(creators.map((c) => [c.id, c]));
  const lines: LineEstimate[] = [];
  let reach = 0;
  let weightedEngagement = 0;

  for (const input of inputs) {
    const creator = byId.get(input.creatorId);
    if (!creator) continue;
    lines.push(estimateLine(creator, input));
    reach += creator.followers;
    weightedEngagement += creator.engagement * creator.followers;
  }

  const creatorFees = lines.reduce((s, l) => s + l.creatorFee, 0);
  const usageFees = lines.reduce((s, l) => s + l.usageFee, 0);
  const commissionTotal = lines.reduce((s, l) => s + l.commission, 0);
  const total = creatorFees + usageFees + commissionTotal;

  return {
    lines,
    creatorFees,
    usageFees,
    commissionTotal,
    total,
    reach,
    averageEngagement: reach ? Math.round((weightedEngagement / reach) * 10) / 10 : 0,
    costPerThousand: reach ? Math.round((total / (reach / 1000)) * 100) / 100 : 0,
  };
}

export const BUDGET_BANDS = [
  'Under £2,000',
  '£2,000 – £5,000',
  '£5,000 – £10,000',
  '£10,000 – £25,000',
  '£25,000+',
] as const;

/** Maps an estimated total onto the budget band label the brief form expects. */
export function bandFor(total: number): string {
  if (total < 2000) return BUDGET_BANDS[0];
  if (total < 5000) return BUDGET_BANDS[1];
  if (total < 10000) return BUDGET_BANDS[2];
  if (total < 25000) return BUDGET_BANDS[3];
  return BUDGET_BANDS[4];
}
