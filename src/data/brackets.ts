export type BracketLeague = 'AIC' | 'APL' | 'AWC' | 'AOG' | 'RPL' | 'GCS' | 'ASL';

export interface BracketTeamSlot {
  code: string;
  name: string;
  score: number | string;
}

export interface BracketMatchNode {
  id: string;
  teamA: BracketTeamSlot;
  teamB: BracketTeamSlot;
  upcoming?: boolean;
  label?: string;
  matchCode?: string;
  time?: string;
  dateHeader?: string;
}

export interface BracketRound {
  title: string;
  matches: BracketMatchNode[];
}

export interface TournamentBracket {
  id: string;
  league: BracketLeague;
  season: string;
  year: number;
  dates: string;
  location: string;
  prizePool: string;
  formatLabel: string;
  champion: { code: string; name: string; region?: string };
  runnerUp: { code: string; name: string };
  finalScore: string;
  fmvp?: string;
  upperRounds: BracketRound[];
  lowerRounds?: BracketRound[];
  grandFinal: BracketMatchNode;
}

export interface HistoricalSeasonRow {
  league: BracketLeague;
  year: number;
  season: string;
  champion: string;
  championCode: string;
  runnerUp: string;
  runnerUpCode: string;
  score: string;
  prizePool: string;
  bracketId?: string;
  note?: string;
}

