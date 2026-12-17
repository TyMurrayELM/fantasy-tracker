// GET /pay/<owner>/card?j=<n> — the picture a pay link shows in Messages
// and at the top of its page (app/pay/[owner]/page.js): who owes what, when
// it is due (a loud "DUE TONIGHT" under the amount, "PAST DUE" in red once
// the playoffs have kicked off), the team, the joke, and "Tap to pay on
// Venmo" so it reads as a button. Drawn
// fresh each time, so it follows the tracker; a phone that already
// previewed the link keeps the picture it fetched then.

import { ImageResponse } from 'next/og';
import { leagueConfig } from '../../../config';
import { loadPayLink } from '../../../lib/payLink';
import { usd } from '../../../lib/dues';

export const dynamic = 'force-dynamic';

// The card's font has no emoji, and a team name can be nothing else
const plain = (s) => String(s ?? '').replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, '').replace(/\s+/g, ' ').trim();

export async function GET(request, { params }) {
  const { owner } = await params;
  const p = await loadPayLink(owner, new URL(request.url).searchParams.get('j'));
  if (!p) return new Response('Not found', { status: 404 });
  const teamName = plain(p.team.name);
  const sub = [teamName && teamName !== p.owner ? teamName : null, p.record].filter(Boolean).join(' · ');
  const quip = p.quip ?? (p.net < 0 ? 'Paid in full. A model citizen.' : 'Nothing owed. The league pays you.');
  const quipSize = quip.length > 150 ? 36 : quip.length > 100 ? 40 : 46;
  const due = p.deadline;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '56px 64px', background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', color: '#f8fafc', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 28, color: '#94a3b8' }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex' }}>{`${p.league} · ${p.season} dues`}</div>
            {sub ? <div style={{ display: 'flex', fontSize: 24, color: '#64748b', marginTop: 6 }}>{sub}</div> : null}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', background: '#008CFF', color: '#fff', fontWeight: 700, fontSize: 30, padding: '12px 28px', borderRadius: 999 }}>{p.owes > 0 ? 'Tap to pay on Venmo' : `venmo @${leagueConfig.venmoUsername}`}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', fontSize: 92, fontWeight: 800, letterSpacing: -2, lineHeight: 1 }}>
            <span>{p.owner}</span>
            {p.owes > 0 ? (
              <>
                <span style={{ color: '#94a3b8', fontWeight: 500, margin: '0 22px' }}>owes</span>
                <span style={{ color: '#fbbf24' }}>{usd(p.owes)}</span>
              </>
            ) : (
              <span style={{ color: '#34d399', marginLeft: 22 }}>is settled up</span>
            )}
          </div>
          {due ? (
            <div style={{ display: 'flex', alignItems: 'center', marginTop: 22 }}>
              <div style={{ display: 'flex', background: due.past ? '#ef4444' : '#fbbf24', color: due.past ? '#fff' : '#0f172a', fontWeight: 800, fontSize: 34, letterSpacing: 1, padding: '8px 22px', borderRadius: 12 }}>{due.tag.toUpperCase()}</div>
              <div style={{ display: 'flex', fontSize: 34, fontWeight: 600, color: due.past ? '#fca5a5' : '#fde68a', marginLeft: 20 }}>{due.line}</div>
            </div>
          ) : null}
        </div>
        <div style={{ display: 'flex', fontSize: quipSize, lineHeight: 1.25, color: '#e2e8f0', borderLeft: '6px solid #008CFF', paddingLeft: 26 }}>{quip}</div>
      </div>
    ),
    { width: 1200, height: 630, headers: { 'Cache-Control': 'public, max-age=60, s-maxage=60' } },
  );
}
