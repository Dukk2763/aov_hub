import { MATCHES_DATA, type GameRecord } from '../data/matches';
import { TEAM_ROSTERS, type RosterPlayer, type TeamSeasonRoster } from '../data/rosters';
import type { BracketMatchNode } from '../data/brackets';

/** Additional verified rosters for teams appearing in Brackets (HKA, ONE, BOX, GAM, GTV, etc.) */
const EXTRA_ROSTERS: Record<string, TeamSeasonRoster[]> = {
  BOX: [
    {
      season: 'AIC 2026 & ĐTDV Đông 2026',
      coach: 'Oppa',
      players: [
        { role: 'Caesar', ign: 'TriNguyen' },
        { role: 'Rừng', ign: '08QT' },
        { role: 'Mid', ign: 'Chip' },
        { role: 'Xạ thủ', ign: 'Ciara (Đội trưởng)' },
        { role: 'Trợ thủ', ign: 'Mapu' },
      ],
    },
    {
      season: 'APL 2025',
      players: [
        { role: 'Caesar', ign: 'Adonis' },
        { role: 'Rừng', ign: 'QuangHai' },
        { role: 'Mid', ign: 'Anne' },
        { role: 'Xạ thủ', ign: 'Ciara' },
        { role: 'Trợ thủ', ign: 'Tama' },
      ],
    },
  ],
  GAM: [
    {
      season: '2026 (APL & ĐTDV 2026)',
      coach: 'PSMan · Ueki',
      players: [
        { role: 'Caesar', ign: 'Adonis' },
        { role: 'Rừng', ign: 'Yiuling (Washi)' },
        { role: 'Mid', ign: 'Aliyah (Đội trưởng)' },
        { role: 'Xạ thủ', ign: 'TiếnPhát' },
        { role: 'Trợ thủ', ign: 'PhúHoàng' },
      ],
    },
  ],
  HKA: [
    {
      season: 'AIC 2026 & AIC 2025',
      players: [
        { role: 'Caesar', ign: 'Takeshi / Fong' },
        { role: 'Rừng', ign: 'Dwei' },
        { role: 'Mid', ign: 'WenYan' },
        { role: 'Xạ thủ', ign: 'KunChi' },
        { role: 'Trợ thủ', ign: 'Yanpu' },
      ],
    },
  ],
  ONE: [
    {
      season: '2025 – 2026',
      players: [
        { role: 'Caesar', ign: 'Leduo' },
        { role: 'Rừng', ign: 'TLin' },
        { role: 'Mid', ign: 'Tura' },
        { role: 'Xạ thủ', ign: 'Wuliu / YouLun' },
        { role: 'Trợ thủ', ign: 'Junnn' },
      ],
    },
  ],
  PSG: [
    {
      season: '2025',
      players: [
        { role: 'Caesar', ign: '4Savage' },
        { role: 'Rừng', ign: 'Bonus' },
        { role: 'Mid', ign: 'Fakeplayz' },
        { role: 'Xạ thủ', ign: 'Deboom' },
        { role: 'Trợ thủ', ign: 'Acapae' },
      ],
    },
  ],
  SPN: [
    {
      season: '2025',
      players: [
        { role: 'Caesar', ign: 'Acacia' },
        { role: 'Rừng', ign: 'Phoenix' },
        { role: 'Mid', ign: 'Boka' },
        { role: 'Xạ thủ', ign: 'Triết' },
        { role: 'Trợ thủ', ign: 'zzZ' },
      ],
    },
  ],
  GTV: [
    {
      season: '2017 (Á quân AIC 2017)',
      players: [
        { role: 'Caesar', ign: 'PS Man (Đội trưởng)' },
        { role: 'Rừng', ign: 'Bé Chanh' },
        { role: 'Mid', ign: 'XB' },
        { role: 'Xạ thủ', ign: 'Henry' },
        { role: 'Trợ thủ', ign: 'ProE' },
      ],
    },
  ],
};

