// Configuration file for easy season updates
// Edit this file to update team data, prizes, and payment information

export const leagueConfig = {
  // Prize structure
  buyIn: 186,
  firstPlace: 952,
  secondPlace: 290,
  regularSeasonChamp: 185,
  oroy: 65,
  highScoringNonQB: 65,
  highScoringQB: 65,
  weeklyHigh: 17,

  // Payment information
  venmoUsername: 'TylerMurray',
  venmoUrl: 'https://venmo.com/TylerMurray',
  // A pay link fills in a random few of these as the note on Venmo's screen,
  // a new mix each time the link is opened. Emojis only (Tyler, 2026-12-16):
  // Venmo's app showed a note's spaces as plus signs.
  venmoEmojis: ['⛳', '🏌️', '🍺', '🍻'],
  
  // Season year (for display)
  season: '2026',

  // Dues are due by the start of the league playoffs: the kickoff of week
  // 15's first game, Thursday 2026-12-17 at 6:15 PM Mountain (SF at LAC).
  // The pay links and the tracker say "Due tonight" up to this moment and
  // "Past due" after it (app/lib/dues.js). Reset or remove each season.
  duesDeadline: '2026-12-18T01:15:00Z',
  // Where the league's days are counted from, for "tonight"
  timeZone: 'America/Denver',

  // Sleeper league — standings, records, points and weekly highs come from
  // the public API. 'owners' maps each Sleeper display name to the owner
  // name used in teamsData / paidOwners / sentOwners below.
  sleeper: {
    leagueId: '1327677681654824960',
    owners: {
      murrmanty: 'Tyler M',
      TeamJokic: 'Collin',
      PartyArty: 'Art',
      ChocolateEclair: 'Rich',
      tziskin: 'Tyler Z',
      FloorBangers: 'Renaldo',
      ElOso83: 'Jon',
      PDickson: 'Pat',
      BrettBrown: 'Brett',
      RyanKoenigsberg: 'Ryan',
    },
    // Teams whose owner has left the league on Sleeper, by roster number.
    // The team shows as "Open Team" (Tyler, 2026-12-22); the name here only
    // keeps this season's dues and pay link on the person who ran them up.
    // Roster 9 was Brett's. Remove once someone takes the team over.
    departed: { 9: 'Brett' },
  },

  // Fallbacks when Sleeper is unreachable (the API normally supplies these)
  // Last completed NFL week — later weeks show greyed out on the weekly-high grid
  currentWeek: 1,

  // League shape
  weeks: 14,        // regular-season weeks that pay a weekly high
  playoffSpots: 6,  // teams above the playoff line
};

