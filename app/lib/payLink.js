// What a pay link shows (rules: app/lib/dues.js): the owner's team as the
// tracker has it right now, what they owe, when it is due and their joke.
// Server only. The
// page and its card both call this, so they always agree. If Sleeper can't
// be read the numbers saved in config.js stand in, as on the tracker.

import { cache } from 'react';
import { leagueConfig, teamsData } from '../config';
import { loadLeague } from './league';
import { deadlineState, ownerFromSlug, payState, quipFor, quipIndex, withFlags } from './dues';

const league = cache(async () => {
  try { return await loadLeague({ light: true }); } catch { return null; }
});

/** null for a slug that is no owner in this league. */
export async function loadPayLink(slug, j) {
  const owner = ownerFromSlug(slug);
  if (!owner) return null;
  const live = await league();
  const row = live?.teams.find((t) => t.owner === owner) ?? teamsData.find((t) => t.owner === owner);
  if (!row) return null;
  const team = withFlags(row);
  const state = payState(team);
  const n = quipIndex(j);
  return {
    owner,
    slug,
    j: n,
    team,
    ...state,
    quip: state.owes ? quipFor(owner, n, state.owes) : null,
    deadline: state.owes ? deadlineState() : null,
    league: live?.league ?? 'Fantasy football',
    season: live?.season ?? leagueConfig.season,
    record: team.wins == null ? null : `${team.wins}-${team.losses}${team.ties ? `-${team.ties}` : ''}`,
  };
}