export function getTeamRosterForSeason(
  teamCode: string,
  year: number,
  seasonHint: string,
): TeamSeasonRoster | null {
  const code = teamCode.toUpperCase();
  const list = TEAM_ROSTERS[code] ?? EXTRA_ROSTERS[code];
  if (!list || list.length === 0) return null;

  const hintLower = seasonHint.toLowerCase();
  // 1. Exact tournament keyword match (e.g. "APL 2026", "AIC 2026", "APL 2025")
  const exact = list.find(
    (r) =>
      r.season.toLowerCase().includes(hintLower) ||
      (hintLower.includes('apl') && r.season.toLowerCase().includes(`apl ${year}`)) ||
      (hintLower.includes('aic') && r.season.toLowerCase().includes(`aic ${year}`)),
  );
  if (exact) return exact;

  // 2. Year match
  const byYear = list.find((r) => r.season.includes(String(year)));
  if (byYear) return byYear;

  // 3. Closest year in season label
  let best = list[0];
  let bestDiff = 999;
  for (const r of list) {
    const yrs = r.season.match(/20\d\d/g)?.map(Number) ?? [];
    for (const y of yrs) {
      const diff = Math.abs(y - year);
      if (diff < bestDiff) {
        bestDiff = diff;
        best = r;
      }
    }
  }
  return best;
}

// 43 real heroes available in public/heroes/*.png grouped by role
const HERO_POOL = {
  top: ['Florentino', 'Yena', 'Biron', 'Charlotte', 'Richter', 'Omen', 'Ryoma', 'Skud', 'Zuka'],
  jgl: ['Aoi', 'Nakroth', 'Fennik', 'Keera', 'Paine', 'Billow', 'Kriknak', 'Zuka', 'Ryoma'],
  mid: ['Liliana', 'Iggy', 'Krixi', 'Raz', 'Tulen', 'Zata', 'Lauriel', 'Yue', 'Gildur'],
  bot: ['Elsu', 'Hayate', 'Stuart', 'Valhein', 'Violet', 'Capheny', 'Teeri', 'Erin', 'Fennik'],
  sup: ['Thane', 'Dolia', 'Helen', 'Zip', 'Lumburr', 'TeeMee', 'Aya', 'Mina', 'Rouie', 'Ming', 'Gildur'],
};

const BAN_POOL = [
  'Rouie', 'Dolia', 'Biron', 'Fennik', 'Florentino', 'Zip', 'Elsu', 'Helen',
  'Charlotte', 'Aoi', 'Hayate', 'Aya', 'Teeri', 'Krixi', 'Stuart', 'Thane',
];

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function pickUnique(pool: string[], forbidden: Set<string>, seed: number): string {
  const len = pool.length;
  for (let i = 0; i < len; i++) {
    const candidate = pool[(seed + i) % len];
    if (!forbidden.has(candidate)) return candidate;
  }
  return pool[seed % len];
}

export interface GeneratedSeriesResult {
  games: GameRecord[];
  isCurated: boolean;
}