// Team data - update this for each new season
// 2026: team names carried over from 2025 as placeholders — replace with this year's names
export const teamsData = [
  {
    name: 'Nabers Know My Name',
    owner: 'Ryan',
    pf: '0',
    pa: '0',
    isSeasonChamp: true,
    isFirstPlace: false,
    isSecondPlace: false,
    isROY: false,
    isHighScoringNonQB: false,
    isHighScoringQB: false,
    highWeeks: []
  },
  {
    name: 'FloorBangers',
    owner: 'Renaldo',
    pf: '0',
    pa: '0',
    isSeasonChamp: false,
    isFirstPlace: false,
    isSecondPlace: false,
    isROY: false,
    isHighScoringNonQB: false,
    isHighScoringQB: true,
    highWeeks: []
  },
  {
    name: "Jag'n Off",
    owner: 'Tyler M',
    pf: '0',
    pa: '0',
    isSeasonChamp: false,
    isFirstPlace: false,
    isSecondPlace: false,
    isROY: false,
    isHighScoringNonQB: false,
    isHighScoringQB: false,
    highWeeks: []
  },
  {
    name: 'ChocolateEclair',
    owner: 'Rich',
    pf: '0',
    pa: '0',
    isSeasonChamp: false,
    isFirstPlace: false,
    isSecondPlace: false,
    isROY: false,
    isHighScoringNonQB: false,
    isHighScoringQB: false,
    highWeeks: []
  },
  {
    name: 'Jokic',
    owner: 'Collin',
    pf: '0',
    pa: '0',
    isSeasonChamp: false,
    isFirstPlace: false,
    isSecondPlace: false,
    isROY: false,
    isHighScoringNonQB: false,
    isHighScoringQB: false,
    highWeeks: []
  },
  {
    name: 'PDickson',
    owner: 'Pat',
    pf: '0',
    pa: '0',
    isSeasonChamp: false,
    isFirstPlace: false,
    isSecondPlace: false,
    isROY: false,
    isHighScoringNonQB: false,
    isHighScoringQB: false,
    highWeeks: []
  },
  {
    name: 'Herbert, Henry & Assoc.',
    owner: 'Jon',
    pf: '0',
    pa: '0',
    isSeasonChamp: false,
    isFirstPlace: false,
    isSecondPlace: false,
    isROY: false,
    isHighScoringNonQB: false,
    isHighScoringQB: false,
    highWeeks: []
  },
  {
    name: 'The Life of a Throwboy',
    owner: 'Brett',
    pf: '0',
    pa: '0',
    isSeasonChamp: false,
    isFirstPlace: false,
    isSecondPlace: false,
    isROY: false,
    isHighScoringNonQB: false,
    isHighScoringQB: false,
    highWeeks: []
  },
  {
    name: 'Tua Girls One Darty Cup',
    owner: 'Art',
    pf: '0',
    pa: '0',
    isSeasonChamp: false,
    isFirstPlace: false,
    isSecondPlace: false,
    isROY: false,
    isHighScoringNonQB: true,
    isHighScoringQB: false,
    highWeeks: []
  },
  {
    name: 'Chappelle Moan',
    owner: 'Tyler Z',
    pf: '0',
    pa: '0',
    isSeasonChamp: false,
    isFirstPlace: false,
    isSecondPlace: false,
    isROY: false,
    isHighScoringNonQB: false,
    isHighScoringQB: false,
    highWeeks: []
  }
];

// Next season's draft order, first pick first, by owner name
// ('Open Team' has no owner right now). null = not settled yet. The four
// teams that missed the 2026 playoffs pick in reverse order of the final
// regular-season standings (10th place picks 1st), then the two knocked out
// in the first round, all on Tyler's word (2026-12-22). Those two swapped
// after the week 16 game between them: the winner picks 5th (2026-12-29).
// Picks 7-10 to come.
// Written down here, not worked out from Sleeper, so it can't move.
export const draftOrder = {
  season: '2027',
  picks: [
    { owner: 'Pat', finish: 'Finished 10th, 3-11' },
    { owner: 'Collin', finish: 'Finished 9th, 6-8' },
    { owner: 'Jon', finish: 'Finished 8th, 7-7' },
    { owner: 'Open Team', finish: 'Finished 7th, 7-7' },
    { owner: 'Tyler M', finish: 'Out in the first round, 8-6', noted: true },
    { owner: 'Tyler Z', finish: 'Out in the first round, 7-7', noted: true },
    null, null, null, null,
  ],
  // Shown under the list; the picks marked 'noted' carry its asterisk
  footnote: 'Tyler M picks 5th and Tyler Z 6th because Tyler M beat Tyler Z in the 5th-place game in week 16, 180.42 to 156.80.',
};

// Award winners - update these each season (and the matching is… flags in teamsData above)
// 2026, set 2026-12-16 after week 14: Ryan won the regular season at 10-4,
// and the two scoring awards are the tracker's own totals over the 14
// regular-season weeks. OROY is the NFL's award, not out until February.
export const awardWinners = {
  seasonChamp: '10-4',
  oroy: '',
  highScoringNonQB: 'Jahmyr Gibbs (353 pts)',
  highScoringQB: 'Joe Burrow (356 pts)'
};

// Owners who have paid - update as payments come in
export const paidOwners = ['Tyler Z', 'Tyler M', 'Collin', 'Rich', 'Pat', 'Renaldo', 'Jon', 'Art'];

// Owners who have sent money (for positive balances) - update as payments are sent
export const sentOwners = [];

