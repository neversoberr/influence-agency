import { NextResponse } from 'next/server';
import { hasDatabase } from '@/lib/db';

export const dynamic = 'force-dynamic';

export function GET() {
  return NextResponse.json({
    ok: true,
    service: 'influence-agency',
    database: hasDatabase ? 'configured' : 'not configured (demo data)',
    leadsWebhook: Boolean(process.env.LEADS_WEBHOOK_URL),
    timestamp: new Date().toISOString(),
  });
}