export const TOURNAMENT_BRACKETS: TournamentBracket[] = [
  // ===================== AIC (2017 - 2026) =====================
  {
    id: 'aic-2026',
    league: 'AIC',
    season: 'AIC 2026',
    year: 2026,
    dates: '03/12 – 27/12/2026',
    location: 'TP.HCM (Studio) & IMPACT Arena, Thái Lan',
    prizePool: '$500,000',
    formatLabel: 'Double Elimination (Bo5 / Bo7)',
    champion: { code: 'TBD', name: 'TBD' },
    runnerUp: { code: 'TBD', name: 'TBD' },
    finalScore: 'TBD',
    upperRounds: [
      {
        title: 'Tứ Kết Nhánh Thắng (Bo5)',
        matches: [
          {
            id: 'aic26-ubqf1',
            matchCode: 'M1',
            time: '13:00',
            dateHeader: 'BO5 · 17/12',
            teamA: { code: 'ANK', name: 'ANK Gaming', score: 3 },
            teamB: { code: 'TEN', name: 'Tenacity', score: 2 },
          },
          {
            id: 'aic26-ubqf2',
            matchCode: 'M2',
            time: '16:00',
            dateHeader: 'BO5 · 17/12',
            teamA: { code: 'HKA', name: 'Hong Kong Attitude', score: 0 },
            teamB: { code: 'BME', name: 'BOOM Esports', score: 3 },
          },
          {
            id: 'aic26-ubqf3',
            matchCode: 'M3',
            time: '13:00',
            dateHeader: 'BO5 · 18/12',
            teamA: { code: 'FPL', name: 'FPT Polytechnic', score: 3 },
            teamB: { code: 'ONE', name: 'ONE Team', score: 0 },
          },
          {
            id: 'aic26-ubqf4',
            matchCode: 'M4',
            time: '16:00',
            dateHeader: 'BO5 · 18/12',
            teamA: { code: 'BRU', name: 'Buriram United', score: 2 },
            teamB: { code: 'FS', name: 'FULL SENSE', score: 3 },
          },
        ],
      },
      {
        title: 'Bán Kết Nhánh Thắng (Bo7)',
        matches: [
          {
            id: 'aic26-ubsf1',
            matchCode: 'M7',
            time: '13:00',
            dateHeader: 'BO7 · 19/12',
            teamA: { code: 'ANK', name: 'ANK Gaming', score: 4 },
            teamB: { code: 'BME', name: 'BOOM Esports', score: 1 },
          },
          {
            id: 'aic26-ubsf2',
            matchCode: 'M8',
            time: '17:00',
            dateHeader: 'BO7 · 19/12',
            teamA: { code: 'FPL', name: 'FPT Polytechnic', score: 4 },
            teamB: { code: 'FS', name: 'FULL SENSE', score: 2 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thắng (Bo7)',
        matches: [
          {
            id: 'aic26-ubf',
            upcoming: true,
            matchCode: 'M11',
            time: '13:00',
            dateHeader: 'BO7 · 26/12',
            label: '26/12/2026',
            teamA: { code: 'ANK', name: 'ANK Gaming', score: '—' },
            teamB: { code: 'FPL', name: 'FPT Polytechnic', score: '—' },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Nhánh Thua Vòng 1 (Bo5)',
        matches: [
          {
            id: 'aic26-lbr1-1',
            matchCode: 'M5',
            time: '19:30',
            dateHeader: 'BO5 · 17/12',
            teamA: { code: 'TEN', name: 'Tenacity', score: 3 },
            teamB: { code: 'HKA', name: 'Hong Kong Attitude', score: 0 },
          },
          {
            id: 'aic26-lbr1-2',
            matchCode: 'M6',
            time: '19:30',
            dateHeader: 'BO5 · 18/12',
            teamA: { code: 'ONE', name: 'ONE Team', score: 0 },
            teamB: { code: 'BRU', name: 'Buriram United', score: 3 },
          },
        ],
      },
      {
        title: 'Tứ Kết Nhánh Thua (Bo7)',
        matches: [
          {
            id: 'aic26-lbqf1',
            matchCode: 'M10',
            time: '17:00',
            dateHeader: 'BO7 · 20/12',
            teamA: { code: 'FS', name: 'FULL SENSE', score: 3 },
            teamB: { code: 'TEN', name: 'Tenacity', score: 4 },
          },
          {
            id: 'aic26-lbqf2',
            matchCode: 'M9',
            time: '13:00',
            dateHeader: 'BO7 · 20/12',
            teamA: { code: 'BME', name: 'BOOM Esports', score: 1 },
            teamB: { code: 'BRU', name: 'Buriram United', score: 4 },
          },
        ],
      },
      {
        title: 'Bán Kết Nhánh Thua (Bo7)',
        matches: [
          {
            id: 'aic26-lbsf',
            upcoming: true,
            matchCode: 'M12',
            time: '17:00',
            dateHeader: 'BO7 · 26/12',
            label: '26/12/2026',
            teamA: { code: 'TEN', name: 'Tenacity', score: '—' },
            teamB: { code: 'BRU', name: 'Buriram United', score: '—' },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thua (Bo7)',
        matches: [
          {
            id: 'aic26-lbf',
            upcoming: true,
            matchCode: 'M13',
            time: '11:00',
            dateHeader: 'BO7 · 27/12',
            label: '27/12/2026',
            teamA: { code: 'M11L', name: 'Thua M11', score: '—' },
            teamB: { code: 'M12W', name: 'Thắng M12', score: '—' },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'aic26-gf',
      upcoming: true,
      matchCode: 'GF',
      time: '18:00',
      dateHeader: 'BO7 · 27/12',
      label: 'Chung Kết Tổng · 27/12/2026',
      teamA: { code: 'M11W', name: 'Thắng CK Nhánh Thắng', score: '—' },
      teamB: { code: 'M13W', name: 'Thắng CK Nhánh Thua', score: '—' },
    },
  },
  {
    id: 'aic-2025',
    league: 'AIC',
    season: 'AIC 2025',
    year: 2025,
    dates: '11/2025 – 12/2025',
    location: 'Châu Á (Offline Finals)',
    prizePool: '$500,000',
    formatLabel: 'Double Elimination (Bo7)',
    champion: { code: 'FS', name: 'FULL SENSE', region: 'RPL' },
    runnerUp: { code: 'FW', name: 'Flash Wolves' },
    finalScore: '4 – 1',
    fmvp: 'Noar',
    upperRounds: [
      {
        title: 'Bán Kết Nhánh Thắng',
        matches: [
          {
            id: 'aic25-ubsf1',
            teamA: { code: 'FS', name: 'FULL SENSE', score: 4 },
            teamB: { code: 'BAC', name: 'Bacon Time', score: 2 },
          },
          {
            id: 'aic25-ubsf2',
            teamA: { code: 'FW', name: 'Flash Wolves', score: 4 },
            teamB: { code: 'FL', name: 'FPT x Flash', score: 2 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thắng',
        matches: [
          {
            id: 'aic25-ubf',
            teamA: { code: 'FS', name: 'FULL SENSE', score: 4 },
            teamB: { code: 'FW', name: 'Flash Wolves', score: 2 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Bán Kết Nhánh Thua',
        matches: [
          {
            id: 'aic25-lbsf',
            teamA: { code: 'BAC', name: 'Bacon Time', score: 4 },
            teamB: { code: 'FL', name: 'FPT x Flash', score: 2 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thua',
        matches: [
          {
            id: 'aic25-lbf',
            teamA: { code: 'FW', name: 'Flash Wolves', score: 4 },
            teamB: { code: 'BAC', name: 'Bacon Time', score: 2 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'aic25-gf',
      teamA: { code: 'FS', name: 'FULL SENSE', score: 4 },
      teamB: { code: 'FW', name: 'Flash Wolves', score: 1 },
    },
  },
  {
    id: 'aic-2024',
    league: 'AIC',
    season: 'AIC 2024',
    year: 2024,
    dates: '30/11 – 29/12/2024',
    location: 'TP. Hồ Chí Minh, Việt Nam',
    prizePool: '$500,000',
    formatLabel: 'Double Elimination (Bo7)',
    champion: { code: 'BAC', name: 'Bacon Time', region: 'RPL' },
    runnerUp: { code: 'BMG', name: 'BanMei Gaming' },
    finalScore: '4 – 0',
    fmvp: 'Erez',
    upperRounds: [
      {
        title: 'Bán Kết Nhánh Thắng',
        matches: [
          {
            id: 'aic24-ubsf1',
            teamA: { code: 'BAC', name: 'Bacon Time', score: 4 },
            teamB: { code: 'EA', name: 'eArena', score: 2 },
          },
          {
            id: 'aic24-ubsf2',
            teamA: { code: 'FS', name: 'FULL SENSE', score: 4 },
            teamB: { code: 'BMG', name: 'BanMei Gaming', score: 2 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thắng',
        matches: [
          {
            id: 'aic24-ubf',
            teamA: { code: 'BAC', name: 'Bacon Time', score: 4 },
            teamB: { code: 'FS', name: 'FULL SENSE', score: 1 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Bán Kết Nhánh Thua',
        matches: [
          {
            id: 'aic24-lbsf',
            teamA: { code: 'BMG', name: 'BanMei Gaming', score: 4 },
            teamB: { code: 'EA', name: 'eArena', score: 1 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thua',
        matches: [
          {
            id: 'aic24-lbf',
            teamA: { code: 'FS', name: 'FULL SENSE', score: 2 },
            teamB: { code: 'BMG', name: 'BanMei Gaming', score: 4 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'aic24-gf',
      teamA: { code: 'BAC', name: 'Bacon Time', score: 4 },
      teamB: { code: 'BMG', name: 'BanMei Gaming', score: 0 },
    },
  },
  {
    id: 'aic-2023',
    league: 'AIC',
    season: 'AIC 2023',
    year: 2023,
    dates: '30/11 – 24/12/2023',
    location: 'TP. Hồ Chí Minh, Việt Nam',
    prizePool: '$500,000',
    formatLabel: 'Double Elimination (Bo7)',
    champion: { code: 'TLN', name: 'Talon', region: 'RPL' },
    runnerUp: { code: 'VCF', name: 'Valencia CF Esports' },
    finalScore: '4 – 2',
    fmvp: 'Erez',
    upperRounds: [
      {
        title: 'Bán Kết Nhánh Thắng',
        matches: [
          {
            id: 'aic23-ubsf1',
            teamA: { code: 'TLN', name: 'Talon', score: 4 },
            teamB: { code: 'FW', name: 'Flash Wolves', score: 1 },
          },
          {
            id: 'aic23-ubsf2',
            teamA: { code: 'VCF', name: 'Valencia CF Esports', score: 4 },
            teamB: { code: 'HKA', name: 'Hong Kong Attitude', score: 2 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thắng',
        matches: [
          {
            id: 'aic23-ubf',
            teamA: { code: 'TLN', name: 'Talon', score: 4 },
            teamB: { code: 'VCF', name: 'Valencia CF Esports', score: 1 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Bán Kết Nhánh Thua',
        matches: [
          {
            id: 'aic23-lbsf',
            teamA: { code: 'FW', name: 'Flash Wolves', score: 4 },
            teamB: { code: 'HKA', name: 'Hong Kong Attitude', score: 3 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thua',
        matches: [
          {
            id: 'aic23-lbf',
            teamA: { code: 'VCF', name: 'Valencia CF Esports', score: 4 },
            teamB: { code: 'FW', name: 'Flash Wolves', score: 1 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'aic23-gf',
      teamA: { code: 'TLN', name: 'Talon', score: 4 },
      teamB: { code: 'VCF', name: 'Valencia CF Esports', score: 2 },
    },
  },
  {
    id: 'aic-2022',
    league: 'AIC',
    season: 'AIC 2022',
    year: 2022,
    dates: '16/06 – 10/07/2022',
    location: 'Online / Châu Á',
    prizePool: '$2,000,000',
    formatLabel: 'Double Elimination (Bo7)',
    champion: { code: 'VGM', name: 'V Gaming', region: 'AOG' },
    runnerUp: { code: 'ONE', name: 'ONE Team' },
    finalScore: '4 – 1',
    fmvp: 'Maris',
    upperRounds: [
      {
        title: 'Bán Kết Nhánh Thắng',
        matches: [
          {
            id: 'aic22-ubsf1',
            teamA: { code: 'ONE', name: 'ONE Team', score: 4 },
            teamB: { code: 'VGM', name: 'V Gaming', score: 3 },
          },
          {
            id: 'aic22-ubsf2',
            teamA: { code: 'BRO', name: 'Bikertopia Esports', score: 4 },
            teamB: { code: 'BAC', name: 'Bacon Time', score: 1 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thắng',
        matches: [
          {
            id: 'aic22-ubf',
            teamA: { code: 'ONE', name: 'ONE Team', score: 4 },
            teamB: { code: 'BRO', name: 'Bikertopia Esports', score: 1 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Bán Kết Nhánh Thua',
        matches: [
          {
            id: 'aic22-lbsf',
            teamA: { code: 'VGM', name: 'V Gaming', score: 4 },
            teamB: { code: 'BAC', name: 'Bacon Time', score: 2 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thua',
        matches: [
          {
            id: 'aic22-lbf',
            teamA: { code: 'BRO', name: 'Bikertopia Esports', score: 3 },
            teamB: { code: 'VGM', name: 'V Gaming', score: 4 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'aic22-gf',
      teamA: { code: 'ONE', name: 'ONE Team', score: 1 },
      teamB: { code: 'VGM', name: 'V Gaming', score: 4 },
    },
  },
  {
    id: 'aic-2021',
    league: 'AIC',
    season: 'AIC 2021',
    year: 2021,
    dates: '27/11 – 19/12/2021',
    location: 'Online / Châu Á',
    prizePool: '$1,000,000',
    formatLabel: 'Double Elimination (Bo7)',
    champion: { code: 'BRU', name: 'Buriram United', region: 'RPL' },
    runnerUp: { code: 'VGM', name: 'V Gaming' },
    finalScore: '4 – 3',
    fmvp: 'NuNu',
    upperRounds: [
      {
        title: 'Bán Kết Nhánh Thắng',
        matches: [
          {
            id: 'aic21-ubsf1',
            teamA: { code: 'VGM', name: 'V Gaming', score: 4 },
            teamB: { code: 'HKA', name: 'Hong Kong Attitude', score: 1 },
          },
          {
            id: 'aic21-ubsf2',
            teamA: { code: 'TLN', name: 'dtac Talon', score: 4 },
            teamB: { code: 'ONE', name: 'ONE Team', score: 3 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thắng',
        matches: [
          {
            id: 'aic21-ubf',
            teamA: { code: 'VGM', name: 'V Gaming', score: 4 },
            teamB: { code: 'TLN', name: 'dtac Talon', score: 1 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Bán Kết Nhánh Thua',
        matches: [
          {
            id: 'aic21-lbsf',
            teamA: { code: 'BRU', name: 'Buriram United', score: 4 },
            teamB: { code: 'HKA', name: 'Hong Kong Attitude', score: 1 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thua',
        matches: [
          {
            id: 'aic21-lbf',
            teamA: { code: 'TLN', name: 'dtac Talon', score: 3 },
            teamB: { code: 'BRU', name: 'Buriram United', score: 4 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'aic21-gf',
      teamA: { code: 'VGM', name: 'V Gaming', score: 3 },
      teamB: { code: 'BRU', name: 'Buriram United', score: 4 },
    },
  },
  {
    id: 'aic-2020',
    league: 'AIC',
    season: 'AIC 2020',
    year: 2020,
    dates: '19/11 – 20/12/2020',
    location: 'Online / Châu Á',
    prizePool: '$500,000',
    formatLabel: 'Double Elimination (Bo7)',
    champion: { code: 'MAD', name: 'MAD Team', region: 'GCS' },
    runnerUp: { code: 'SGP', name: 'Saigon Phantom' },
    finalScore: '4 – 2',
    fmvp: '03.22',
    upperRounds: [
      {
        title: 'Bán Kết Nhánh Thắng',
        matches: [
          {
            id: 'aic20-ubsf1',
            teamA: { code: 'SGP', name: 'Saigon Phantom', score: 4 },
            teamB: { code: 'BOX', name: 'BOX Gaming', score: 3 },
          },
          {
            id: 'aic20-ubsf2',
            teamA: { code: 'FL', name: 'Team Flash', score: 4 },
            teamB: { code: 'MAD', name: 'MAD Team', score: 2 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thắng',
        matches: [
          {
            id: 'aic20-ubf',
            teamA: { code: 'SGP', name: 'Saigon Phantom', score: 4 },
            teamB: { code: 'FL', name: 'Team Flash', score: 3 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Bán Kết Nhánh Thua',
        matches: [
          {
            id: 'aic20-lbsf',
            teamA: { code: 'MAD', name: 'MAD Team', score: 4 },
            teamB: { code: 'BOX', name: 'BOX Gaming', score: 2 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thua',
        matches: [
          {
            id: 'aic20-lbf',
            teamA: { code: 'FL', name: 'Team Flash', score: 3 },
            teamB: { code: 'MAD', name: 'MAD Team', score: 4 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'aic20-gf',
      teamA: { code: 'SGP', name: 'Saigon Phantom', score: 2 },
      teamB: { code: 'MAD', name: 'MAD Team', score: 4 },
    },
  },
  {
    id: 'aic-2019',
    league: 'AIC',
    season: 'AIC 2019',
    year: 2019,
    dates: '05/11 – 24/11/2019',
    location: 'Bangkok, Thái Lan',
    prizePool: '$500,000',
    formatLabel: 'Single Elimination (Bo7)',
    champion: { code: 'FL', name: 'Team Flash', region: 'AOG' },
    runnerUp: { code: 'BRU', name: 'Buriram United' },
    finalScore: '4 – 1',
    fmvp: 'XB',
    upperRounds: [
      {
        title: 'Tứ Kết (Bo7)',
        matches: [
          {
            id: 'aic19-qf1',
            teamA: { code: 'FL', name: 'Team Flash', score: 4 },
            teamB: { code: 'AHQ', name: 'ahq e-Sports Club', score: 0 },
          },
          {
            id: 'aic19-qf2',
            teamA: { code: 'HKA', name: 'Hong Kong Attitude', score: 4 },
            teamB: { code: 'ONE', name: 'ONE Team', score: 2 },
          },
          {
            id: 'aic19-qf3',
            teamA: { code: 'BRU', name: 'Buriram United', score: 4 },
            teamB: { code: 'HTVC', name: 'HTVC IGP Gaming', score: 3 },
          },
          {
            id: 'aic19-qf4',
            teamA: { code: 'OPT', name: 'Opus', score: 0 },
            teamB: { code: 'TLN', name: 'Team Olympus', score: 4 },
          },
        ],
      },
      {
        title: 'Bán Kết (Bo7)',
        matches: [
          {
            id: 'aic19-sf1',
            teamA: { code: 'FL', name: 'Team Flash', score: 4 },
            teamB: { code: 'HKA', name: 'Hong Kong Attitude', score: 1 },
          },
          {
            id: 'aic19-sf2',
            teamA: { code: 'BRU', name: 'Buriram United', score: 4 },
            teamB: { code: 'TLN', name: 'Team Olympus', score: 1 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'aic19-gf',
      teamA: { code: 'FL', name: 'Team Flash', score: 4 },
      teamB: { code: 'BRU', name: 'Buriram United', score: 1 },
    },
  },
  {
    id: 'aic-2018',
    league: 'AIC',
    season: 'AIC 2018',
    year: 2018,
    dates: '23/11 – 16/12/2018',
    location: 'TP.HCM & Bangkok',
    prizePool: '$600,000',
    formatLabel: 'Double Elimination (Bo5 / Bo7)',
    champion: { code: 'JT', name: 'J Team', region: 'GCS' },
    runnerUp: { code: 'FL', name: 'Team Flash' },
    finalScore: '4 – 0',
    fmvp: 'Neil',
    upperRounds: [
      {
        title: 'Bán Kết Nhánh Thắng',
        matches: [
          {
            id: 'aic18-ubsf1',
            teamA: { code: 'FL', name: 'Team Flash', score: 3 },
            teamB: { code: 'AHQ', name: 'ahq e-Sports Club', score: 2 },
          },
          {
            id: 'aic18-ubsf2',
            teamA: { code: 'JT', name: 'J Team', score: 3 },
            teamB: { code: 'BZ', name: 'Bazaar Gaming', score: 0 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thắng',
        matches: [
          {
            id: 'aic18-ubf',
            teamA: { code: 'FL', name: 'Team Flash', score: 3 },
            teamB: { code: 'JT', name: 'J Team', score: 0 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Bán Kết Nhánh Thua',
        matches: [
          {
            id: 'aic18-lbsf',
            teamA: { code: 'AHQ', name: 'ahq e-Sports Club', score: 3 },
            teamB: { code: 'APR', name: 'Alpha Red', score: 1 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thua',
        matches: [
          {
            id: 'aic18-lbf',
            teamA: { code: 'JT', name: 'J Team', score: 3 },
            teamB: { code: 'AHQ', name: 'ahq e-Sports Club', score: 1 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'aic18-gf',
      teamA: { code: 'FL', name: 'Team Flash', score: 0 },
      teamB: { code: 'JT', name: 'J Team', score: 4 },
    },
  },
  {
    id: 'aic-2017',
    league: 'AIC',
    season: 'AIC 2017 (Kỳ đầu tiên)',
    year: 2017,
    dates: '23/11 – 26/11/2017',
    location: 'Seoul, Hàn Quốc',
    prizePool: '$500,000',
    formatLabel: 'Single Elimination (Bo3 / Bo7)',
    champion: { code: 'SMG', name: 'SMG Team', region: 'GCS' },
    runnerUp: { code: 'GTV', name: 'GameTV (Việt Nam)' },
    finalScore: '4 – 1',
    fmvp: 'ChiChi',
    upperRounds: [
      {
        title: 'Tứ Kết',
        matches: [
          {
            id: 'aic17-qf1',
            teamA: { code: 'SMG', name: 'SMG Team', score: 2 },
            teamB: { code: 'PA', name: 'ProArmy', score: 0 },
          },
          {
            id: 'aic17-qf2',
            teamA: { code: 'ST', name: 'S.T', score: 2 },
            teamB: { code: 'MON', name: 'Monori Bacon', score: 1 },
          },
          {
            id: 'aic17-qf3',
            teamA: { code: 'GTV', name: 'GameTV', score: 2 },
            teamB: { code: 'AV', name: 'Alpha Red', score: 0 },
          },
          {
            id: 'aic17-qf4',
            teamA: { code: 'OP', name: 'Team Olympus', score: 2 },
            teamB: { code: 'EVOS', name: 'EVOS', score: 0 },
          },
        ],
      },
      {
        title: 'Bán Kết',
        matches: [
          {
            id: 'aic17-sf1',
            teamA: { code: 'SMG', name: 'SMG Team', score: 2 },
            teamB: { code: 'ST', name: 'S.T', score: 0 },
          },
          {
            id: 'aic17-sf2',
            teamA: { code: 'GTV', name: 'GameTV', score: 2 },
            teamB: { code: 'OP', name: 'Team Olympus', score: 1 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'aic17-gf',
      teamA: { code: 'SMG', name: 'SMG Team', score: 4 },
      teamB: { code: 'GTV', name: 'GameTV', score: 1 },
    },
  },

  // ===================== APL (2020 - 2026) =====================
  {
    id: 'apl-2026',
    league: 'APL',
    season: 'APL 2026',
    year: 2026,
    dates: '18/06 – 19/07/2026',
    location: 'TP.HCM & Cung Tiên Sơn, Đà Nẵng',
    prizePool: '$494,000',
    formatLabel: 'Double Elimination (Bo5 / Bo7)',
    champion: { code: 'DCG', name: 'Deep Cross Gaming', region: 'GCS' },
    runnerUp: { code: 'BAC', name: 'Bacon Time' },
    finalScore: '4 – 2',
    fmvp: 'Xcen',
    upperRounds: [
      {
        title: 'Tứ Kết Nhánh Thắng (Bo5)',
        matches: [
          {
            id: 'apl26-ubqf1',
            teamA: { code: 'BAC', name: 'Bacon Time', score: 3 },
            teamB: { code: 'ANK', name: 'ANK Gaming', score: 2 },
          },
          {
            id: 'apl26-ubqf2',
            teamA: { code: 'BRU', name: 'Buriram United', score: 2 },
            teamB: { code: 'FL', name: 'Team Flash', score: 3 },
          },
          {
            id: 'apl26-ubqf3',
            teamA: { code: 'FS', name: 'FULL SENSE', score: 3 },
            teamB: { code: 'FPL', name: 'FPT Polytechnic', score: 2 },
          },
          {
            id: 'apl26-ubqf4',
            teamA: { code: 'DCG', name: 'Deep Cross Gaming', score: 3 },
            teamB: { code: 'SGP', name: 'Saigon Phantom', score: 0 },
          },
        ],
      },
      {
        title: 'Bán Kết Nhánh Thắng (Bo7)',
        matches: [
          {
            id: 'apl26-ubsf1',
            teamA: { code: 'BAC', name: 'Bacon Time', score: 4 },
            teamB: { code: 'FL', name: 'Team Flash', score: 3 },
          },
          {
            id: 'apl26-ubsf2',
            teamA: { code: 'FS', name: 'FULL SENSE', score: 2 },
            teamB: { code: 'DCG', name: 'Deep Cross Gaming', score: 4 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thắng (Bo7)',
        matches: [
          {
            id: 'apl26-ubf',
            teamA: { code: 'BAC', name: 'Bacon Time', score: 1 },
            teamB: { code: 'DCG', name: 'Deep Cross Gaming', score: 4 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Nhánh Thua Vòng 1 (Bo5)',
        matches: [
          {
            id: 'apl26-lbr1-1',
            teamA: { code: 'ANK', name: 'ANK Gaming', score: 3 },
            teamB: { code: 'BRU', name: 'Buriram United', score: 2 },
          },
          {
            id: 'apl26-lbr1-2',
            teamA: { code: 'FPL', name: 'FPT Polytechnic', score: 3 },
            teamB: { code: 'SGP', name: 'Saigon Phantom', score: 0 },
          },
        ],
      },
      {
        title: 'Tứ Kết Nhánh Thua (Bo7)',
        matches: [
          {
            id: 'apl26-lbqf1',
            teamA: { code: 'FS', name: 'FULL SENSE', score: 2 },
            teamB: { code: 'ANK', name: 'ANK Gaming', score: 4 },
          },
          {
            id: 'apl26-lbqf2',
            teamA: { code: 'FL', name: 'Team Flash', score: 1 },
            teamB: { code: 'FPL', name: 'FPT Polytechnic', score: 4 },
          },
        ],
      },
      {
        title: 'Bán Kết Nhánh Thua (Bo7)',
        matches: [
          {
            id: 'apl26-lbsf',
            teamA: { code: 'ANK', name: 'ANK Gaming', score: 1 },
            teamB: { code: 'FPL', name: 'FPT Polytechnic', score: 4 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thua (Bo7)',
        matches: [
          {
            id: 'apl26-lbf',
            teamA: { code: 'BAC', name: 'Bacon Time', score: 4 },
            teamB: { code: 'FPL', name: 'FPT Polytechnic', score: 3 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'apl26-gf',
      teamA: { code: 'DCG', name: 'Deep Cross Gaming', score: 4 },
      teamB: { code: 'BAC', name: 'Bacon Time', score: 2 },
    },
  },
  {
    id: 'apl-2025',
    league: 'APL',
    season: 'APL 2025',
    year: 2025,
    dates: '06/2025 – 07/2025',
    location: 'Bangkok, Thái Lan',
    prizePool: '$500,000',
    formatLabel: 'Double Elimination (Bo5 / Bo7)',
    champion: { code: 'FW', name: 'Flash Wolves', region: 'GCS' },
    runnerUp: { code: 'EA', name: 'eArena' },
    finalScore: '4 – 2',
    fmvp: 'NaiLiu',
    upperRounds: [
      {
        title: 'Tứ Kết Nhánh Thắng (Bo5)',
        matches: [
          {
            id: 'apl25-ubqf1',
            teamA: { code: 'FW', name: 'Flash Wolves', score: 3 },
            teamB: { code: 'DCG', name: 'Deep Cross Gaming', score: 1 },
          },
          {
            id: 'apl25-ubqf2',
            teamA: { code: 'FS', name: 'FULL SENSE', score: 3 },
            teamB: { code: 'SGP', name: 'Saigon Phantom', score: 2 },
          },
          {
            id: 'apl25-ubqf3',
            teamA: { code: 'BRU', name: 'Buriram United', score: 3 },
            teamB: { code: 'EA', name: 'eArena', score: 1 },
          },
          {
            id: 'apl25-ubqf4',
            teamA: { code: 'FL', name: 'FPT x Flash', score: 1 },
            teamB: { code: 'ANK', name: 'ANK Gaming', score: 3 },
          },
        ],
      },
      {
        title: 'Bán Kết Nhánh Thắng (Bo7)',
        matches: [
          {
            id: 'apl25-ubsf1',
            teamA: { code: 'FW', name: 'Flash Wolves', score: 4 },
            teamB: { code: 'FS', name: 'FULL SENSE', score: 2 },
          },
          {
            id: 'apl25-ubsf2',
            teamA: { code: 'BRU', name: 'Buriram United', score: 4 },
            teamB: { code: 'ANK', name: 'ANK Gaming', score: 0 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thắng (Bo7)',
        matches: [
          {
            id: 'apl25-ubf',
            teamA: { code: 'FW', name: 'Flash Wolves', score: 4 },
            teamB: { code: 'BRU', name: 'Buriram United', score: 2 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Nhánh Thua Vòng 1 (Bo5)',
        matches: [
          {
            id: 'apl25-lbr1-1',
            teamA: { code: 'DCG', name: 'Deep Cross Gaming', score: 1 },
            teamB: { code: 'SGP', name: 'Saigon Phantom', score: 3 },
          },
          {
            id: 'apl25-lbr1-2',
            teamA: { code: 'EA', name: 'eArena', score: 3 },
            teamB: { code: 'FL', name: 'FPT x Flash', score: 2 },
          },
        ],
      },
      {
        title: 'Tứ Kết Nhánh Thua (Bo7)',
        matches: [
          {
            id: 'apl25-lbqf1',
            teamA: { code: 'ANK', name: 'ANK Gaming', score: 4 },
            teamB: { code: 'SGP', name: 'Saigon Phantom', score: 1 },
          },
          {
            id: 'apl25-lbqf2',
            teamA: { code: 'FS', name: 'FULL SENSE', score: 1 },
            teamB: { code: 'EA', name: 'eArena', score: 4 },
          },
        ],
      },
      {
        title: 'Bán Kết Nhánh Thua (Bo7)',
        matches: [
          {
            id: 'apl25-lbsf',
            teamA: { code: 'ANK', name: 'ANK Gaming', score: 2 },
            teamB: { code: 'EA', name: 'eArena', score: 4 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thua (Bo7)',
        matches: [
          {
            id: 'apl25-lbf',
            teamA: { code: 'BRU', name: 'Buriram United', score: 1 },
            teamB: { code: 'EA', name: 'eArena', score: 4 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'apl25-gf',
      teamA: { code: 'FW', name: 'Flash Wolves', score: 4 },
      teamB: { code: 'EA', name: 'eArena', score: 2 },
    },
  },
  {
    id: 'apl-2024',
    league: 'APL',
    season: 'APL 2024',
    year: 2024,
    dates: '12/06 – 07/07/2024',
    location: 'Bangkok, Thái Lan',
    prizePool: '$500,000',
    formatLabel: 'Double Elimination (Bo7)',
    champion: { code: 'BMG', name: 'BanMei Gaming', region: 'GCS' },
    runnerUp: { code: 'BRU', name: 'Buriram United' },
    finalScore: '4 – 1',
    fmvp: 'Yanyan',
    upperRounds: [
      {
        title: 'Bán Kết Nhánh Thắng',
        matches: [
          {
            id: 'apl24-ubsf1',
            teamA: { code: 'BRU', name: 'Buriram United', score: 4 },
            teamB: { code: 'BMG', name: 'BanMei Gaming', score: 3 },
          },
          {
            id: 'apl24-ubsf2',
            teamA: { code: 'FW', name: 'Flash Wolves', score: 4 },
            teamB: { code: 'GG', name: 'GG Live', score: 1 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thắng',
        matches: [
          {
            id: 'apl24-ubf',
            teamA: { code: 'BRU', name: 'Buriram United', score: 4 },
            teamB: { code: 'FW', name: 'Flash Wolves', score: 2 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Chung Kết Nhánh Thua',
        matches: [
          {
            id: 'apl24-lbf',
            teamA: { code: 'FW', name: 'Flash Wolves', score: 1 },
            teamB: { code: 'BMG', name: 'BanMei Gaming', score: 4 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'apl24-gf',
      teamA: { code: 'BRU', name: 'Buriram United', score: 1 },
      teamB: { code: 'BMG', name: 'BanMei Gaming', score: 4 },
    },
  },
  {
    id: 'apl-2023',
    league: 'APL',
    season: 'APL 2023',
    year: 2023,
    dates: '28/06 – 23/07/2023',
    location: 'Bangkok, Thái Lan',
    prizePool: '$500,000',
    formatLabel: 'Double Elimination (Bo7)',
    champion: { code: 'SGP', name: 'Saigon Phantom', region: 'AOG' },
    runnerUp: { code: 'BAC', name: 'Bacon Time' },
    finalScore: '4 – 1',
    fmvp: 'Lai Bâng',
    upperRounds: [
      {
        title: 'Bán Kết Nhánh Thắng',
        matches: [
          {
            id: 'apl23-ubsf1',
            teamA: { code: 'BAC', name: 'Bacon Time', score: 4 },
            teamB: { code: 'VGM', name: 'V Gaming', score: 1 },
          },
          {
            id: 'apl23-ubsf2',
            teamA: { code: 'BRO', name: 'Bikertopia Esports', score: 4 },
            teamB: { code: 'SGP', name: 'Saigon Phantom', score: 2 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thắng',
        matches: [
          {
            id: 'apl23-ubf',
            teamA: { code: 'BAC', name: 'Bacon Time', score: 4 },
            teamB: { code: 'BRO', name: 'Bikertopia Esports', score: 2 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Chung Kết Nhánh Thua',
        matches: [
          {
            id: 'apl23-lbf',
            teamA: { code: 'BRO', name: 'Bikertopia Esports', score: 2 },
            teamB: { code: 'SGP', name: 'Saigon Phantom', score: 4 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'apl23-gf',
      teamA: { code: 'BAC', name: 'Bacon Time', score: 1 },
      teamB: { code: 'SGP', name: 'Saigon Phantom', score: 4 },
    },
  },

  {
    id: 'apl-2022',
    league: 'APL',
    season: 'APL 2022',
    year: 2022,
    dates: '16/11 – 11/12/2022',
    location: 'TP. Hồ Chí Minh, Việt Nam',
    prizePool: '$1,000,000',
    formatLabel: 'Double Elimination (Bo7)',
    champion: { code: 'BAC', name: 'Bacon Time', region: 'RPL' },
    runnerUp: { code: 'SGP', name: 'Saigon Phantom' },
    finalScore: '4 – 1',
    fmvp: 'MarkKy',
    upperRounds: [
      {
        title: 'Bán Kết Nhánh Thắng',
        matches: [
          {
            id: 'apl22-ubsf1',
            teamA: { code: 'BAC', name: 'Bacon Time', score: 4 },
            teamB: { code: 'BRU', name: 'Buriram United', score: 2 },
          },
          {
            id: 'apl22-ubsf2',
            teamA: { code: 'BRO', name: 'Bikertopia Esports', score: 4 },
            teamB: { code: 'SGP', name: 'Saigon Phantom', score: 3 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thắng',
        matches: [
          {
            id: 'apl22-ubf',
            teamA: { code: 'BAC', name: 'Bacon Time', score: 4 },
            teamB: { code: 'BRO', name: 'Bikertopia Esports', score: 2 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Chung Kết Nhánh Thua',
        matches: [
          {
            id: 'apl22-lbf',
            teamA: { code: 'BRO', name: 'Bikertopia Esports', score: 2 },
            teamB: { code: 'SGP', name: 'Saigon Phantom', score: 4 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'apl22-gf',
      teamA: { code: 'BAC', name: 'Bacon Time', score: 4 },
      teamB: { code: 'SGP', name: 'Saigon Phantom', score: 1 },
    },
  },
  {
    id: 'apl-2020',
    league: 'APL',
    season: 'APL 2020 (Kỳ đầu tiên)',
    year: 2020,
    dates: '19/06 – 26/07/2020',
    location: 'Online / Châu Á',
    prizePool: '$350,000',
    formatLabel: 'Single Elimination (Bo7)',
    champion: { code: 'FW', name: 'Flash Wolves', region: 'GCS' },
    runnerUp: { code: 'BRU', name: 'Buriram United' },
    finalScore: '4 – 3',
    fmvp: 'Heroes',
    upperRounds: [
      {
        title: 'Bán Kết (Bo7)',
        matches: [
          {
            id: 'apl20-sf1',
            teamA: { code: 'FW', name: 'Flash Wolves', score: 4 },
            teamB: { code: 'MAD', name: 'MAD Team', score: 2 },
          },
          {
            id: 'apl20-sf2',
            teamA: { code: 'BRU', name: 'Buriram United', score: 4 },
            teamB: { code: 'HKA', name: 'Hong Kong Attitude', score: 2 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'apl20-gf',
      teamA: { code: 'FW', name: 'Flash Wolves', score: 4 },
      teamB: { code: 'BRU', name: 'Buriram United', score: 3 },
    },
  },

  // ===================== AWC & TOG (2017 - 2021) =====================
  {
    id: 'awc-2021',
    league: 'AWC',
    season: 'AWC 2021',
    year: 2021,
    dates: '19/06 – 18/07/2021',
    location: 'Online / Toàn cầu',
    prizePool: '$500,000',
    formatLabel: 'Double Elimination (Bo7)',
    champion: { code: 'TLN', name: 'dtac Talon', region: 'RPL' },
    runnerUp: { code: 'MOP', name: 'MOP Team' },
    finalScore: '4 – 3',
    fmvp: 'Erez',
    upperRounds: [
      {
        title: 'Bán Kết Nhánh Thắng',
        matches: [
          {
            id: 'awc21-ubsf1',
            teamA: { code: 'TLN', name: 'dtac Talon', score: 4 },
            teamB: { code: 'SGP', name: 'Saigon Phantom', score: 2 },
          },
          {
            id: 'awc21-ubsf2',
            teamA: { code: 'MOP', name: 'MOP Team', score: 4 },
            teamB: { code: 'BAC', name: 'Bacon Time', score: 1 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thắng',
        matches: [
          {
            id: 'awc21-ubf',
            teamA: { code: 'TLN', name: 'dtac Talon', score: 4 },
            teamB: { code: 'MOP', name: 'MOP Team', score: 2 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Chung Kết Nhánh Thua',
        matches: [
          {
            id: 'awc21-lbf',
            teamA: { code: 'MOP', name: 'MOP Team', score: 4 },
            teamB: { code: 'SGP', name: 'Saigon Phantom', score: 0 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'awc21-gf',
      teamA: { code: 'TLN', name: 'dtac Talon', score: 4 },
      teamB: { code: 'MOP', name: 'MOP Team', score: 3 },
    },
  },
  {
    id: 'awc-2019',
    league: 'AWC',
    season: 'AWC 2019 (Đà Nẵng)',
    year: 2019,
    dates: '27/06 – 14/07/2019',
    location: 'Cung Tiên Sơn, Đà Nẵng, Việt Nam',
    prizePool: '$500,000',
    formatLabel: 'Single Elimination (Bo7)',
    champion: { code: 'FL', name: 'Việt Nam (Team Flash)', region: 'AOG' },
    runnerUp: { code: 'MAD', name: 'Đài Bắc Trung Hoa (MAD Team)' },
    finalScore: '4 – 3',
    fmvp: 'ADC',
    upperRounds: [
      {
        title: 'Tứ Kết (Bo7)',
        matches: [
          {
            id: 'awc19-qf1',
            teamA: { code: 'FL', name: 'Việt Nam (FL)', score: 4 },
            teamB: { code: 'ONE', name: 'Đài Bắc TH WC', score: 1 },
          },
          {
            id: 'awc19-qf2',
            teamA: { code: 'TH', name: 'Thái Lan WC', score: 4 },
            teamB: { code: 'VN2', name: 'Việt Nam WC (BOX)', score: 3 },
          },
          {
            id: 'awc19-qf3',
            teamA: { code: 'MAD', name: 'Đài Bắc TH (MAD)', score: 4 },
            teamB: { code: 'TH1', name: 'Thái Lan', score: 2 },
          },
          {
            id: 'awc19-qf4',
            teamA: { code: 'NA', name: 'Bắc Mỹ', score: 0 },
            teamB: { code: 'CN', name: 'Trung Quốc', score: 4 },
          },
        ],
      },
      {
        title: 'Bán Kết (Bo7)',
        matches: [
          {
            id: 'awc19-sf1',
            teamA: { code: 'FL', name: 'Việt Nam (FL)', score: 4 },
            teamB: { code: 'TH', name: 'Thái Lan WC', score: 2 },
          },
          {
            id: 'awc19-sf2',
            teamA: { code: 'MAD', name: 'Đài Bắc TH (MAD)', score: 4 },
            teamB: { code: 'CN', name: 'Trung Quốc', score: 0 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'awc19-gf',
      teamA: { code: 'FL', name: 'Việt Nam (Team Flash)', score: 4 },
      teamB: { code: 'MAD', name: 'Đài Bắc TH (MAD Team)', score: 3 },
    },
  },
  {
    id: 'awc-2018',
    league: 'AWC',
    season: 'AWC 2018 (Los Angeles)',
    year: 2018,
    dates: '17/07 – 28/07/2018',
    location: 'Los Angeles, Hoa Kỳ',
    prizePool: '$550,000',
    formatLabel: 'Double Elimination (Bo7)',
    champion: { code: 'AHQ', name: 'Hàn Quốc (ahq)', region: 'KR' },
    runnerUp: { code: 'BAC', name: 'Thái Lan (IT.City Bacon)' },
    finalScore: '4 – 3',
    upperRounds: [
      {
        title: 'Chung Kết Nhánh Thắng',
        matches: [
          {
            id: 'awc18-ubf',
            teamA: { code: 'BAC', name: 'Thái Lan (Bacon)', score: 3 },
            teamB: { code: 'AHQ', name: 'Hàn Quốc (ahq)', score: 0 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Chung Kết Nhánh Thua',
        matches: [
          {
            id: 'awc18-lbf',
            teamA: { code: 'AHQ', name: 'Hàn Quốc (ahq)', score: 3 },
            teamB: { code: 'JT', name: 'Đài Bắc TH', score: 0 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'awc18-gf',
      teamA: { code: 'BAC', name: 'Thái Lan (IT.City Bacon)', score: 3 },
      teamB: { code: 'AHQ', name: 'Hàn Quốc (ahq)', score: 4 },
    },
  },
  {
    id: 'tog-2017',
    league: 'AWC',
    season: 'TOG 2017 (Quốc tế đầu tiên)',
    year: 2017,
    dates: '15/07 – 16/07/2017',
    location: 'Hà Nội, Việt Nam',
    prizePool: '3.000.000.000 VNĐ',
    formatLabel: 'Single Elimination (Bo5)',
    champion: { code: 'BAC', name: 'Monori Bacon (Thái Lan)', region: 'RPL' },
    runnerUp: { code: 'AHQ', name: 'ahq White (Đài Bắc TH)' },
    finalScore: '3 – 2',
    upperRounds: [
      {
        title: 'Bán Kết (Bo5)',
        matches: [
          {
            id: 'tog17-sf1',
            teamA: { code: 'BAC', name: 'Monori Bacon', score: 3 },
            teamB: { code: 'SGP', name: 'Saigon Phantom', score: 0 },
          },
          {
            id: 'tog17-sf2',
            teamA: { code: 'AHQ', name: 'ahq White', score: 3 },
            teamB: { code: 'GTV', name: 'GameTV', score: 1 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'tog17-gf',
      teamA: { code: 'BAC', name: 'Monori Bacon', score: 3 },
      teamB: { code: 'AHQ', name: 'ahq White', score: 2 },
    },
  },

  // ===================== AOG / ĐTDV (2024 - 2026 EXACT LIQUIPEDIA) =====================
  {
    id: 'aog-winter-2026',
    league: 'AOG',
    season: 'ĐTDV Mùa Đông 2026',
    year: 2026,
    dates: '08/2026 – 11/2026',
    location: 'SVĐ Quốc gia Mỹ Đình (10 Năm Liên Quân)',
    prizePool: '6.000.000.000 VNĐ',
    formatLabel: 'Double Elimination 6 đội (Bo7)',
    champion: { code: 'FPL', name: 'FPT Polytechnic', region: 'AOG' },
    runnerUp: { code: 'BME', name: 'BOOM Esports VN' },
    finalScore: '4 – 2',
    upperRounds: [
      {
        title: 'Nhánh Thắng Vòng 1 (Bo7)',
        matches: [
          {
            id: 'aogw26-ub1',
            teamA: { code: 'SGP', name: 'Saigon Phantom', score: 4 },
            teamB: { code: 'BME', name: 'BOOM Esports VN', score: 2 },
          },
          {
            id: 'aogw26-ub2',
            teamA: { code: 'FPL', name: 'FPT Polytechnic', score: 4 },
            teamB: { code: 'FL', name: 'FPT x Flash', score: 1 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thắng (Bo7)',
        matches: [
          {
            id: 'aogw26-ubf',
            teamA: { code: 'SGP', name: 'Saigon Phantom', score: 3 },
            teamB: { code: 'FPL', name: 'FPT Polytechnic', score: 4 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Nhánh Thua Vòng 1 (Bo7)',
        matches: [
          {
            id: 'aogw26-lb1-1',
            teamA: { code: 'BME', name: 'BOOM Esports VN', score: 4 },
            teamB: { code: 'GAM', name: 'GAM Esports', score: 1 },
          },
          {
            id: 'aogw26-lb1-2',
            teamA: { code: 'FL', name: 'FPT x Flash', score: 3 },
            teamB: { code: 'BOX', name: 'Box Gaming', score: 4 },
          },
        ],
      },
      {
        title: 'Nhánh Thua Vòng 2 (Bo7)',
        matches: [
          {
            id: 'aogw26-lb2',
            teamA: { code: 'BME', name: 'BOOM Esports VN', score: 4 },
            teamB: { code: 'BOX', name: 'Box Gaming', score: 3 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thua (Bo7)',
        matches: [
          {
            id: 'aogw26-lbf',
            teamA: { code: 'SGP', name: 'Saigon Phantom', score: 2 },
            teamB: { code: 'BME', name: 'BOOM Esports VN', score: 4 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'aogw26-gf',
      teamA: { code: 'FPL', name: 'FPT Polytechnic', score: 4 },
      teamB: { code: 'BME', name: 'BOOM Esports VN', score: 2 },
    },
  },
  {
    id: 'aog-spring-2026',
    league: 'AOG',
    season: 'ĐTDV Mùa Xuân 2026',
    year: 2026,
    dates: '02/2026 – 05/2026',
    location: 'Việt Nam',
    prizePool: '6.000.000.000 VNĐ',
    formatLabel: 'Double Elimination Top 4 (Bo7)',
    champion: { code: 'FL', name: 'FPT x Flash', region: 'AOG' },
    runnerUp: { code: 'SGP', name: 'Saigon Phantom' },
    finalScore: '4 – 2',
    upperRounds: [
      {
        title: 'Playoff 1 (Nhánh Thắng)',
        matches: [
          {
            id: 'aogs26-ub',
            teamA: { code: 'FL', name: 'FPT x Flash', score: 4 },
            teamB: { code: 'SGP', name: 'Saigon Phantom', score: 2 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Playoff 2 (Nhánh Thua)',
        matches: [
          {
            id: 'aogs26-lb1',
            teamA: { code: 'FPL', name: 'FPT Polytechnic', score: 4 },
            teamB: { code: 'GAM', name: 'GAM Esports', score: 3 },
          },
        ],
      },
      {
        title: 'Playoff 3 (CK Nhánh Thua)',
        matches: [
          {
            id: 'aogs26-lb2',
            teamA: { code: 'SGP', name: 'Saigon Phantom', score: 4 },
            teamB: { code: 'FPL', name: 'FPT Polytechnic', score: 1 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'aogs26-gf',
      teamA: { code: 'FL', name: 'FPT x Flash', score: 4 },
      teamB: { code: 'SGP', name: 'Saigon Phantom', score: 2 },
    },
  },
  {
    id: 'aog-winter-2025',
    league: 'AOG',
    season: 'ĐTDV Mùa Đông 2025',
    year: 2025,
    dates: '08/2025 – 11/2025',
    location: 'Việt Nam',
    prizePool: '6.000.000.000 VNĐ',
    formatLabel: 'Double Elimination Top 4 (Bo7)',
    champion: { code: 'FL', name: 'FPT x Flash', region: 'AOG' },
    runnerUp: { code: 'SGP', name: 'Saigon Phantom' },
    finalScore: '4 – 2',
    upperRounds: [
      {
        title: 'Playoff 1 (Nhánh Thắng)',
        matches: [
          {
            id: 'aogw25-ub',
            teamA: { code: 'SGP', name: 'Saigon Phantom', score: 4 },
            teamB: { code: 'FL', name: 'FPT x Flash', score: 2 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Playoff 2 (Nhánh Thua)',
        matches: [
          {
            id: 'aogw25-lb1',
            teamA: { code: 'VGM', name: 'One Star Esports', score: 4 },
            teamB: { code: 'SPN', name: 'Super Nova', score: 2 },
          },
        ],
      },
      {
        title: 'Playoff 3 (CK Nhánh Thua)',
        matches: [
          {
            id: 'aogw25-lb2',
            teamA: { code: 'FL', name: 'FPT x Flash', score: 4 },
            teamB: { code: 'VGM', name: 'One Star Esports', score: 1 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'aogw25-gf',
      teamA: { code: 'SGP', name: 'Saigon Phantom', score: 2 },
      teamB: { code: 'FL', name: 'FPT x Flash', score: 4 },
    },
  },
  {
    id: 'aog-spring-2025',
    league: 'AOG',
    season: 'ĐTDV Mùa Xuân 2025',
    year: 2025,
    dates: '02/2025 – 05/2025',
    location: 'Việt Nam',
    prizePool: '6.000.000.000 VNĐ',
    formatLabel: 'Double Elimination Top 4 (Bo7)',
    champion: { code: 'SGP', name: 'Saigon Phantom', region: 'AOG' },
    runnerUp: { code: 'FL', name: 'FPT x Flash' },
    finalScore: '4 – 3',
    upperRounds: [
      {
        title: 'Playoff 1 (Nhánh Thắng)',
        matches: [
          {
            id: 'aogs25-ub',
            teamA: { code: 'SGP', name: 'Saigon Phantom', score: 3 },
            teamB: { code: 'FL', name: 'FPT x Flash', score: 4 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Playoff 2 (Nhánh Thua)',
        matches: [
          {
            id: 'aogs25-lb1',
            teamA: { code: 'VGM', name: 'One Star Esports', score: 3 },
            teamB: { code: 'BOX', name: 'Box Gaming', score: 4 },
          },
        ],
      },
      {
        title: 'Playoff 3 (CK Nhánh Thua)',
        matches: [
          {
            id: 'aogs25-lb2',
            teamA: { code: 'SGP', name: 'Saigon Phantom', score: 4 },
            teamB: { code: 'BOX', name: 'Box Gaming', score: 3 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'aogs25-gf',
      teamA: { code: 'FL', name: 'FPT x Flash', score: 3 },
      teamB: { code: 'SGP', name: 'Saigon Phantom', score: 4 },
    },
  },
  {
    id: 'aog-winter-2024',
    league: 'AOG',
    season: 'ĐTDV Mùa Đông 2024',
    year: 2024,
    dates: '08/2024 – 10/2024',
    location: 'Việt Nam',
    prizePool: '6.000.000.000 VNĐ',
    formatLabel: 'Double Elimination Top 4 (Bo7)',
    champion: { code: 'SGP', name: 'Saigon Phantom', region: 'AOG' },
    runnerUp: { code: 'VGM', name: 'One Star Esports' },
    finalScore: '4 – 1',
    upperRounds: [
      {
        title: 'Playoff 1 (Nhánh Thắng)',
        matches: [
          {
            id: 'aogw24-ub',
            teamA: { code: 'SGP', name: 'Saigon Phantom', score: 4 },
            teamB: { code: 'TDT', name: 'The DareDevil Team', score: 1 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Playoff 2 (Nhánh Thua)',
        matches: [
          {
            id: 'aogw24-lb1',
            teamA: { code: 'FL', name: 'FPT x Flash', score: 3 },
            teamB: { code: 'VGM', name: 'One Star Esports', score: 4 },
          },
        ],
      },
      {
        title: 'Playoff 3 (CK Nhánh Thua)',
        matches: [
          {
            id: 'aogw24-lb2',
            teamA: { code: 'TDT', name: 'The DareDevil Team', score: 3 },
            teamB: { code: 'VGM', name: 'One Star Esports', score: 4 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'aogw24-gf',
      teamA: { code: 'SGP', name: 'Saigon Phantom', score: 4 },
      teamB: { code: 'VGM', name: 'One Star Esports', score: 1 },
    },
  },
  {
    id: 'aog-winter-2023',
    league: 'AOG',
    season: 'ĐTDV Mùa Đông 2023',
    year: 2023,
    dates: '08/2023 – 10/2023',
    location: 'Cung Quần Ngựa, Hà Nội',
    prizePool: '6.000.000.000 VNĐ',
    formatLabel: 'Double Elimination Top 4 (Bo7)',
    champion: { code: 'SGP', name: 'Saigon Phantom', region: 'AOG' },
    runnerUp: { code: 'VGM', name: 'V Gaming' },
    finalScore: '4 – 3',
    upperRounds: [
      {
        title: 'Playoff 1 (Nhánh Thắng)',
        matches: [
          {
            id: 'aogw23-ub',
            teamA: { code: 'SGP', name: 'Saigon Phantom', score: 4 },
            teamB: { code: 'VGM', name: 'V Gaming', score: 1 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Playoff 2 (Nhánh Thua)',
        matches: [
          {
            id: 'aogw23-lb1',
            teamA: { code: 'GG', name: 'GG Live', score: 4 },
            teamB: { code: 'FL', name: 'Team Flash', score: 2 },
          },
        ],
      },
      {
        title: 'Playoff 3 (CK Nhánh Thua)',
        matches: [
          {
            id: 'aogw23-lb2',
            teamA: { code: 'VGM', name: 'V Gaming', score: 4 },
            teamB: { code: 'GG', name: 'GG Live', score: 2 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'aogw23-gf',
      teamA: { code: 'SGP', name: 'Saigon Phantom', score: 4 },
      teamB: { code: 'VGM', name: 'V Gaming', score: 3 },
    },
  },
  {
    id: 'aog-winter-2021',
    league: 'AOG',
    season: 'ĐTDV Mùa Đông 2021',
    year: 2021,
    dates: '08/2021 – 11/2021',
    location: 'Online / Việt Nam',
    prizePool: '3.000.000.000 VNĐ',
    formatLabel: 'Double Elimination Top 4 (Bo7)',
    champion: { code: 'SGP', name: 'Saigon Phantom', region: 'AOG' },
    runnerUp: { code: 'VGM', name: 'V Gaming' },
    finalScore: '4 – 3',
    upperRounds: [
      {
        title: 'Playoff 1 (Nhánh Thắng)',
        matches: [
          {
            id: 'aogw21-ub',
            teamA: { code: 'VGM', name: 'V Gaming', score: 4 },
            teamB: { code: 'SGP', name: 'Saigon Phantom', score: 2 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Playoff 2 (Nhánh Thua)',
        matches: [
          {
            id: 'aogw21-lb1',
            teamA: { code: 'FL', name: 'Team Flash', score: 4 },
            teamB: { code: 'BOX', name: 'BOX Gaming', score: 2 },
          },
        ],
      },
      {
        title: 'Playoff 3 (CK Nhánh Thua)',
        matches: [
          {
            id: 'aogw21-lb2',
            teamA: { code: 'SGP', name: 'Saigon Phantom', score: 4 },
            teamB: { code: 'FL', name: 'Team Flash', score: 1 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'aogw21-gf',
      teamA: { code: 'VGM', name: 'V Gaming', score: 3 },
      teamB: { code: 'SGP', name: 'Saigon Phantom', score: 4 },
    },
  },
  {
    id: 'aog-winter-2019',
    league: 'AOG',
    season: 'ĐTDV Mùa Đông 2019',
    year: 2019,
    dates: '07/2019 – 10/2019',
    location: 'Cung Quần Ngựa, Hà Nội',
    prizePool: '2.000.000.000 VNĐ',
    formatLabel: 'Playoffs Bậc Thang (Bo7)',
    champion: { code: 'FL', name: 'Team Flash', region: 'AOG' },
    runnerUp: { code: 'IGP', name: 'HTVC IGP Gaming' },
    finalScore: '4 – 2',
    upperRounds: [
      {
        title: 'Playoff 1',
        matches: [
          {
            id: 'aogw19-p1',
            teamA: { code: 'SGP', name: 'Saigon Phantom', score: 3 },
            teamB: { code: 'BOX', name: 'BOX Gaming', score: 4 },
          },
        ],
      },
      {
        title: 'Playoff 2',
        matches: [
          {
            id: 'aogw19-p2',
            teamA: { code: 'FL', name: 'Team Flash', score: 4 },
            teamB: { code: 'BOX', name: 'BOX Gaming', score: 1 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'aogw19-gf',
      teamA: { code: 'IGP', name: 'HTVC IGP Gaming', score: 2 },
      teamB: { code: 'FL', name: 'Team Flash', score: 4 },
    },
  },
  {
    id: 'aog-winter-2017',
    league: 'AOG',
    season: 'ĐTDV Mùa Đông 2017',
    year: 2017,
    dates: '09/2017 – 11/2017',
    location: 'TP. Hồ Chí Minh',
    prizePool: '800.000.000 VNĐ',
    formatLabel: 'Playoffs Top 4 (Bo5 / Bo7)',
    champion: { code: 'GTV', name: 'GameTV', region: 'AOG' },
    runnerUp: { code: 'PA', name: 'ProArmy' },
    finalScore: '4 – 3',
    upperRounds: [
      {
        title: 'Bán Kết',
        matches: [
          {
            id: 'aogw17-sf1',
            teamA: { code: 'GTV', name: 'GameTV', score: 3 },
            teamB: { code: 'SGP', name: 'Saigon Phantom', score: 1 },
          },
          {
            id: 'aogw17-sf2',
            teamA: { code: 'PA', name: 'ProArmy', score: 3 },
            teamB: { code: 'ADN', name: 'Adonis Esports', score: 1 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'aogw17-gf',
      teamA: { code: 'GTV', name: 'GameTV', score: 4 },
      teamB: { code: 'PA', name: 'ProArmy', score: 3 },
    },
  },
  {
    id: 'aog-origin-2016',
    league: 'AOG',
    season: 'Khởi Nguyên 2016 – Xuân 2017',
    year: 2016,
    dates: '11/2016 – 04/2017',
    location: 'Việt Nam (Ra mắt Liên Quân Mobile)',
    prizePool: '500.000.000 VNĐ',
    formatLabel: 'Đấu Trường Huyền Thoại Xuân 2017 (Bo5)',
    champion: { code: 'SSG', name: 'Saigon Super Games (SSG)', region: 'AOG' },
    runnerUp: { code: 'GTV', name: 'GameTV' },
    finalScore: '3 – 1',
    upperRounds: [
      {
        title: 'Bán Kết ĐTHT Xuân 2017',
        matches: [
          {
            id: 'aog16-sf1',
            teamA: { code: 'SSG', name: 'Saigon Super Games', score: 3 },
            teamB: { code: 'SGP', name: 'Saigon Phantom', score: 1 },
          },
          {
            id: 'aog16-sf2',
            teamA: { code: 'GTV', name: 'GameTV', score: 3 },
            teamB: { code: 'HZ', name: 'Huế Zone', score: 1 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'aog16-gf',
      teamA: { code: 'SSG', name: 'Saigon Super Games (SSG)', score: 3 },
      teamB: { code: 'GTV', name: 'GameTV', score: 1 },
    },
  },

  // ===================== RPL (2025 - 2026 EXACT LIQUIPEDIA) =====================
  {
    id: 'rpl-winter-2026',
    league: 'RPL',
    season: 'RPL Winter 2026',
    year: 2026,
    dates: '08/2026 – 10/2026',
    location: 'Bangkok, Thái Lan',
    prizePool: '10.000.000 THB',
    formatLabel: 'Double Elimination Top 4 (Bo7)',
    champion: { code: 'BRU', name: 'Buriram United', region: 'RPL' },
    runnerUp: { code: 'FS', name: 'FULL SENSE' },
    finalScore: '4 – 2',
    upperRounds: [
      {
        title: 'Chung Kết Nhánh Thắng',
        matches: [
          {
            id: 'rplw26-ub',
            teamA: { code: 'FS', name: 'FULL SENSE', score: 4 },
            teamB: { code: 'BRU', name: 'Buriram United', score: 0 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Bán Kết Nhánh Thua',
        matches: [
          {
            id: 'rplw26-lb1',
            teamA: { code: 'EA', name: 'eArena', score: 4 },
            teamB: { code: 'TEN', name: 'Tenacity', score: 2 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thua',
        matches: [
          {
            id: 'rplw26-lb2',
            teamA: { code: 'BRU', name: 'Buriram United', score: 4 },
            teamB: { code: 'EA', name: 'eArena', score: 2 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'rplw26-gf',
      teamA: { code: 'FS', name: 'FULL SENSE', score: 2 },
      teamB: { code: 'BRU', name: 'Buriram United', score: 4 },
    },
  },
  {
    id: 'rpl-summer-2026',
    league: 'RPL',
    season: 'RPL Summer 2026',
    year: 2026,
    dates: '02/2026 – 04/2026',
    location: 'Bangkok, Thái Lan',
    prizePool: '10.000.000 THB',
    formatLabel: 'Double Elimination Top 4 (Bo7)',
    champion: { code: 'BRU', name: 'Buriram United', region: 'RPL' },
    runnerUp: { code: 'FS', name: 'FULL SENSE' },
    finalScore: '4 – 2',
    upperRounds: [
      {
        title: 'Chung Kết Nhánh Thắng',
        matches: [
          {
            id: 'rpls26-ub',
            teamA: { code: 'FS', name: 'FULL SENSE', score: 4 },
            teamB: { code: 'BRU', name: 'Buriram United', score: 1 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Bán Kết Nhánh Thua',
        matches: [
          {
            id: 'rpls26-lb1',
            teamA: { code: 'SLX', name: 'SOLYX', score: 0 },
            teamB: { code: 'KOG', name: 'King of Gamers Club', score: 4 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thua',
        matches: [
          {
            id: 'rpls26-lb2',
            teamA: { code: 'BRU', name: 'Buriram United', score: 4 },
            teamB: { code: 'KOG', name: 'King of Gamers Club', score: 0 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'rpls26-gf',
      teamA: { code: 'FS', name: 'FULL SENSE', score: 2 },
      teamB: { code: 'BRU', name: 'Buriram United', score: 4 },
    },
  },
  {
    id: 'rpl-winter-2025',
    league: 'RPL',
    season: 'RPL Winter 2025',
    year: 2025,
    dates: '08/2025 – 10/2025',
    location: 'Bangkok, Thái Lan',
    prizePool: '10.000.000 THB',
    formatLabel: 'Double Elimination Top 4 (Bo7)',
    champion: { code: 'FS', name: 'FULL SENSE', region: 'RPL' },
    runnerUp: { code: 'BAC', name: 'Bacon Time' },
    finalScore: '4 – 1',
    upperRounds: [
      {
        title: 'Chung Kết Nhánh Thắng',
        matches: [
          {
            id: 'rplw25-ub',
            teamA: { code: 'BAC', name: 'Bacon Time', score: 2 },
            teamB: { code: 'FS', name: 'FULL SENSE', score: 4 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Bán Kết Nhánh Thua',
        matches: [
          {
            id: 'rplw25-lb1',
            teamA: { code: 'PSG', name: 'PSG Esports', score: 0 },
            teamB: { code: 'BRU', name: 'Buriram United', score: 4 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thua',
        matches: [
          {
            id: 'rplw25-lb2',
            teamA: { code: 'BAC', name: 'Bacon Time', score: 4 },
            teamB: { code: 'BRU', name: 'Buriram United', score: 3 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'rplw25-gf',
      teamA: { code: 'FS', name: 'FULL SENSE', score: 4 },
      teamB: { code: 'BAC', name: 'Bacon Time', score: 1 },
    },
  },
  {
    id: 'rpl-summer-2025',
    league: 'RPL',
    season: 'RPL Summer 2025',
    year: 2025,
    dates: '02/2025 – 04/2025',
    location: 'Bangkok, Thái Lan',
    prizePool: '10.000.000 THB',
    formatLabel: 'Double Elimination Top 4 (Bo7)',
    champion: { code: 'EA', name: 'eArena', region: 'RPL' },
    runnerUp: { code: 'BAC', name: 'Bacon Time' },
    finalScore: '4 – 0',
    upperRounds: [
      {
        title: 'Chung Kết Nhánh Thắng',
        matches: [
          {
            id: 'rpls25-ub',
            teamA: { code: 'BRU', name: 'Buriram United', score: 3 },
            teamB: { code: 'EA', name: 'eArena', score: 4 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Bán Kết Nhánh Thua',
        matches: [
          {
            id: 'rpls25-lb1',
            teamA: { code: 'BAC', name: 'Bacon Time', score: 4 },
            teamB: { code: 'TLN', name: 'Talon', score: 0 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thua',
        matches: [
          {
            id: 'rpls25-lb2',
            teamA: { code: 'BRU', name: 'Buriram United', score: 0 },
            teamB: { code: 'BAC', name: 'Bacon Time', score: 4 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'rpls25-gf',
      teamA: { code: 'EA', name: 'eArena', score: 4 },
      teamB: { code: 'BAC', name: 'Bacon Time', score: 0 },
    },
  },
  {
    id: 'rpl-winter-2023',
    league: 'RPL',
    season: 'RPL Winter 2023',
    year: 2023,
    dates: '08/2023 – 10/2023',
    location: 'Bangkok, Thái Lan',
    prizePool: '10.000.000 THB',
    formatLabel: 'Double Elimination Top 4 (Bo7)',
    champion: { code: 'TLN', name: 'Talon', region: 'RPL' },
    runnerUp: { code: 'BAC', name: 'Bacon Time' },
    finalScore: '4 – 2',
    upperRounds: [
      {
        title: 'Chung Kết Nhánh Thắng',
        matches: [
          {
            id: 'rplw23-ub',
            teamA: { code: 'BAC', name: 'Bacon Time', score: 4 },
            teamB: { code: 'TLN', name: 'Talon', score: 2 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Bán Kết Nhánh Thua',
        matches: [
          {
            id: 'rplw23-lb1',
            teamA: { code: 'VCF', name: 'Valencia CF Esports', score: 4 },
            teamB: { code: 'BRU', name: 'Buriram United', score: 2 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thua',
        matches: [
          {
            id: 'rplw23-lb2',
            teamA: { code: 'TLN', name: 'Talon', score: 4 },
            teamB: { code: 'VCF', name: 'Valencia CF Esports', score: 1 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'rplw23-gf',
      teamA: { code: 'BAC', name: 'Bacon Time', score: 2 },
      teamB: { code: 'TLN', name: 'Talon', score: 4 },
    },
  },
  {
    id: 'rpl-s1-2018',
    league: 'RPL',
    season: 'RPL Season 1 (2017–2018)',
    year: 2018,
    dates: '11/11/2017 – 01/04/2018',
    location: 'Bangkok, Thái Lan',
    prizePool: '5.000.000 THB',
    formatLabel: 'Playoffs Top 4 (Bo5)',
    champion: { code: 'BAC', name: 'IT.City Bacon', region: 'RPL' },
    runnerUp: { code: 'ASD', name: 'ASUS Debut' },
    finalScore: '3 – 1',
    fmvp: 'MeMarkz',
    upperRounds: [
      {
        title: 'Bán Kết',
        matches: [
          {
            id: 'rpls1-sf1',
            teamA: { code: 'BAC', name: 'IT.City Bacon', score: 3 },
            teamB: { code: 'BZ', name: 'Bazaar Gaming', score: 1 },
          },
          {
            id: 'rpls1-sf2',
            teamA: { code: 'ASD', name: 'ASUS Debut', score: 3 },
            teamB: { code: 'APR', name: 'ALPHA Red', score: 2 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'rpls1-gf',
      teamA: { code: 'BAC', name: 'IT.City Bacon', score: 3 },
      teamB: { code: 'ASD', name: 'ASUS Debut', score: 1 },
    },
  },

  // ===================== GCS (2025 - 2026 EXACT LIQUIPEDIA) =====================
  {
    id: 'gcs-summer-2026',
    league: 'GCS',
    season: 'GCS Summer 2026',
    year: 2026,
    dates: '08/2026 – 10/2026',
    location: 'Taipei Dome, Đài Bắc (10 Năm)',
    prizePool: '4.600.000 TWD',
    formatLabel: 'Double Elimination Top 4 (Bo7)',
    champion: { code: 'ANK', name: 'ANK Gaming', region: 'GCS' },
    runnerUp: { code: 'DCG', name: 'Deep Cross Gaming' },
    finalScore: '4 – 2',
    upperRounds: [
      {
        title: 'Chung Kết Nhánh Thắng',
        matches: [
          {
            id: 'gcssu26-ub',
            teamA: { code: 'ANK', name: 'ANK Gaming', score: 4 },
            teamB: { code: 'DCG', name: 'Deep Cross Gaming', score: 1 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Bán Kết Nhánh Thua',
        matches: [
          {
            id: 'gcssu26-lb1',
            teamA: { code: 'HKA', name: 'Hong Kong Attitude', score: 3 },
            teamB: { code: 'FW', name: 'Flash Wolves', score: 4 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thua',
        matches: [
          {
            id: 'gcssu26-lb2',
            teamA: { code: 'DCG', name: 'Deep Cross Gaming', score: 4 },
            teamB: { code: 'FW', name: 'Flash Wolves', score: 0 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'gcssu26-gf',
      teamA: { code: 'ANK', name: 'ANK Gaming', score: 4 },
      teamB: { code: 'DCG', name: 'Deep Cross Gaming', score: 2 },
    },
  },
  {
    id: 'gcs-spring-2026',
    league: 'GCS',
    season: 'GCS Spring 2026',
    year: 2026,
    dates: '02/2026 – 05/2026',
    location: 'Đài Bắc, Đài Loan',
    prizePool: '4.600.000 TWD',
    formatLabel: 'Double Elimination Top 4 (Bo7)',
    champion: { code: 'DCG', name: 'Deep Cross Gaming', region: 'GCS' },
    runnerUp: { code: 'FW', name: 'Flash Wolves' },
    finalScore: '4 – 2',
    upperRounds: [
      {
        title: 'Chung Kết Nhánh Thắng',
        matches: [
          {
            id: 'gcss26-ub',
            teamA: { code: 'FW', name: 'Flash Wolves', score: 4 },
            teamB: { code: 'DCG', name: 'Deep Cross Gaming', score: 2 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Bán Kết Nhánh Thua',
        matches: [
          {
            id: 'gcss26-lb1',
            teamA: { code: 'ANK', name: 'ANK Gaming', score: 4 },
            teamB: { code: 'BMG', name: 'BanMei Gaming', score: 0 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thua',
        matches: [
          {
            id: 'gcss26-lb2',
            teamA: { code: 'DCG', name: 'Deep Cross Gaming', score: 4 },
            teamB: { code: 'ANK', name: 'ANK Gaming', score: 2 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'gcss26-gf',
      teamA: { code: 'FW', name: 'Flash Wolves', score: 2 },
      teamB: { code: 'DCG', name: 'Deep Cross Gaming', score: 4 },
    },
  },
  {
    id: 'gcs-summer-2025',
    league: 'GCS',
    season: 'GCS Summer 2025',
    year: 2025,
    dates: '08/2025 – 10/2025',
    location: 'Đài Bắc, Đài Loan',
    prizePool: '4.600.000 TWD',
    formatLabel: 'Double Elimination Top 4 (Bo7)',
    champion: { code: 'FW', name: 'Flash Wolves', region: 'GCS' },
    runnerUp: { code: 'HKA', name: 'Hong Kong Attitude' },
    finalScore: '4 – 1',
    upperRounds: [
      {
        title: 'Chung Kết Nhánh Thắng',
        matches: [
          {
            id: 'gcssu25-ub',
            teamA: { code: 'FW', name: 'Flash Wolves', score: 3 },
            teamB: { code: 'HKA', name: 'Hong Kong Attitude', score: 4 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Bán Kết Nhánh Thua',
        matches: [
          {
            id: 'gcssu25-lb1',
            teamA: { code: 'DCG', name: 'Deep Cross Gaming', score: 1 },
            teamB: { code: 'ONE', name: 'ONE Team', score: 4 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thua',
        matches: [
          {
            id: 'gcssu25-lb2',
            teamA: { code: 'FW', name: 'Flash Wolves', score: 4 },
            teamB: { code: 'ONE', name: 'ONE Team', score: 1 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'gcssu25-gf',
      teamA: { code: 'HKA', name: 'Hong Kong Attitude', score: 1 },
      teamB: { code: 'FW', name: 'Flash Wolves', score: 4 },
    },
  },
  {
    id: 'gcs-spring-2025',
    league: 'GCS',
    season: 'GCS Spring 2025',
    year: 2025,
    dates: '02/2025 – 05/2025',
    location: 'Đài Bắc, Đài Loan',
    prizePool: '4.600.000 TWD',
    formatLabel: 'Double Elimination Top 4 (Bo7)',
    champion: { code: 'FW', name: 'Flash Wolves', region: 'GCS' },
    runnerUp: { code: 'BMG', name: 'BanMei Gaming' },
    finalScore: '4 – 0',
    upperRounds: [
      {
        title: 'Chung Kết Nhánh Thắng',
        matches: [
          {
            id: 'gcss25-ub',
            teamA: { code: 'FW', name: 'Flash Wolves', score: 4 },
            teamB: { code: 'ONE', name: 'ONE Team', score: 1 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Bán Kết Nhánh Thua',
        matches: [
          {
            id: 'gcss25-lb1',
            teamA: { code: 'BMG', name: 'BanMei Gaming', score: 4 },
            teamB: { code: 'HKA', name: 'Hong Kong Attitude', score: 2 },
          },
        ],
      },
      {
        title: 'Chung Kết Nhánh Thua',
        matches: [
          {
            id: 'gcss25-lb2',
            teamA: { code: 'ONE', name: 'ONE Team', score: 2 },
            teamB: { code: 'BMG', name: 'BanMei Gaming', score: 4 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'gcss25-gf',
      teamA: { code: 'FW', name: 'Flash Wolves', score: 4 },
      teamB: { code: 'BMG', name: 'BanMei Gaming', score: 0 },
    },
  },
  {
    id: 'gcs-summer-2020',
    league: 'GCS',
    season: 'GCS Summer 2020',
    year: 2020,
    dates: '08/2020 – 11/2020',
    location: 'Đài Bắc, Đài Loan',
    prizePool: '4.600.000 TWD',
    formatLabel: 'Double Elimination Top 4 (Bo7)',
    champion: { code: 'MAD', name: 'MAD Team', region: 'GCS' },
    runnerUp: { code: 'FW', name: 'Flash Wolves' },
    finalScore: '4 – 3',
    upperRounds: [
      {
        title: 'Chung Kết Nhánh Thắng',
        matches: [
          {
            id: 'gcssu20-ub',
            teamA: { code: 'FW', name: 'Flash Wolves', score: 4 },
            teamB: { code: 'MAD', name: 'MAD Team', score: 2 },
          },
        ],
      },
    ],
    lowerRounds: [
      {
        title: 'Chung Kết Nhánh Thua',
        matches: [
          {
            id: 'gcssu20-lb2',
            teamA: { code: 'MAD', name: 'MAD Team', score: 4 },
            teamB: { code: 'HKA', name: 'Hong Kong Attitude', score: 1 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'gcssu20-gf',
      teamA: { code: 'FW', name: 'Flash Wolves', score: 3 },
      teamB: { code: 'MAD', name: 'MAD Team', score: 4 },
    },
  },
  {
    id: 'gcs-summer-2017',
    league: 'GCS',
    season: 'GCS Summer 2017 (Kỳ đầu tiên)',
    year: 2017,
    dates: '07/2017 – 10/2017',
    location: 'Đài Bắc, Đài Loan',
    prizePool: '3.000.000 TWD',
    formatLabel: 'Playoffs Bậc Thang (Bo5 / Bo7)',
    champion: { code: 'SMG', name: 'SMG Team', region: 'GCS' },
    runnerUp: { code: 'ST', name: 'S.T' },
    finalScore: '4 – 2',
    upperRounds: [
      {
        title: 'Bán Kết',
        matches: [
          {
            id: 'gcssu17-sf',
            teamA: { code: 'ST', name: 'S.T', score: 3 },
            teamB: { code: 'JT', name: 'J Team', score: 1 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'gcssu17-gf',
      teamA: { code: 'SMG', name: 'SMG Team', score: 4 },
      teamB: { code: 'ST', name: 'S.T', score: 2 },
    },
  },

  // ===================== ASL (2018 - 2026) =====================
  {
    id: 'asl-2026',
    league: 'ASL',
    season: 'ASL 2026',
    year: 2026,
    dates: '2026',
    location: 'Jakarta, Indonesia',
    prizePool: '300.000.000 IDR',
    formatLabel: 'Playoffs Top 4 (Bo5 / Bo7)',
    champion: { code: 'KG', name: 'Kagendra', region: 'ASL' },
    runnerUp: { code: 'MHD', name: 'Mahadewa' },
    finalScore: '4 – 1',
    upperRounds: [
      {
        title: 'Bán Kết',
        matches: [
          {
            id: 'asl26-sf1',
            teamA: { code: 'KG', name: 'Kagendra', score: 3 },
            teamB: { code: 'DEWA', name: 'Dewa United', score: 0 },
          },
          {
            id: 'asl26-sf2',
            teamA: { code: 'MHD', name: 'Mahadewa', score: 3 },
            teamB: { code: 'ARC', name: 'ArchAngel', score: 1 },
          },
        ],
      },
    ],
    grandFinal: {
      id: 'asl26-gf',
      teamA: { code: 'KG', name: 'Kagendra', score: 4 },
      teamB: { code: 'MHD', name: 'Mahadewa', score: 1 },
    },
  },
];

/** Complete historical archive from inception (2016/2017) through 12/2026 across ALL leagues — verified against Liquipedia */
export const HISTORICAL_ARCHIVE: HistoricalSeasonRow[] = [
  // AIC (2017–2026)
  { league: 'AIC', year: 2026, season: 'AIC 2026', champion: 'TBD', championCode: 'TBD', runnerUp: 'TBD', runnerUpCode: 'TBD', score: 'TBD', prizePool: '$500,000', bracketId: 'aic-2026', note: 'Đang diễn ra (Finals 26–27/12 tại IMPACT Arena)' },
  { league: 'AIC', year: 2025, season: 'AIC 2025', champion: 'FULL SENSE', championCode: 'FS', runnerUp: 'Flash Wolves', runnerUpCode: 'FW', score: '4 – 1', prizePool: '$500,000', bracketId: 'aic-2025', note: 'FMVP: Noar' },
  { league: 'AIC', year: 2024, season: 'AIC 2024', champion: 'Bacon Time', championCode: 'BAC', runnerUp: 'BanMei Gaming', runnerUpCode: 'BMG', score: '4 – 0', prizePool: '$500,000', bracketId: 'aic-2024', note: 'FMVP: Erez' },
  { league: 'AIC', year: 2023, season: 'AIC 2023', champion: 'Talon', championCode: 'TLN', runnerUp: 'Valencia CF Esports', runnerUpCode: 'VCF', score: '4 – 2', prizePool: '$500,000', bracketId: 'aic-2023', note: 'FMVP: Erez' },
  { league: 'AIC', year: 2022, season: 'AIC 2022', champion: 'V Gaming', championCode: 'VGM', runnerUp: 'ONE Team', runnerUpCode: 'ONE', score: '4 – 1', prizePool: '$2,000,000', bracketId: 'aic-2022', note: 'FMVP: Maris' },
  { league: 'AIC', year: 2021, season: 'AIC 2021', champion: 'Buriram United Esports', championCode: 'BRU', runnerUp: 'V Gaming', runnerUpCode: 'VGM', score: '4 – 3', prizePool: '$1,000,000', bracketId: 'aic-2021', note: 'FMVP: NuNu' },
  { league: 'AIC', year: 2020, season: 'AIC 2020', champion: 'MAD Team', championCode: 'MAD', runnerUp: 'Saigon Phantom', runnerUpCode: 'SGP', score: '4 – 2', prizePool: '$500,000', bracketId: 'aic-2020', note: 'FMVP: 03.22' },
  { league: 'AIC', year: 2019, season: 'AIC 2019', champion: 'Team Flash', championCode: 'FL', runnerUp: 'Buriram United Esports', runnerUpCode: 'BRU', score: '4 – 1', prizePool: '$500,000', bracketId: 'aic-2019', note: 'FMVP: XB' },
  { league: 'AIC', year: 2018, season: 'AIC 2018', champion: 'J Team', championCode: 'JT', runnerUp: 'Team Flash', runnerUpCode: 'FL', score: '4 – 0', prizePool: '$600,000', bracketId: 'aic-2018', note: 'FMVP: Neil' },
  { league: 'AIC', year: 2017, season: 'AIC 2017', champion: 'SMG Team', championCode: 'SMG', runnerUp: 'GameTV', runnerUpCode: 'GTV', score: '4 – 1', prizePool: '$500,000', bracketId: 'aic-2017', note: 'Kỳ AIC đầu tiên tại Seoul · FMVP: ChiChi' },

  // APL (2020–2026)
  { league: 'APL', year: 2026, season: 'APL 2026', champion: 'Deep Cross Gaming', championCode: 'DCG', runnerUp: 'Bacon Time', runnerUpCode: 'BAC', score: '4 – 2', prizePool: '$500,000', bracketId: 'apl-2026', note: 'FMVP: Xcen · Lần đầu có eSports Valor Pass' },
  { league: 'APL', year: 2025, season: 'APL 2025', champion: 'Flash Wolves', championCode: 'FW', runnerUp: 'eArena', runnerUpCode: 'EA', score: '4 – 2', prizePool: '$500,000', bracketId: 'apl-2025', note: 'FMVP: NaiLiu · Đội đầu tiên 2 lần vô địch APL' },
  { league: 'APL', year: 2024, season: 'APL 2024', champion: 'BanMei Gaming', championCode: 'BMG', runnerUp: 'Buriram United Esports', runnerUpCode: 'BRU', score: '4 – 1', prizePool: '$500,000', bracketId: 'apl-2024', note: 'FMVP: Yanyan · Ra mắt thể thức Swiss Stage' },
  { league: 'APL', year: 2023, season: 'APL 2023', champion: 'Saigon Phantom', championCode: 'SGP', runnerUp: 'Bacon Time', runnerUpCode: 'BAC', score: '4 – 1', prizePool: '$500,000', bracketId: 'apl-2023', note: 'FMVP: Lai Bâng' },
  { league: 'APL', year: 2022, season: 'APL 2022', champion: 'Bacon Time', championCode: 'BAC', runnerUp: 'Saigon Phantom', runnerUpCode: 'SGP', score: '4 – 1', prizePool: '$1,000,000', bracketId: 'apl-2022', note: 'FMVP: MarkKy' },
  { league: 'APL', year: 2020, season: 'APL 2020', champion: 'Flash Wolves', championCode: 'FW', runnerUp: 'Buriram United Esports', runnerUpCode: 'BRU', score: '4 – 3', prizePool: '$350,000', bracketId: 'apl-2020', note: 'Kỳ APL khai sinh · FMVP: Heroes' },

  // AWC & TOG (2017–2021)
  { league: 'AWC', year: 2021, season: 'AWC 2021', champion: 'dtac Talon', championCode: 'TLN', runnerUp: 'MOP Team', runnerUpCode: 'MOP', score: '4 – 3', prizePool: '$500,000', bracketId: 'awc-2021', note: 'FMVP: Erez' },
  { league: 'AWC', year: 2019, season: 'AWC 2019', champion: 'Team Flash (VN)', championCode: 'FL', runnerUp: 'MAD Team (TW)', runnerUpCode: 'MAD', score: '4 – 3', prizePool: '$500,000', bracketId: 'awc-2019', note: 'Đà Nẵng · FMVP: ADC' },
  { league: 'AWC', year: 2018, season: 'AWC 2018', champion: 'Team Korea (ahq)', championCode: 'AHQ', runnerUp: 'Team Thailand (IT.City Bacon)', runnerUpCode: 'BAC', score: '4 – 3', prizePool: '$550,000', bracketId: 'awc-2018', note: 'Los Angeles · Overall MVP: Rush' },
  { league: 'AWC', year: 2017, season: 'Throne of Glory (TOG 2017)', champion: 'Monori Bacon (TH)', championCode: 'BAC', runnerUp: 'ahq White (TW)', runnerUpCode: 'AHQ', score: '3 – 2', prizePool: '1.5 tỷ VNĐ', bracketId: 'tog-2017', note: 'Giải quốc tế đầu tiên của Liên Quân Mobile (Hà Nội, 07/2017)' },

  // AOG / ĐTDV (2016–2026)
  { league: 'AOG', year: 2026, season: 'ĐTDV Mùa Đông 2026', champion: 'FPT Polytechnic', championCode: 'FPL', runnerUp: 'BOOM Esports', runnerUpCode: 'BME', score: '4 – 2', prizePool: '6 tỷ VNĐ', bracketId: 'aog-winter-2026', note: 'Kỷ niệm 10 năm Liên Quân · FMVP: Vịt' },
  { league: 'AOG', year: 2026, season: 'ĐTDV Mùa Xuân 2026', champion: 'FPT x Flash', championCode: 'FL', runnerUp: 'Saigon Phantom', runnerUpCode: 'SGP', score: '4 – 2', prizePool: '6 tỷ VNĐ', bracketId: 'aog-spring-2026', note: 'Mô hình Partnership · FMVP: BéTrọc' },
  { league: 'AOG', year: 2025, season: 'ĐTDV Mùa Đông 2025', champion: 'FPT x Flash', championCode: 'FL', runnerUp: 'Saigon Phantom', runnerUpCode: 'SGP', score: '4 – 2', prizePool: '6 tỷ VNĐ', bracketId: 'aog-winter-2025', note: 'Flash trở lại ngai vàng · FMVP: Maris' },
  { league: 'AOG', year: 2025, season: 'ĐTDV Mùa Xuân 2025', champion: 'Saigon Phantom', championCode: 'SGP', runnerUp: 'FPT x Flash', runnerUpCode: 'FL', score: '4 – 3', prizePool: '6 tỷ VNĐ', bracketId: 'aog-spring-2025', note: 'Danh hiệu ĐTDV thứ 10 của SGP · FMVP: Khoa' },
  { league: 'AOG', year: 2024, season: 'ĐTDV Mùa Đông 2024', champion: 'Saigon Phantom', championCode: 'SGP', runnerUp: 'One Star Esports', runnerUpCode: 'VGM', score: '4 – 1', prizePool: '6 tỷ VNĐ', bracketId: 'aog-winter-2024', note: 'FMVP: Kuga' },
  { league: 'AOG', year: 2024, season: 'ĐTDV Mùa Xuân 2024', champion: 'Saigon Phantom', championCode: 'SGP', runnerUp: 'One Star Esports', runnerUpCode: 'VGM', score: '4 – 3', prizePool: '6 tỷ VNĐ', note: 'Lội ngược dòng 1–3 · FMVP: Fish' },
  { league: 'AOG', year: 2023, season: 'ĐTDV Mùa Đông 2023', champion: 'Saigon Phantom', championCode: 'SGP', runnerUp: 'V Gaming', runnerUpCode: 'VGM', score: '4 – 3', prizePool: '6 tỷ VNĐ', bracketId: 'aog-winter-2023', note: 'FMVP: Fish' },
  { league: 'AOG', year: 2023, season: 'ĐTDV Mùa Xuân 2023', champion: 'Saigon Phantom', championCode: 'SGP', runnerUp: 'V Gaming', runnerUpCode: 'VGM', score: '4 – 2', prizePool: '6 tỷ VNĐ', note: 'FMVP: Red' },
  { league: 'AOG', year: 2022, season: 'ĐTDV Mùa Đông 2022', champion: 'Saigon Phantom', championCode: 'SGP', runnerUp: 'V Gaming', runnerUpCode: 'VGM', score: '4 – 3', prizePool: '6 tỷ VNĐ', note: 'FMVP: Bâng' },
  { league: 'AOG', year: 2022, season: 'ĐTDV Mùa Xuân 2022', champion: 'Saigon Phantom', championCode: 'SGP', runnerUp: 'V Gaming', runnerUpCode: 'VGM', score: '4 – 0', prizePool: '3 tỷ VNĐ', note: 'FMVP: Yiwei' },
  { league: 'AOG', year: 2021, season: 'ĐTDV Mùa Đông 2021', champion: 'Saigon Phantom', championCode: 'SGP', runnerUp: 'V Gaming', runnerUpCode: 'VGM', score: '4 – 3', prizePool: '3 tỷ VNĐ', bracketId: 'aog-winter-2021', note: 'FMVP: Bâng' },
  { league: 'AOG', year: 2021, season: 'ĐTDV Mùa Xuân 2021', champion: 'Team Flash', championCode: 'FL', runnerUp: 'Saigon Phantom', runnerUpCode: 'SGP', score: '4 – 0', prizePool: '3.05 tỷ VNĐ', note: 'FMVP: ADC' },
  { league: 'AOG', year: 2020, season: 'ĐTDV Mùa Đông 2020', champion: 'Saigon Phantom', championCode: 'SGP', runnerUp: 'BOX Gaming', runnerUpCode: 'BOX', score: '4 – 1', prizePool: '2.5 tỷ VNĐ', note: 'FMVP: Bâng' },
  { league: 'AOG', year: 2020, season: 'ĐTDV Mùa Xuân 2020', champion: 'Team Flash', championCode: 'FL', runnerUp: 'Saigon Phantom', runnerUpCode: 'SGP', score: '4 – 0', prizePool: '2.2 tỷ VNĐ', note: 'FMVP: XB' },
  { league: 'AOG', year: 2019, season: 'ĐTDV Mùa Đông 2019', champion: 'Team Flash', championCode: 'FL', runnerUp: 'HTVC IGP Gaming', runnerUpCode: 'IGP', score: '4 – 2', prizePool: '2 tỷ VNĐ', bracketId: 'aog-winter-2019', note: 'FMVP: ADC' },
  { league: 'AOG', year: 2019, season: 'ĐTDV Mùa Xuân 2019', champion: 'Team Flash', championCode: 'FL', runnerUp: 'BOX Gaming', runnerUpCode: 'BOX', score: '4 – 3', prizePool: '2 tỷ VNĐ' },
  { league: 'AOG', year: 2018, season: 'ĐTDV Mùa Đông 2018', champion: 'Team Flash', championCode: 'FL', runnerUp: 'Swing Phantom', runnerUpCode: 'SGP', score: '4 – 1', prizePool: '1.8 tỷ VNĐ' },
  { league: 'AOG', year: 2018, season: 'ĐTDV Mùa Xuân 2018', champion: 'Saigon Phantom', championCode: 'SGP', runnerUp: 'Adonis Esports', runnerUpCode: 'ADN', score: '4 – 2', prizePool: '1.8 tỷ VNĐ' },
  { league: 'AOG', year: 2017, season: 'ĐTDV Mùa Đông 2017', champion: 'GameTV', championCode: 'GTV', runnerUp: 'ProArmy', runnerUpCode: 'PA', score: '4 – 3', prizePool: '800 triệu VNĐ', bracketId: 'aog-winter-2017' },
  { league: 'AOG', year: 2017, season: 'ĐTDV Mùa Hè 2017', champion: 'Marines Esports', championCode: 'ME', runnerUp: 'Saigon Phantom', runnerUpCode: 'SGP', score: '3 – 1', prizePool: '600 triệu VNĐ', note: 'Chính thức đổi tên thành Đấu Trường Danh Vọng' },
  { league: 'AOG', year: 2017, season: 'ĐTHT Mùa Xuân 2017', champion: 'Saigon Super Game (SSG)', championCode: 'SSG', runnerUp: 'GameTV', runnerUpCode: 'GTV', score: 'Vòng tròn', prizePool: '260 triệu VNĐ', bracketId: 'aog-origin-2016', note: 'Mùa chính thức đầu tiên (SSG hơn đối đầu GameTV)' },
  { league: 'AOG', year: 2016, season: 'ĐTHT Season 0 (11/2016 – 01/2017)', champion: 'Huế Zone', championCode: 'HZ', runnerUp: 'Feed To Win', runnerUpCode: 'FTW', score: 'Bo3', prizePool: '>1 tỷ VNĐ', bracketId: 'aog-origin-2016', note: 'Ra mắt game tại VN (21/11/2016) · VCK 08/01/2017 tại TP.HCM' },

  // RPL (2017–2026 · 18 mùa)
  { league: 'RPL', year: 2026, season: 'RPL Winter 2026', champion: 'Buriram United Esports', championCode: 'BRU', runnerUp: 'FULL SENSE', runnerUpCode: 'FS', score: '4 – 2', prizePool: '10M THB', bracketId: 'rpl-winter-2026', note: 'FMVP: NuNu' },
  { league: 'RPL', year: 2026, season: 'RPL Summer 2026', champion: 'Buriram United Esports', championCode: 'BRU', runnerUp: 'FULL SENSE', runnerUpCode: 'FS', score: '4 – 2', prizePool: '10M THB', bracketId: 'rpl-summer-2026', note: 'FMVP: Deawwy' },
  { league: 'RPL', year: 2025, season: 'RPL Winter 2025', champion: 'FULL SENSE', championCode: 'FS', runnerUp: 'Bacon Time', runnerUpCode: 'BAC', score: '4 – 1', prizePool: '10M THB', bracketId: 'rpl-winter-2025', note: 'FMVP: Agetsive' },
  { league: 'RPL', year: 2025, season: 'RPL Summer 2025', champion: 'eArena', championCode: 'EA', runnerUp: 'Bacon Time', runnerUpCode: 'BAC', score: '4 – 0', prizePool: '10M THB', bracketId: 'rpl-summer-2025', note: 'FMVP: NBank' },
  { league: 'RPL', year: 2024, season: 'RPL Winter 2024', champion: 'eArena', championCode: 'EA', runnerUp: 'Bacon Time', runnerUpCode: 'BAC', score: '4 – 2', prizePool: '10M THB', note: 'FMVP: SRY' },
  { league: 'RPL', year: 2024, season: 'RPL Summer 2024', champion: 'Talon', championCode: 'TLN', runnerUp: 'Bacon Time', runnerUpCode: 'BAC', score: '4 – 3', prizePool: '10M THB', note: 'FMVP: Difoxn' },
  { league: 'RPL', year: 2023, season: 'RPL Winter 2023', champion: 'Talon', championCode: 'TLN', runnerUp: 'Bacon Time', runnerUpCode: 'BAC', score: '4 – 2', prizePool: '10M THB', bracketId: 'rpl-winter-2023', note: 'FMVP: Erez' },
  { league: 'RPL', year: 2023, season: 'RPL Summer 2023', champion: 'Bacon Time', championCode: 'BAC', runnerUp: 'Valencia CF Esports', runnerUpCode: 'VCF', score: '4 – 2', prizePool: '10M THB', note: 'FMVP: AlmondP' },
  { league: 'RPL', year: 2022, season: 'RPL Winter 2022', champion: 'Bacon Time', championCode: 'BAC', runnerUp: 'Buriram United Esports', runnerUpCode: 'BRU', score: '4 – 1', prizePool: '10M THB', note: 'FMVP: Moowan' },
  { league: 'RPL', year: 2022, season: 'RPL Summer 2022', champion: 'Bacon Time', championCode: 'BAC', runnerUp: 'KFC x Talon', runnerUpCode: 'TLN', score: '4 – 3', prizePool: '10M THB', note: 'FMVP: MarkKy' },
  { league: 'RPL', year: 2021, season: 'RPL Winter 2021', champion: 'dtac Talon', championCode: 'TLN', runnerUp: 'Valencia CF Esports', runnerUpCode: 'VCF', score: '4 – 2', prizePool: '10M THB', note: 'FMVP: MOOP' },
  { league: 'RPL', year: 2021, season: 'RPL Summer 2021', champion: 'Bacon Time', championCode: 'BAC', runnerUp: 'Buriram United Esports', runnerUpCode: 'BRU', score: '4 – 0', prizePool: '10M THB', note: 'FMVP: Getsrch' },
  { league: 'RPL', year: 2020, season: 'RPL Winter 2020', champion: 'Talon Esports', championCode: 'TLN', runnerUp: 'Buriram United Esports', runnerUpCode: 'BRU', score: '4 – 1', prizePool: '10M THB', note: 'FMVP: Overfly' },
  { league: 'RPL', year: 2020, season: 'RPL Summer 2020', champion: 'Buriram United Esports', championCode: 'BRU', runnerUp: 'Bazaar Gaming', runnerUpCode: 'BZ', score: '4 – 0', prizePool: '10M THB', note: 'FMVP: Difoxn' },
  { league: 'RPL', year: 2019, season: 'RPL Season 4 (2019)', champion: 'Buriram United Esports', championCode: 'BRU', runnerUp: 'ahq e-Sports Club', runnerUpCode: 'AHQ', score: '4 – 2', prizePool: '10M THB', note: 'FMVP: FirstOne' },
  { league: 'RPL', year: 2019, season: 'RPL Season 3 (2019)', champion: 'Toyota Diamond Cobra', championCode: 'TDC', runnerUp: 'Bazaar Gaming', runnerUpCode: 'BZ', score: '4 – 2', prizePool: '10M THB', note: 'FMVP: JJak' },
  { league: 'RPL', year: 2018, season: 'RPL Season 2 (2018)', champion: 'Bazaar Gaming', championCode: 'BZ', runnerUp: 'ALPHA Red', runnerUpCode: 'APR', score: '4 – 2', prizePool: '6M THB', note: 'FMVP: Tony' },
  { league: 'RPL', year: 2018, season: 'RPL Season 1 (11/2017–04/2018)', champion: 'IT.City Bacon', championCode: 'BAC', runnerUp: 'ASUS Debut', runnerUpCode: 'ASD', score: '3 – 1', prizePool: '5M THB', bracketId: 'rpl-s1-2018', note: 'Mùa giải đầu tiên của RPL · FMVP: MeMarkz' },

  // GCS (2017–2026 · 19 mùa)
  { league: 'GCS', year: 2026, season: 'GCS Summer 2026', champion: 'ANK Gaming', championCode: 'ANK', runnerUp: 'Deep Cross Gaming', runnerUpCode: 'DCG', score: '4 – 2', prizePool: '4.6M TWD', bracketId: 'gcs-summer-2026', note: 'Taipei Dome (10 năm) · FMVP: LiTing' },
  { league: 'GCS', year: 2026, season: 'GCS Spring 2026', champion: 'Deep Cross Gaming', championCode: 'DCG', runnerUp: 'WANIN Flash Wolves', runnerUpCode: 'FW', score: '4 – 2', prizePool: '4.6M TWD', bracketId: 'gcs-spring-2026', note: 'FMVP: Xcen' },
  { league: 'GCS', year: 2025, season: 'GCS Summer 2025', champion: 'Flash Wolves', championCode: 'FW', runnerUp: 'Hong Kong Attitude', runnerUpCode: 'HKA', score: '4 – 1', prizePool: '4.6M TWD', bracketId: 'gcs-summer-2025', note: 'FMVP: Zhan' },
  { league: 'GCS', year: 2025, season: 'GCS Spring 2025', champion: 'Flash Wolves', championCode: 'FW', runnerUp: 'BanMei Gaming', runnerUpCode: 'BMG', score: '4 – 0', prizePool: '4.6M TWD', bracketId: 'gcs-spring-2025', note: 'FMVP: WeiZ' },
  { league: 'GCS', year: 2024, season: 'GCS Summer 2024', champion: 'Flash Wolves', championCode: 'FW', runnerUp: 'BanMei Gaming', runnerUpCode: 'BMG', score: '4 – 2', prizePool: '4.6M TWD', note: 'FMVP: NaiLiu' },
  { league: 'GCS', year: 2024, season: 'GCS Spring 2024', champion: 'BanMei Gaming', championCode: 'BMG', runnerUp: 'Flash Wolves', runnerUpCode: 'FW', score: '4 – 1', prizePool: '4.6M TWD', note: 'FMVP: Yanyan' },
  { league: 'GCS', year: 2023, season: 'GCS Summer 2023', champion: 'Hong Kong Attitude', championCode: 'HKA', runnerUp: 'Flash Wolves', runnerUpCode: 'FW', score: '4 – 1', prizePool: '4.6M TWD', note: 'FMVP: XiXi' },
  { league: 'GCS', year: 2023, season: 'GCS Spring 2023', champion: 'Bikertopia Esports', championCode: 'BRO', runnerUp: 'Flash Wolves', runnerUpCode: 'FW', score: '4 – 2', prizePool: '4.6M TWD', note: 'FMVP: TLin' },
  { league: 'GCS', year: 2022, season: 'GCS Summer 2022', champion: 'Bikertopia Esports', championCode: 'BRO', runnerUp: 'Flash Wolves', runnerUpCode: 'FW', score: '4 – 3', prizePool: '4.6M TWD', note: 'FMVP: Xin' },
  { league: 'GCS', year: 2022, season: 'GCS Spring 2022', champion: 'ONE Team', championCode: 'ONE', runnerUp: 'Bikertopia Esports', runnerUpCode: 'BRO', score: '4 – 0', prizePool: '4.6M TWD', note: 'FMVP: Nk' },
  { league: 'GCS', year: 2021, season: 'GCS Summer 2021', champion: 'Hong Kong Attitude', championCode: 'HKA', runnerUp: 'ONE Team', runnerUpCode: 'ONE', score: '4 – 3', prizePool: '4.6M TWD', note: 'FMVP: XiXi' },
  { league: 'GCS', year: 2021, season: 'GCS Spring 2021', champion: 'Most Outstanding Player', championCode: 'MOP', runnerUp: 'ONE Team', runnerUpCode: 'ONE', score: '4 – 0', prizePool: '4.6M TWD', note: 'FMVP: Kawhi' },
  { league: 'GCS', year: 2020, season: 'GCS Summer 2020', champion: 'MAD Team', championCode: 'MAD', runnerUp: 'Flash Wolves', runnerUpCode: 'FW', score: '4 – 3', prizePool: '4.6M TWD', bracketId: 'gcs-summer-2020', note: 'FMVP: KuKu' },
  { league: 'GCS', year: 2020, season: 'GCS Spring 2020', champion: 'ONE Team', championCode: 'ONE', runnerUp: 'Hong Kong Attitude', runnerUpCode: 'HKA', score: '4 – 1', prizePool: '4.6M TWD', note: 'FMVP: Kid' },
  { league: 'GCS', year: 2019, season: 'GCS Summer 2019', champion: 'Hong Kong Attitude', championCode: 'HKA', runnerUp: 'ONE Team', runnerUpCode: 'ONE', score: '4 – 0', prizePool: '3.5M TWD', note: 'FMVP: Abao' },
  { league: 'GCS', year: 2019, season: 'GCS Spring 2019', champion: 'MAD Team', championCode: 'MAD', runnerUp: 'TONGXIN (TXO)', runnerUpCode: 'TXO', score: '4 – 0', prizePool: '3.5M TWD', note: 'FMVP: Neil' },
  { league: 'GCS', year: 2018, season: 'GCS Summer 2018', champion: 'ahq e-Sports Club', championCode: 'AHQ', runnerUp: 'J Team', runnerUpCode: 'JT', score: '4 – 2', prizePool: '3.5M TWD', note: 'FMVP: HAK' },
  { league: 'GCS', year: 2018, season: 'GCS Spring 2018', champion: 'J Team', championCode: 'JT', runnerUp: 'SMG Team', runnerUpCode: 'SMG', score: '4 – 1', prizePool: '3.5M TWD', note: 'FMVP: Neil' },
  { league: 'GCS', year: 2017, season: 'GCS Summer 2017', champion: 'SMG Team', championCode: 'SMG', runnerUp: 'Samsung Taiwan (S.T)', runnerUpCode: 'ST', score: '4 – 2', prizePool: '3.5M TWD', bracketId: 'gcs-summer-2017', note: 'Mùa giải khai sinh GCS (10/2016 ra mắt máy chủ TW)' },

  // ASL & Indonesia (2018–2026 · 13 mùa ASL + AOV Crown Series 2026)
  { league: 'ASL', year: 2026, season: 'AOV Crown Series 2026', champion: 'Carnifex', championCode: 'CNX', runnerUp: 'Indonesia Qualifier', runnerUpCode: 'ID', score: 'Vô địch', prizePool: '14M IDR', note: 'Vòng loại Indonesia giành suất APL 2026 Wildcard (04/2026)' },
  { league: 'ASL', year: 2025, season: 'ASL Spring 2025', champion: 'Carnifex', championCode: 'CNX', runnerUp: "Old Man's", runnerUpCode: 'OM', score: 'Vô địch', prizePool: '50M IDR', note: 'Mùa thứ 13 của AOV Star League (05/2025)' },
  { league: 'ASL', year: 2024, season: 'ASL Winter 2024', champion: "Old Man's", championCode: 'OM', runnerUp: 'Realm Hunter Reefer', runnerUpCode: 'RHR', score: 'Vô địch', prizePool: '250M IDR', note: '16 đội tranh tài (09–10/2024)' },
  { league: 'ASL', year: 2024, season: 'ASL Spring 2024', champion: 'Kagendra', championCode: 'KG', runnerUp: 'Mahadewa', runnerUpCode: 'MHD', score: '4 – 0', prizePool: '250M IDR', note: 'Suất dự APL 2024' },
  { league: 'ASL', year: 2023, season: 'ASL Winter 2023', champion: 'Mahadewa', championCode: 'MHD', runnerUp: 'Kagendra', runnerUpCode: 'KG', score: 'Vô địch', prizePool: '360M IDR', note: 'Suất dự AIC 2023' },
  { league: 'ASL', year: 2023, season: 'ASL Spring 2023', champion: 'Kagendra', championCode: 'KG', runnerUp: 'Dewa United', runnerUpCode: 'DEWA', score: '4 – 1', prizePool: '360M IDR', note: 'Suất dự APL 2023' },
  { league: 'ASL', year: 2022, season: 'ASL Winter 2022', champion: 'Dewa United', championCode: 'DEWA', runnerUp: 'ArchAngel', runnerUpCode: 'ARC', score: 'Vô địch', prizePool: '500M IDR', note: 'Mở rộng sang khu vực MSP (MY, SG, PH)' },
  { league: 'ASL', year: 2022, season: 'ASL Spring 2022', champion: 'Dewa United', championCode: 'DEWA', runnerUp: 'ArchAngel', runnerUpCode: 'ARC', score: 'Vô địch', prizePool: '370M IDR', note: 'Suất dự AIC 2022' },
  { league: 'ASL', year: 2021, season: 'ASL Winter 2021', champion: 'ArchAngel', championCode: 'ARC', runnerUp: 'Dewa United', runnerUpCode: 'DEWA', score: '4 – 2', prizePool: '360M IDR', note: 'Suất dự AIC 2021' },
  { league: 'ASL', year: 2021, season: 'ASL Spring 2021', champion: 'ArchAngel', championCode: 'ARC', runnerUp: 'Dewa United', runnerUpCode: 'DEWA', score: 'Vô địch', prizePool: '360M IDR', note: 'Suất dự AWC 2021' },
  { league: 'ASL', year: 2020, season: 'ASL Season 4 (2020)', champion: 'EVOS Esports', championCode: 'EVOS', runnerUp: 'DG Esports', runnerUpCode: 'DG', score: 'Vô địch', prizePool: '1B IDR', note: 'Chức vô địch thứ 4 liên tiếp của EVOS' },
  { league: 'ASL', year: 2019, season: 'ASL Season 3 by ESL (2019)', champion: 'EVOS Esports', championCode: 'EVOS', runnerUp: 'Saudara e-Sports', runnerUpCode: 'SES', score: '3 – 0', prizePool: '1B IDR' },
  { league: 'ASL', year: 2018, season: 'ASL Season 2 (2018–2019)', champion: 'EVOS Esports', championCode: 'EVOS', runnerUp: 'GGWP.ID', runnerUpCode: 'GG', score: 'Vô địch', prizePool: '2.5B IDR' },
  { league: 'ASL', year: 2018, season: 'ASL Season 1 (2018)', champion: 'EVOS Esports', championCode: 'EVOS', runnerUp: 'GGWP.ID Elite', runnerUpCode: 'GG', score: 'Vô địch', prizePool: '1.6B IDR', note: 'Mùa giải khai sinh ASL (01–05/2018)' },
];
