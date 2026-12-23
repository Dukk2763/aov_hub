import realDraftsRaw from '../data/realDrafts.json';
import realSwissRaw from '../data/realAic2026Matches.json';

export interface VerifiedDraftSide {
  teamCode: string;
  bans: string[];
  picks: string[];
}

export interface VerifiedGameRecord {
  gameNumber: number;
  winnerCode: string;
  duration: string;
  mvpPlayer: string;
  isFullUnlock?: boolean;
  blue: VerifiedDraftSide;
  red: VerifiedDraftSide;
}

export type RealTournamentKey =
  | 'aic-2026'
  | 'aic-2026-swiss'
  | 'apl-2026'
  | 'aog-winter-2026'
  | 'rpl-winter-2026'
  | 'gcs-summer-2026'
  | 'gcs-spring-2026'
  | 'aog-winter-2025'
  | 'aog-spring-2025'
  | 'rpl-winter-2025'
  | 'rpl-summer-2025'
  | 'gcs-summer-2025'
  | 'apl-2025'
  | 'apl-2024'
  | 'apl-2023'
  | 'apl-2022';

export interface VerifiedMatchRecord {
  id: string;
  tournamentKey: RealTournamentKey;
  tournamentLabel: string;
  stage: string;
  date: string;
  format: string;
  vod?: string;
  teamA: { code: string; name: string; score: number };
  teamB: { code: string; name: string; score: number };
  games: VerifiedGameRecord[];
}

const TEAM_NAMES: Record<string, string> = {
  FPL: 'FPT Polytechnic',
  BME: 'BOOM Esports VN',
  SGP: 'Saigon Phantom',
  FL: 'FPT x Flash',
  BOX: 'Box Gaming',
  GAM: 'GAM Esports',
  VGM: 'One Star Esports',
  BRU: 'Buriram United',
  FS: 'FULL SENSE',
  BAC: 'Bacon Time',
  EA: 'eArena',
  TEN: 'Tenacity',
  TLN: 'Talon',
  KOG: 'King of Gamers Club',
  PSG: 'PSG Esports',
  ANK: 'ANK Gaming',
  DCG: 'Deep Cross Gaming',
  FW: 'WANIN Flash Wolves',
  HKA: 'Hong Kong Attitude',
  ONE: 'ONE Team',
  BMG: 'BanMei Gaming',
  SLX: 'SOLYX',
  KG: 'Kagendra',
};

const TOURNAMENT_LABELS: Record<string, string> = {
  'aic-2026': 'AIC 2026 Playoffs',
  'aic-2026-swiss': 'AIC 2026 Swiss',
  'apl-2026': 'APL 2026 Playoffs',
  'aog-winter-2026': 'ĐTDV Đông 2026',
  'rpl-winter-2026': 'RPL Winter 2026',
  'gcs-summer-2026': 'GCS Summer 2026',
  'gcs-spring-2026': 'GCS Spring 2026',
  'aog-winter-2025': 'ĐTDV Đông 2025',
  'aog-spring-2025': 'ĐTDV Xuân 2025',
  'rpl-winter-2025': 'RPL Winter 2025',
  'rpl-summer-2025': 'RPL Summer 2025',
  'gcs-summer-2025': 'GCS Summer 2025',
  'apl-2025': 'APL 2025 Playoffs',
  'apl-2024': 'APL 2024 Playoffs',
  'apl-2023': 'APL 2023 Playoffs',
  'apl-2022': 'APL 2022 Playoffs',
};

interface RawDraftMatch {
  matchId: string;
  date: string;
  teamA: string;
  teamB: string;
  scoreA: number;
  scoreB: number;
  games: VerifiedGameRecord[];
}

export interface RawSwissMatch {
  id: string;
  round: string;
  date: string;
  format: string;
  vod: string;
  teamA: { code: string; name: string; score: number };
  teamB: { code: string; name: string; score: number };
  games: VerifiedGameRecord[];
}

export const AIC_2026_SWISS_MATCHES: RawSwissMatch[] = realSwissRaw as RawSwissMatch[];

const realDraftsMap = realDraftsRaw as Record<string, Record<string, RawDraftMatch>>;

export function findRealBracketMatch(
  bracketId: string,
  codeA: string,
  codeB: string,
  scoreA: number | string,
  scoreB: number | string,
): VerifiedGameRecord[] | null {
  const sA = Number(scoreA);
  const sB = Number(scoreB);
  const bucket = realDraftsMap[bracketId];

  if (bucket) {
    const exact1 = bucket[`${codeA}-${codeB}-${sA}-${sB}`];
    if (exact1) return exact1.games;
    const exact2 = bucket[`${codeB}-${codeA}-${sB}-${sA}`];
    if (exact2) return exact2.games;

    // Fallback: match by team pair inside same bracket
    for (const m of Object.values(bucket)) {
      const same =
        (m.teamA === codeA && m.teamB === codeB && m.scoreA === sA && m.scoreB === sB) ||
        (m.teamA === codeB && m.teamB === codeA && m.scoreA === sB && m.scoreB === sA);
      if (same) return m.games;
    }
  }

  // Also check AIC 2026 Swiss Stage real matches when clicking from Swiss tree
  if (bracketId === 'aic-2026') {
    for (const sm of AIC_2026_SWISS_MATCHES) {
      const same =
        (sm.teamA.code === codeA &&
          sm.teamB.code === codeB &&
          sm.teamA.score === sA &&
          sm.teamB.score === sB) ||
        (sm.teamA.code === codeB &&
          sm.teamB.code === codeA &&
          sm.teamA.score === sB &&
          sm.teamB.score === sA);
      if (same) return sm.games;
    }
  }

  return null;
}