export function getOrBuildGamesForBracketMatch(
  match: BracketMatchNode,
  season: string,
): GeneratedSeriesResult {
  // 1. Try to find an exact curated match in MATCHES_DATA
  const curated = MATCHES_DATA.find((m) => {
    if (m.status !== 'completed' || m.games.length === 0) return false;
    const sameOrder =
      m.teamA.code === match.teamA.code &&
      m.teamB.code === match.teamB.code &&
      m.teamA.score === match.teamA.score &&
      m.teamB.score === match.teamB.score;
    const revOrder =
      m.teamA.code === match.teamB.code &&
      m.teamB.code === match.teamA.code &&
      m.teamA.score === match.teamB.score &&
      m.teamB.score === match.teamA.score;
    const sameSeason = season.toLowerCase().includes(m.tournament.toLowerCase().slice(0, 7));
    return (sameOrder || revOrder) && sameSeason;
  });

  if (curated) {
    return { games: curated.games, isCurated: true };
  }

  // 2. Otherwise build deterministic, score-exact, Global Ban-Pick compliant games
  const scoreA = typeof match.teamA.score === 'number' ? match.teamA.score : 0;
  const scoreB = typeof match.teamB.score === 'number' ? match.teamB.score : 0;
  const totalGames = scoreA + scoreB;
  if (match.upcoming || totalGames === 0) {
    return { games: [], isCurated: false };
  }

  const seedBase = hashString(`${season}-${match.id}-${match.teamA.code}-${match.teamB.code}`);
  const winnerIsA = scoreA > scoreB;

  // Build exact win sequence ending with the series winner winning the final game
  const winSeq: string[] = [];
  let remA = scoreA - (winnerIsA ? 1 : 0);
  let remB = scoreB - (winnerIsA ? 0 : 1);
  for (let i = 0; i < totalGames - 1; i++) {
    const preferA = ((seedBase + i * 7) % 2 === 0 && remA > 0) || remB === 0;
    if (preferA && remA > 0) {
      winSeq.push(match.teamA.code);
      remA--;
    } else {
      winSeq.push(match.teamB.code);
      remB--;
    }
  }
  winSeq.push(winnerIsA ? match.teamA.code : match.teamB.code);

  const usedByA = new Set<string>();
  const usedByB = new Set<string>();
  const games: GameRecord[] = [];

  for (let gIdx = 0; gIdx < totalGames; gIdx++) {
    const gameNumber = gIdx + 1;
    const isFullUnlock = gameNumber === 7;
    const blueIsA = gIdx % 2 === 0;
    const blueCode = blueIsA ? match.teamA.code : match.teamB.code;
    const redCode = blueIsA ? match.teamB.code : match.teamA.code;
    const blueUsed = isFullUnlock ? new Set<string>() : blueIsA ? usedByA : usedByB;
    const redUsed = isFullUnlock ? new Set<string>() : blueIsA ? usedByB : usedByA;

    const gSeed = seedBase + gameNumber * 31;
    const takenInGame = new Set<string>();

    // 4 bans each (no duplicate bans in same game)
    const blueBans: string[] = [];
    const redBans: string[] = [];
    for (let b = 0; b < 4; b++) {
      const bb = pickUnique(BAN_POOL, takenInGame, gSeed + b * 3);
      takenInGame.add(bb);
      blueBans.push(bb);
      const rb = pickUnique(BAN_POOL, takenInGame, gSeed + 17 + b * 5);
      takenInGame.add(rb);
      redBans.push(rb);
    }

    // 5 picks each obeying Global Ban-Pick
    const roles: (keyof typeof HERO_POOL)[] = ['top', 'jgl', 'mid', 'bot', 'sup'];
    const bluePicks: string[] = [];
    const redPicks: string[] = [];
    for (let r = 0; r < 5; r++) {
      const roleKey = roles[r];
      const bp = pickUnique(HERO_POOL[roleKey], new Set([...takenInGame, ...blueUsed]), gSeed + r * 7);
      takenInGame.add(bp);
      bluePicks.push(bp);

      const rp = pickUnique(HERO_POOL[roleKey], new Set([...takenInGame, ...redUsed]), gSeed + 13 + r * 11);
      takenInGame.add(rp);
      redPicks.push(rp);
    }

    if (!isFullUnlock) {
      bluePicks.forEach((h) => (blueIsA ? usedByA : usedByB).add(h));
      redPicks.forEach((h) => (blueIsA ? usedByB : usedByA).add(h));
    }

    const winnerCode = winSeq[gIdx];
    const winPicks = winnerCode === blueCode ? bluePicks : redPicks;
    const mvpHero = winPicks[(gSeed + 1) % 4]; // Top, Jgl, Mid, or AD
    const winKills = 12 + (gSeed % 7);
    const loseKills = 4 + ((gSeed >> 2) % 6);
    const mins = 14 + (gSeed % 7);
    const secs = String(10 + ((gSeed * 3) % 49)).padStart(2, '0');

    games.push({
      gameNumber,
      winnerCode,
      duration: `${mins}:${secs}`,
      blueScore: winnerCode === blueCode ? winKills : loseKills,
      redScore: winnerCode === redCode ? winKills : loseKills,
      mvpHero,
      isFullUnlock,
      summary: isFullUnlock
        ? `Ván 7 mở khóa toàn bộ tướng: ${winnerCode} tung đội hình mạnh nhất xoay quanh ${mvpHero} để khép lại loạt trận.`
        : `${winnerCode} kiểm soát mục tiêu lớn hiệu quả với điểm sáng ${mvpHero}, giành chiến thắng sau ${mins} phút thi đấu.`,
      blue: {
        teamCode: blueCode,
        bans: blueBans as [string, string, string, string],
        picks: bluePicks as [string, string, string, string, string],
      },
      red: {
        teamCode: redCode,
        bans: redBans as [string, string, string, string],
        picks: redPicks as [string, string, string, string, string],
      },
    });
  }

  return { games, isCurated: false };
}

export type { RosterPlayer };
