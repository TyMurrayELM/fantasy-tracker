// What one owner owes or is owed, and the pay link built from it. The
// tracker's rows (app/page.js) and the pay links (app/pay) both read this,
// so a link can never ask for a different amount than the row shows.
//
// A pay link is /pay/<owner>?j=<n>: a page with one big Venmo button, whose
// preview in Messages is a card (app/pay/[owner]/card) with the amount and
// one of that owner's jokes from config.js. Nothing is stored: the amount is
// worked out from Sleeper and config.js each time the link is opened.

import { leagueConfig, teamsData, awardWinners, paidOwners, sentOwners, payQuips } from '../config';

export const usd = (n, cents = false) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: cents ? 2 : 0,
    maximumFractionDigits: cents ? 2 : 0,
  }).format(n);
export const signed = (n) => (n > 0 ? `+${usd(n)}` : usd(n));

// Everything one team earns or owes, itemised so the row and the expanded
// breakdown never disagree.
export function ledgerFor(team) {
  const lines = [{ label: 'Buy-in', amount: -leagueConfig.buyIn }];
  if (team.isFirstPlace) lines.push({ label: '1st place', amount: leagueConfig.firstPlace });
  if (team.isSecondPlace) lines.push({ label: '2nd place', amount: leagueConfig.secondPlace });
  if (team.isSeasonChamp) lines.push({ label: 'Regular-season champ', amount: leagueConfig.regularSeasonChamp, note: awardWinners.seasonChamp });
  if (team.isROY) lines.push({ label: 'OROY', amount: leagueConfig.oroy, note: awardWinners.oroy });
  if (team.isHighScoringNonQB) lines.push({ label: 'Top non-QB', amount: leagueConfig.highScoringNonQB, note: awardWinners.highScoringNonQB });
  if (team.isHighScoringQB) lines.push({ label: 'Top QB', amount: leagueConfig.highScoringQB, note: awardWinners.highScoringQB });
  const highs = (team.highWeeks ?? []).length;
  if (highs > 0) {
    lines.push({
      label: `Weekly high × ${highs}`,
      amount: highs * leagueConfig.weeklyHigh,
      note: `W${team.highWeeks.join(', W')}`,
    });
  }
  const net = lines.reduce((s, l) => s + l.amount, 0);
  return { lines, net };
}

/** 'Tyler M' -> 'tyler-m': the owner's part of a pay link. */
export const ownerSlug = (owner) => String(owner).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

/** Every owner the tracker knows (config.js), for matching a link's slug. */
export function ownerFromSlug(slug) {
  const owners = new Set([...teamsData.map((t) => t.owner), ...Object.values(leagueConfig.sleeper?.owners ?? {})]);
  for (const o of owners) if (ownerSlug(o) === String(slug).toLowerCase()) return o;
  return null;
}

/** A league row from Sleeper merged with config.js's award flags, as the tracker's rows are. */
export function withFlags(team) {
  const blank = { isSeasonChamp: false, isFirstPlace: false, isSecondPlace: false, isROY: false, isHighScoringNonQB: false, isHighScoringQB: false, highWeeks: [] };
  return { ...blank, ...(teamsData.find((t) => t.owner === team.owner) ?? {}), ...team };
}

/** owes: dollars still to pay (0 when paid or in the black). */
export function payState(team) {
  const { lines, net } = ledgerFor(team);
  const paid = paidOwners.includes(team.owner);
  const sent = sentOwners.includes(team.owner);
  return { lines, net, paid, sent, owes: net < 0 && !paid ? -net : 0 };
}

/**
 * The words the pay links and the tracker put on the dues deadline
 * (config.js: duesDeadline, the kickoff that starts the league playoffs)
 * at a given moment; null with no deadline set. Days are counted in the
 * league's time zone, so "tonight" is the same on the server as on a phone.
 * The jokes stay: each has a kicker of its own beside the owner's joke.
 */
export function deadlineState(now = Date.now()) {
  const at = Date.parse(leagueConfig.duesDeadline ?? '');
  if (!Number.isFinite(at)) return null;
  if (now >= at) {
    return {
      past: true,
      tag: 'Past due',
      line: 'the playoffs kicked off without it',
      sentence: 'Past due: the playoffs kicked off without it.',
      kicker: 'Interest is accruing in the group chat.',
    };
  }
  const timeZone = leagueConfig.timeZone ?? 'America/Denver';
  const fmt = (opts, t) => new Intl.DateTimeFormat('en-US', { timeZone, ...opts }).format(t);
  const day = (t) => fmt({ year: 'numeric', month: '2-digit', day: '2-digit' }, t);
  let when;
  if (day(now) === day(at)) when = Number(fmt({ hour: 'numeric', hourCycle: 'h23' }, at)) >= 17 ? 'tonight' : 'today';
  else if (at - now < 6 * 864e5) when = fmt({ weekday: 'long' }, at);
  else when = fmt({ month: 'short', day: 'numeric' }, at);
  return {
    past: false,
    tag: `Due ${when}`,
    line: 'before the playoffs kick off',
    sentence: `Due ${when}, before the playoffs kick off.`,
    kicker: 'Dues do not get a first-round bye.',
  };
}

/** Two to four of config.js's Venmo emojis, at random, no spaces. */
export function randomNote() {
  const pool = leagueConfig.venmoEmojis ?? [];
  if (!pool.length) return '⛳';
  const n = 2 + Math.floor(Math.random() * 3);
  return Array.from({ length: n }, () => pool[Math.floor(Math.random() * pool.length)]).join('');
}

/**
 * Venmo's pay screen on the commissioner's account with the amount and a
 * note filled in. Opens the app on a phone that has it; if Venmo ignores
 * the amount it still lands on his profile. Should a note ever have spaces,
 * they go as non-breaking spaces: Venmo hands an ordinary space to its app
 * as "+" and the app shows the plus signs (seen on Tyler's phone, 2026-12-16).
 */
export function venmoPayLink(amount, note = randomNote()) {
  const text = String(note ?? '').replace(/ /g, '\u00a0');
  return `https://venmo.com/${leagueConfig.venmoUsername}?txn=pay&amount=${amount}${text ? `&note=${encodeURIComponent(text)}` : ''}`;
}

// For an owner with no jokes of their own in config.js (a new season
// before they are rewritten). {amount} is filled in.
const STOCK_QUIPS = [
  'The league runs on Venmo, not vibes. {amount}.',
  'Your roster had a whole season to earn this back. It did not. {amount}.',
  'Dues are the one matchup you can still win. {amount}.',
];

export const quipCount = (owner) => (payQuips?.[owner]?.length ? payQuips[owner] : STOCK_QUIPS).length;

/** Joke number j (wraps) for an owner, with what they owe filled in. */
export function quipFor(owner, j, amount) {
  const list = payQuips?.[owner]?.length ? payQuips[owner] : STOCK_QUIPS;
  const n = Number.isInteger(j) && j >= 0 ? j % list.length : 0;
  return list[n].replaceAll('{amount}', usd(amount));
}

/** The link's joke number from its ?j= (anything odd is the first joke). */
export const quipIndex = (j) => {
  const n = Number.parseInt(Array.isArray(j) ? j[0] : j ?? '0', 10);
  return Number.isInteger(n) && n >= 0 && n < 50 ? n : 0;
};

export const payPath = (owner, j = 0) => `/pay/${ownerSlug(owner)}${j ? `?j=${j}` : ''}`;