// Jokes for the pay links (app/lib/dues.js): each owner's link shows one on
// its card, and "Another joke" in the tracker steps through them. {amount}
// becomes what the owner owes when the link is opened. Written in December
// 2026 from the final regular-season numbers on Sleeper: rewrite or empty
// this each season (an owner with none gets a stock line).
export const payQuips = {
  Ryan: [
    'Best record, most points, four weekly highs, and the season still ends with a bill. First place costs {amount}.',
    'You took the weekly high four times and the league still wants {amount} back. Bijan Al-Gaib giveth; the commissioner taketh.',
    '10-4 and 2,424 points. The only thing your roster has not put up this year is {amount}.',
  ],
  Rich: [
    'Six quarterbacks on the roster, two of them on IR, and Tyler Shough scored 186 on your bench. The one thing you have not stashed is {amount}.',
    'You own six quarterbacks and zero team names. Put {amount} toward one of those problems.',
    'Tyler Shough scored 186 points for your bench this year. Your bench is in the black. You are not: {amount}.',
  ],
  'Tyler Z': [
    'Third-most points in the league and a 7-7 record to show for it. Trailer Park Relations: a lot going on, not much coming of it. {amount}.',
    'Six quarterbacks rostered and one weekly high. That works out to a lot of quarterbacks per dollar won. {amount}.',
    'Goff and St. Brown combined for 539 points and you still finished .500. Detroit did its part. Your turn: {amount}.',
  ],
  Art: [
    'Four of your top five scorers are running backs and your quarterback is 38-year-old Kirk Cousins. A 2012 offense at 2026 prices: {amount}.',
    'Jahmyr Gibbs scored 353 points for you and the team went 7-7. He carried you all year. Carry {amount} over to Venmo.',
    'Your team name is a boxing glove and a steak. Your record is 7-7. Your balance is {amount}. Only one of those is funny.',
  ],
  Renaldo: [
    '236.86 in Week 8, the biggest week anyone had all year, and you finished 7-7. BigTeamBigRings, medium results. {amount}.',
    'Burrow and McCaffrey combined for 641 points and the league still scored more on you than on anyone else. Rough year. Rougher: {amount}.',
    'Weekly highs in Weeks 7 and 8, back to back, and none since. The rings are on backorder; the dues are not. {amount}.',
  ],
  Brett: [
    'You won the weekly high in Weeks 13 and 14 and missed the playoffs anyway. Team name checks out. Sell the Team, then send {amount}.',
    'Josh Allen and Brock Purdy gave you 668 points and you are watching the playoffs from the couch. The couch costs {amount}.',
    'Three weekly highs and seventh place. You peaked in exactly the three weeks it paid. Net damage: {amount}.',
  ],
  Jon: [
    'Fewest points scored against you in the whole league and Kyler\u2019s Revenge Tour still finished 7-7, outside the playoffs. Last stop on the tour is Venmo: {amount}.',
    'You posted an 88.0 this year, the lowest score any team had in any week. The dues are a bit more than that: {amount}.',
    'Jaxon Smith-Njigba scored 337 points for you. Your top quarterback gave you 142. One man band, full price ticket: {amount}.',
  ],
  Collin: [
    'Team name: Jokic. Record: 6-8. Jokic would have at least passed the {amount} to the open man by now.',
    'A.J. Brown, McLaurin, Goedert and Penix all on your IR at once. The roster is on injured reserve; your Venmo is not. {amount}.',
    'Named after a three-time MVP, finished ninth of ten. The triple-double this year is 6 wins, 8 losses and {amount}.',
  ],
  Pat: [
    'Mahomes and Stroud put up 575 points for you and you went 3-11. That is genuinely hard to do. Paying {amount} is easy.',
    'Last in points, last in the standings, and 42-year-old Aaron Rodgers scored 113 on your bench. Even he showed up. {amount}.',
    '3-11 with Patrick Mahomes. Somewhere in there is a lesson, and it costs {amount}.',
  ],
  'Tyler M': [
    'Paying yourself {amount} is the only matchup you are guaranteed to win this week.',
  ],
};