/** Build unified list of ALL 87 real matches (376 real games) */
export const ALL_VERIFIED_MATCHES: VerifiedMatchRecord[] = (() => {
  const list: VerifiedMatchRecord[] = [];

  // 1. All 54 Playoffs matches (ordered newest first)
  const order: RealTournamentKey[] = [
    'aic-2026',
    'aog-winter-2026',
    'rpl-winter-2026',
    'gcs-summer-2026',
    'apl-2026',
    'gcs-spring-2026',
    'aog-winter-2025',
    'rpl-winter-2025',
    'gcs-summer-2025',
    'apl-2025',
    'aog-spring-2025',
    'rpl-summer-2025',
    'apl-2024',
    'apl-2023',
    'apl-2022',
  ];

  for (const key of order) {
    const bucket = realDraftsMap[key];
    if (!bucket) continue;
    const entries = Object.values(bucket).reverse();
    for (const m of entries) {
      const maxScore = Math.max(m.scoreA, m.scoreB);
      list.push({
        id: `${key}-${m.matchId}-${m.teamA}-${m.teamB}`,
        tournamentKey: key,
        tournamentLabel: TOURNAMENT_LABELS[key] || key,
        stage: `Playoffs (${m.matchId})`,
        date: m.date ? m.date.split(' - ')[0] : key.slice(-4),
        format: maxScore >= 4 ? 'Bo7' : 'Bo5',
        teamA: { code: m.teamA, name: TEAM_NAMES[m.teamA] || m.teamA, score: m.scoreA },
        teamB: { code: m.teamB, name: TEAM_NAMES[m.teamB] || m.teamB, score: m.scoreB },
        games: m.games,
      });
    }
  }

  // 2. All 33 AIC 2026 Swiss matches
  interface RawSwiss {
    id: string;
    round: string;
    date: string;
    format: string;
    vod: string;
    teamA: { code: string; name: string; score: number };
    teamB: { code: string; name: string; score: number };
    games: VerifiedGameRecord[];
  }
  for (const sm of [...(realSwissRaw as RawSwiss[])].reverse()) {
    list.push({
      id: sm.id,
      tournamentKey: 'aic-2026-swiss',
      tournamentLabel: 'AIC 2026 Swiss',
      stage: sm.round,
      date: sm.date,
      format: sm.format,
      vod: sm.vod,
      teamA: { code: sm.teamA.code, name: sm.teamA.name, score: sm.teamA.score },
      teamB: { code: sm.teamB.code, name: sm.teamB.name, score: sm.teamB.score },
      games: sm.games,
    });
  }

  return list;
})();

export interface HeroStatRow {
  hero: string;
  picks: number;
  bans: number;
  wins: number;
  losses: number;
  presencePct: number;
  winRatePct: number;
}

export interface PlayerMvpStat {
  player: string;
  mvpCount: number;
  teams: string[];
}

export function computeHeroAndPlayerStats(filterKey: 'ALL' | RealTournamentKey) {
  const matches =
    filterKey === 'ALL'
      ? ALL_VERIFIED_MATCHES
      : ALL_VERIFIED_MATCHES.filter((m) => m.tournamentKey === filterKey);

  let totalGames = 0;
  const heroMap = new Map<string, { picks: number; bans: number; wins: number; losses: number }>();
  const mvpMap = new Map<string, { count: number; teams: Set<string> }>();

  const getHero = (name: string) => {
    const clean = name.trim();
    if (!heroMap.has(clean)) heroMap.set(clean, { picks: 0, bans: 0, wins: 0, losses: 0 });
    return heroMap.get(clean)!;
  };

  for (const m of matches) {
    for (const g of m.games) {
      totalGames++;
      const blueWon = g.winnerCode === g.blue.teamCode;

      for (const h of g.blue.bans.filter(Boolean)) getHero(h).bans++;
      for (const h of g.red.bans.filter(Boolean)) getHero(h).bans++;

      for (const h of g.blue.picks.filter(Boolean)) {
        const s = getHero(h);
        s.picks++;
        if (blueWon) s.wins++;
        else s.losses++;
      }
      for (const h of g.red.picks.filter(Boolean)) {
        const s = getHero(h);
        s.picks++;
        if (!blueWon) s.wins++;
        else s.losses++;
      }

      if (g.mvpPlayer && g.mvpPlayer.trim() && g.mvpPlayer.trim() !== '-') {
        const p = g.mvpPlayer.trim();
        if (!mvpMap.has(p)) mvpMap.set(p, { count: 0, teams: new Set() });
        const entry = mvpMap.get(p)!;
        entry.count++;
        entry.teams.add(g.winnerCode);
      }
    }
  }

  const heroes: HeroStatRow[] = [...heroMap.entries()]
    .map(([hero, s]) => ({
      hero,
      picks: s.picks,
      bans: s.bans,
      wins: s.wins,
      losses: s.losses,
      presencePct: totalGames > 0 ? Math.min(100, Math.round(((s.picks + s.bans) / totalGames) * 100)) : 0,
      winRatePct: s.picks > 0 ? Math.round((s.wins / s.picks) * 100) : 0,
    }))
    .sort((a, b) => b.picks + b.bans - (a.picks + a.bans) || b.picks - a.picks);

  const mvps: PlayerMvpStat[] = [...mvpMap.entries()]
    .map(([player, v]) => ({
      player,
      mvpCount: v.count,
      teams: [...v.teams],
    }))
    .sort((a, b) => b.mvpCount - a.mvpCount)
    .slice(0, 20);

  return { totalMatches: matches.length, totalGames, heroes, mvps };
}
