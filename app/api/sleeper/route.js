// GET /api/sleeper — the league for the tracker's pages (app/lib/league.js
// reads Sleeper). The route is dynamic (the 14 MB player file can't go
// through Next's static/data cache) and the CDN holds the response for a
// minute.

import { NextResponse } from 'next/server';
import { loadLeague } from '../../lib/league';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

export async function GET() {
  try {
    return NextResponse.json(await loadLeague(), { headers: { 'Cache-Control': 's-maxage=60, stale-while-revalidate=300' } });
  } catch (e) {
    return NextResponse.json({ success: false, error: e instanceof Error ? e.message : String(e) }, { status: 502 });
  }
}
