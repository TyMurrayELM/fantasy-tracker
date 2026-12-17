// /pay/<owner> — the link the commissioner texts to someone who owes dues
// (rules: app/lib/dues.js; made from a team's row on the tracker). Its
// preview in Messages is the card beside it (card/route.js); the page shows
// the same card, when the dues are due, and one big button that opens Venmo
// on his account with the amount filled in. A button, not a redirect: a link previewer reads the
// card of whatever page a link ends on, and a forward to Venmo can open
// Venmo's website instead of its app.

import Link from 'next/link';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { leagueConfig } from '../../config';
import { loadPayLink } from '../../lib/payLink';
import { signed, usd, venmoPayLink } from '../../lib/dues';

export const dynamic = 'force-dynamic';

const cardPath = (p) => `/pay/${p.slug}/card?j=${p.j}`;

async function load(props) {
  const [{ owner }, query] = await Promise.all([props.params, props.searchParams]);
  return loadPayLink(owner, query?.j);
}

export async function generateMetadata(props) {
  const p = await load(props);
  if (!p) return { title: 'Dues Tracker', robots: { index: false, follow: false } };
  // The deadline leads: Messages shows the title under the card
  const due = p.deadline;
  const title = !p.owes
    ? `${p.owner} is settled up`
    : due
      ? `${due.tag}: ${p.owner} owes ${usd(p.owes)} in league dues. Tap to pay`
      : `Tap to pay: ${p.owner}, ${usd(p.owes)} in league dues`;
  const description = p.owes ? `${due ? `${due.sentence} ` : ''}${p.quip} Tap to pay on Venmo.` : `${p.league}, ${p.season} season.`;
  // A previewer needs the card's full address
  const h = await headers();
  const host = h.get('x-forwarded-host') ?? h.get('host');
  const image = `${host ? `${h.get('x-forwarded-proto') ?? 'https'}://${host}` : ''}${cardPath(p)}`;
  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: { type: 'website', siteName: 'Dues Tracker', title, description, images: [{ url: image, width: 1200, height: 630, alt: title }] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export default async function PayPage(props) {
  const p = await load(props);
  if (!p) notFound();
  const amount = usd(p.owes);
  const due = p.deadline;
  return (
    <main className="mx-auto max-w-xl px-4 py-6">
      {/* eslint-disable-next-line @next/next/no-img-element -- drawn by card/route.js at 1200x630 */}
      <img src={cardPath(p)} alt={p.owes ? `${p.owner} owes ${amount}${due ? `. ${due.sentence}` : ''}` : `${p.owner} is settled up`} width={1200} height={630} className="h-auto w-full rounded-xl ring-1 ring-slate-200 dark:ring-slate-800" />
      {p.owes > 0 ? (
        <>
          {due && (
            <p className={`mt-4 rounded-xl px-4 py-3 text-center text-sm ${due.past ? 'bg-red-50 text-red-800 dark:bg-red-900/30 dark:text-red-200' : 'bg-amber-50 text-amber-900 dark:bg-amber-900/30 dark:text-amber-100'}`}>
              <span className="font-bold">{due.sentence}</span> {due.kicker}
            </p>
          )}
          <a
            href={venmoPayLink(p.owes)}
            className="mt-4 flex items-center justify-center gap-3 rounded-xl px-5 py-4 text-lg font-bold text-white active:opacity-90"
            style={{ backgroundColor: '#008CFF' }}
          >
            {/* The Venmo mark: a blue V on white */}
            <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden="true">
              <rect width="32" height="32" rx="7" fill="#fff" />
              <path
                transform="translate(5.2 5.2) scale(0.9)"
                fill="#008CFF"
                d="M21.772 1.2c.796 1.317 1.154 2.674 1.154 4.388 0 5.466-4.666 12.565-8.454 17.552H5.822L2.354 2.395l7.572-.719 1.834 14.757c1.713-2.791 3.827-7.178 3.827-10.169 0-1.637-.28-2.752-.718-3.67z"
              />
            </svg>
            Pay {amount} on Venmo
          </a>
          <p className="mt-2 text-center text-sm text-slate-500 dark:text-slate-400">
            Opens Venmo on <span className="font-semibold">@{leagueConfig.venmoUsername}</span> with {amount} filled in.
          </p>
        </>
      ) : (
        <p className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-center text-sm font-semibold text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200">
          {p.net < 0 ? `Paid. Thanks, ${p.owner}.` : p.net > 0 ? `Nothing to pay: the league owes ${p.owner} ${usd(p.net)}.` : 'Nothing to pay.'}
        </p>
      )}

      <div className="mt-5 rounded-xl bg-white px-4 py-3 ring-1 ring-slate-200/70 dark:bg-slate-900 dark:ring-slate-800">
        <div className="mb-1.5 text-[11px] uppercase tracking-wide text-slate-400">The math · {p.team.name}</div>
        <div className="space-y-1 text-sm tabular-nums">
          {p.lines.map((l) => (
            <div key={l.label} className="flex justify-between gap-3">
              <span className="truncate text-slate-600 dark:text-slate-300">
                {l.label}
                {l.note ? <span className="text-slate-400"> · {l.note}</span> : null}
              </span>
              <span className={l.amount < 0 ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'}>{signed(l.amount)}</span>
            </div>
          ))}
          <div className="mt-1.5 flex justify-between gap-3 border-t border-slate-200 pt-1.5 font-semibold dark:border-slate-700">
            <span>Net</span>
            <span className={p.net >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}>{signed(p.net)}</span>
          </div>
        </div>
      </div>
      <p className="mt-5 text-center text-sm">
        <Link href="/" className="font-semibold text-sky-600 hover:underline dark:text-sky-400">See the whole league</Link>
      </p>
    </main>
  );
}
