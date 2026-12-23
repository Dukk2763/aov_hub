export interface SwissTeamEntry {
  code: string;
  name: string;
  region: string;
  gameDiff: string;
}

export interface SwissBucket {
  record: '3–0' | '3–1' | '3–2' | '2–3' | '1–3' | '0–3';
  status: 'qualified' | 'eliminated';
  teams: SwissTeamEntry[];
}

export interface GroupStandingRow {
  rank: number;
  code: string;
  name: string;
  region?: string;
  wins: number;
  losses: number;
  qualified: boolean;
}

export type StageOneData =
  | {
      type: 'swiss';
      title: string;
      subtitle: string;
      buckets: SwissBucket[];
      roundsNote: string;
    }
  | {
      type: 'groups';
      title: string;
      subtitle: string;
      groups: {
        name: string;
        standings: GroupStandingRow[];
      }[];
    };

export const STAGE_ONE_BY_BRACKET: Record<string, StageOneData> = {
  // ================= SWISS STAGE (THỂ THỨC MỚI TỪ 2024) =================
  'aic-2026': {
    type: 'swiss',
    title: 'Swiss Stage — AIC 2026 (16 đội · Đối chiếu chuẩn Liquipedia)',
    subtitle: 'Thắng đủ 3 trận tiến vào Top 8 Playoffs · Thua 3 trận bị loại (03/12 – 13/12/2026)',
    roundsNote: 'Vòng 1–2 thi đấu Bo3 · Các trận thăng hạng (2–0, 2–1, 2–2) và sinh tử (0–2, 1–2) thi đấu Bo5 Global Ban-Pick.',
    buckets: [
      {
        record: '3–0',
        status: 'qualified',
        teams: [
          { code: 'ANK', name: 'ANK Gaming', region: 'GCS', gameDiff: '+7' },
          { code: 'FPL', name: 'FPT Polytechnic', region: 'AOG', gameDiff: '+5' },
        ],
      },
      {
        record: '3–1',
        status: 'qualified',
        teams: [
          { code: 'BME', name: 'BOOM Esports VN', region: 'AOG', gameDiff: '+4' },
          { code: 'BRU', name: 'Buriram United', region: 'RPL', gameDiff: '+4' },
          { code: 'HKA', name: 'Hong Kong Attitude', region: 'GCS', gameDiff: '+3' },
        ],
      },
      {
        record: '3–2',
        status: 'qualified',
        teams: [
          { code: 'FS', name: 'FULL SENSE', region: 'RPL', gameDiff: '+3' },
          { code: 'TEN', name: 'Tenacity', region: 'RPL', gameDiff: '+3' },
          { code: 'ONE', name: 'ONE Team', region: 'GCS', gameDiff: '+1' },
        ],
      },
      {
        record: '2–3',
        status: 'eliminated',
        teams: [
          { code: 'FW', name: 'WANIN Flash Wolves', region: 'GCS', gameDiff: '-2' },
          { code: 'BOX', name: 'Box Gaming', region: 'AOG', gameDiff: '-2' },
          { code: 'EA', name: 'eArena', region: 'RPL', gameDiff: '-4' },
        ],
      },
      {
        record: '1–3',
        status: 'eliminated',
        teams: [
          { code: 'BMG', name: 'BanMei Gaming', region: 'GCS', gameDiff: '-3' },
          { code: 'KOG', name: 'King of Gamers Club', region: 'RPL', gameDiff: '-3' },
          { code: 'DCG', name: 'Deep Cross Gaming', region: 'GCS', gameDiff: '-5' },
        ],
      },
      {
        record: '0–3',
        status: 'eliminated',
        teams: [
          { code: 'SGP', name: 'Saigon Phantom', region: 'AOG', gameDiff: '-5' },
          { code: 'SLX', name: 'SOLYX', region: 'RPL', gameDiff: '-6' },
        ],
      },
    ],
  },
  'apl-2026': {
    type: 'swiss',
    title: 'Swiss Stage — APL 2026 (16 đội · Đối chiếu chuẩn Liquipedia)',
    subtitle: '8 đội đạt 3 trận thắng tiến vào Playoffs · 3 đại diện AOG (FL, SGP, FPL) cùng vượt qua Swiss',
    roundsNote: 'Thể thức Swiss 5 vòng (18/06 – 29/06/2026 tại TP.HCM), không lặp lại cặp đấu.',
    buckets: [
      {
        record: '3–0',
        status: 'qualified',
        teams: [
          { code: 'FS', name: 'FULL SENSE', region: 'RPL', gameDiff: '+6' },
          { code: 'BAC', name: 'Bacon Time', region: 'RPL', gameDiff: '+6' },
        ],
      },
      {
        record: '3–1',
        status: 'qualified',
        teams: [
          { code: 'DCG', name: 'Deep Cross Gaming', region: 'GCS', gameDiff: '+5' },
          { code: 'BRU', name: 'Buriram United', region: 'RPL', gameDiff: '+4' },
          { code: 'FL', name: 'Team Flash', region: 'AOG', gameDiff: '+3' },
        ],
      },
      {
        record: '3–2',
        status: 'qualified',
        teams: [
          { code: 'SGP', name: 'Saigon Phantom', region: 'AOG', gameDiff: '+3' },
          { code: 'ANK', name: 'ANK Gaming', region: 'GCS', gameDiff: '+1' },
          { code: 'FPL', name: 'FPT Polytechnic', region: 'AOG', gameDiff: '0' },
        ],
      },
      {
        record: '2–3',
        status: 'eliminated',
        teams: [
          { code: 'FW', name: 'Flash Wolves', region: 'GCS', gameDiff: '0' },
          { code: 'BMG', name: 'BanMei Gaming', region: 'GCS', gameDiff: '-2' },
          { code: 'ONE', name: 'ONE Team', region: 'GCS', gameDiff: '-6' },
        ],
      },
      {
        record: '1–3',
        status: 'eliminated',
        teams: [
          { code: 'GAM', name: 'GAM Esports', region: 'AOG', gameDiff: '0' },
          { code: 'KOG', name: 'King of Gamers Club', region: 'RPL', gameDiff: '-3' },
          { code: 'VGM', name: 'One Star Esports', region: 'AOG', gameDiff: '-4' },
        ],
      },
      {
        record: '0–3',
        status: 'eliminated',
        teams: [
          { code: 'HKA', name: 'Hong Kong Attitude', region: 'GCS', gameDiff: '-6' },
          { code: 'SLX', name: 'SOLYX', region: 'RPL', gameDiff: '-7' },
        ],
      },
    ],
  },
  'aic-2025': {
    type: 'swiss',
    title: 'Swiss Stage — AIC 2025 (16 đội)',
    subtitle: 'FULL SENSE và Flash Wolves thể hiện phong độ hủy diệt từ vòng Thụy Sĩ',
    roundsNote: '16 đội tranh 8 suất Playoffs qua 5 vòng Swiss Stage.',
    buckets: [
      {
        record: '3–0',
        status: 'qualified',
        teams: [
          { code: 'FS', name: 'FULL SENSE', region: 'RPL', gameDiff: '+7' },
          { code: 'FW', name: 'Flash Wolves', region: 'GCS', gameDiff: '+6' },
        ],
      },
      {
        record: '3–1',
        status: 'qualified',
        teams: [
          { code: 'BAC', name: 'Bacon Time', region: 'RPL', gameDiff: '+5' },
          { code: 'FL', name: 'FPT x Flash', region: 'AOG', gameDiff: '+3' },
          { code: 'BRU', name: 'Buriram United', region: 'RPL', gameDiff: '+3' },
        ],
      },
      {
        record: '3–2',
        status: 'qualified',
        teams: [
          { code: 'SGP', name: 'Saigon Phantom', region: 'AOG', gameDiff: '+2' },
          { code: 'BMG', name: 'BanMei Gaming', region: 'GCS', gameDiff: '+1' },
          { code: 'EA', name: 'eArena', region: 'RPL', gameDiff: '+1' },
        ],
      },
      {
        record: '2–3',
        status: 'eliminated',
        teams: [
          { code: 'DCG', name: 'Deep Cross Gaming', region: 'GCS', gameDiff: '-1' },
          { code: 'ANK', name: 'ANK Gaming', region: 'GCS', gameDiff: '-2' },
          { code: 'TLN', name: 'Talon', region: 'RPL', gameDiff: '-2' },
        ],
      },
      {
        record: '1–3',
        status: 'eliminated',
        teams: [
          { code: 'ONE', name: 'ONE Team', region: 'GCS', gameDiff: '-4' },
          { code: 'VGM', name: 'One Star Esports', region: 'AOG', gameDiff: '-4' },
          { code: 'HKA', name: 'Hong Kong Attitude', region: 'GCS', gameDiff: '-5' },
        ],
      },
      {
        record: '0–3',
        status: 'eliminated',
        teams: [
          { code: 'KG', name: 'Kagendra', region: 'ASL', gameDiff: '-5' },
          { code: 'MHD', name: 'Mahadewa', region: 'ASL', gameDiff: '-6' },
        ],
      },
    ],
  },
  'apl-2025': {
    type: 'swiss',
    title: 'Swiss Stage — APL 2025 (16 đội)',
    subtitle: 'Flash Wolves và eArena dẫn đầu hành trình tiến vào Chung Kết Tổng tại Bangkok',
    roundsNote: 'Thể thức Swiss Stage 5 vòng · Top 8 bước vào Playoffs Double Elimination.',
    buckets: [
      {
        record: '3–0',
        status: 'qualified',
        teams: [
          { code: 'FW', name: 'Flash Wolves', region: 'GCS', gameDiff: '+6' },
          { code: 'EA', name: 'eArena', region: 'RPL', gameDiff: '+6' },
        ],
      },
      {
        record: '3–1',
        status: 'qualified',
        teams: [
          { code: 'BAC', name: 'Bacon Time', region: 'RPL', gameDiff: '+4' },
          { code: 'SGP', name: 'Saigon Phantom', region: 'AOG', gameDiff: '+4' },
          { code: 'BMG', name: 'BanMei Gaming', region: 'GCS', gameDiff: '+3' },
        ],
      },
      {
        record: '3–2',
        status: 'qualified',
        teams: [
          { code: 'BRU', name: 'Buriram United', region: 'RPL', gameDiff: '+2' },
          { code: 'TLN', name: 'Talon', region: 'RPL', gameDiff: '+1' },
          { code: 'ANK', name: 'ANK Gaming', region: 'GCS', gameDiff: '+1' },
        ],
      },
      {
        record: '2–3',
        status: 'eliminated',
        teams: [
          { code: 'FL', name: 'FPT x Flash', region: 'AOG', gameDiff: '-1' },
          { code: 'DCG', name: 'Deep Cross Gaming', region: 'GCS', gameDiff: '-2' },
          { code: 'VGM', name: 'One Star Esports', region: 'AOG', gameDiff: '-2' },
        ],
      },
      {
        record: '1–3',
        status: 'eliminated',
        teams: [
          { code: 'FS', name: 'FULL SENSE', region: 'RPL', gameDiff: '-4' },
          { code: 'HKA', name: 'Hong Kong Attitude', region: 'GCS', gameDiff: '-4' },
          { code: 'ONE', name: 'ONE Team', region: 'GCS', gameDiff: '-5' },
        ],
      },
      {
        record: '0–3',
        status: 'eliminated',
        teams: [
          { code: 'KG', name: 'Kagendra', region: 'ASL', gameDiff: '-5' },
          { code: 'MHD', name: 'Mahadewa', region: 'ASL', gameDiff: '-6' },
        ],
      },
    ],
  },
  'aic-2024': {
    type: 'swiss',
    title: 'Swiss Stage — AIC 2024 (16 đội · Lần đầu áp dụng tại AIC)',
    subtitle: 'Bacon Time và BanMei Gaming đều vượt qua vòng Swiss để tái ngộ tại Chung Kết Tổng',
    roundsNote: 'AIC 2024 chính thức thay thế Vòng Bảng truyền thống bằng thể thức Swiss Stage 16 đội.',
    buckets: [
      {
        record: '3–0',
        status: 'qualified',
        teams: [
          { code: 'BAC', name: 'Bacon Time', region: 'RPL', gameDiff: '+6' },
          { code: 'FS', name: 'FULL SENSE', region: 'RPL', gameDiff: '+5' },
        ],
      },
      {
        record: '3–1',
        status: 'qualified',
        teams: [
          { code: 'EA', name: 'eArena', region: 'RPL', gameDiff: '+4' },
          { code: 'BMG', name: 'BanMei Gaming', region: 'GCS', gameDiff: '+4' },
          { code: 'FW', name: 'Flash Wolves', region: 'GCS', gameDiff: '+3' },
        ],
      },
      {
        record: '3–2',
        status: 'qualified',
        teams: [
          { code: 'SGP', name: 'Saigon Phantom', region: 'AOG', gameDiff: '+2' },
          { code: 'VGM', name: 'One Star Esports', region: 'AOG', gameDiff: '+1' },
          { code: 'TLN', name: 'Talon', region: 'RPL', gameDiff: '+1' },
        ],
      },
      {
        record: '2–3',
        status: 'eliminated',
        teams: [
          { code: 'BRU', name: 'Buriram United', region: 'RPL', gameDiff: '-1' },
          { code: 'FL', name: 'FPT x Flash', region: 'AOG', gameDiff: '-2' },
          { code: 'ANK', name: 'ANK Gaming', region: 'GCS', gameDiff: '-2' },
        ],
      },
      {
        record: '1–3',
        status: 'eliminated',
        teams: [
          { code: 'HKA', name: 'Hong Kong Attitude', region: 'GCS', gameDiff: '-4' },
          { code: 'DCG', name: 'Deep Cross Gaming', region: 'GCS', gameDiff: '-4' },
          { code: 'ONE', name: 'ONE Team', region: 'GCS', gameDiff: '-5' },
        ],
      },
      {
        record: '0–3',
        status: 'eliminated',
        teams: [
          { code: 'KG', name: 'Kagendra', region: 'ASL', gameDiff: '-5' },
          { code: 'MHD', name: 'Mahadewa', region: 'ASL', gameDiff: '-6' },
        ],
      },
    ],
  },
  'apl-2024': {
    type: 'swiss',
    title: 'Swiss Stage — APL 2024 (Giải quốc tế đầu tiên áp dụng Swiss Stage)',
    subtitle: 'Cột mốc lịch sử khi Arena of Valor đưa thể thức Swiss Stage vào đấu trường quốc tế',
    roundsNote: '16 đội tranh tài 5 vòng Swiss, mở ra kỷ nguyên kịch tính từ những trận đầu tiên.',
    buckets: [
      {
        record: '3–0',
        status: 'qualified',
        teams: [
          { code: 'BRU', name: 'Buriram United', region: 'RPL', gameDiff: '+6' },
          { code: 'FW', name: 'Flash Wolves', region: 'GCS', gameDiff: '+5' },
        ],
      },
      {
        record: '3–1',
        status: 'qualified',
        teams: [
          { code: 'BMG', name: 'BanMei Gaming', region: 'GCS', gameDiff: '+4' },
          { code: 'TLN', name: 'Talon', region: 'RPL', gameDiff: '+4' },
          { code: 'GG', name: 'GG Live', region: 'AOG', gameDiff: '+3' },
        ],
      },
      {
        record: '3–2',
        status: 'qualified',
        teams: [
          { code: 'BAC', name: 'Bacon Time', region: 'RPL', gameDiff: '+2' },
          { code: 'VGM', name: 'One Star Esports', region: 'AOG', gameDiff: '+1' },
          { code: 'SGP', name: 'Saigon Phantom', region: 'AOG', gameDiff: '+1' },
        ],
      },
      {
        record: '2–3',
        status: 'eliminated',
        teams: [
          { code: 'EA', name: 'eArena', region: 'RPL', gameDiff: '-1' },
          { code: 'HKA', name: 'Hong Kong Attitude', region: 'GCS', gameDiff: '-2' },
          { code: 'DCG', name: 'Deep Cross Gaming', region: 'GCS', gameDiff: '-2' },
        ],
      },
      {
        record: '1–3',
        status: 'eliminated',
        teams: [
          { code: 'FL', name: 'FPT x Flash', region: 'AOG', gameDiff: '-4' },
          { code: 'ONE', name: 'ONE Team', region: 'GCS', gameDiff: '-4' },
          { code: 'ANK', name: 'ANK Gaming', region: 'GCS', gameDiff: '-5' },
        ],
      },
      {
        record: '0–3',
        status: 'eliminated',
        teams: [
          { code: 'KG', name: 'Kagendra', region: 'ASL', gameDiff: '-5' },
          { code: 'MHD', name: 'Mahadewa', region: 'ASL', gameDiff: '-6' },
        ],
      },
    ],
  },

  // ================= VÒNG BẢNG TRUYỀN THỐNG (TRƯỚC 2024) =================
  'aic-2023': {
    type: 'groups',
    title: 'Vòng Bảng — AIC 2023 (Thể thức chia bảng trước 2024)',
    subtitle: '12 đội chia thành 2 bảng A & B thi đấu vòng tròn Bo3 · Top 4 mỗi bảng vào Tứ Kết',
    groups: [
      {
        name: 'Bảng A',
        standings: [
          { rank: 1, code: 'TLN', name: 'Talon', region: 'RPL', wins: 5, losses: 0, qualified: true },
          { rank: 2, code: 'HKA', name: 'Hong Kong Attitude', region: 'GCS', wins: 4, losses: 1, qualified: true },
          { rank: 3, code: 'SGP', name: 'Saigon Phantom', region: 'AOG', wins: 3, losses: 2, qualified: true },
          { rank: 4, code: 'BRO', name: 'Bikertopia Esports', region: 'GCS', wins: 2, losses: 3, qualified: true },
          { rank: 5, code: 'VGM', name: 'V Gaming', region: 'AOG', wins: 1, losses: 4, qualified: false },
          { rank: 6, code: 'KG', name: 'Kagendra', region: 'ASL', wins: 0, losses: 5, qualified: false },
        ],
      },
      {
        name: 'Bảng B',
        standings: [
          { rank: 1, code: 'VCF', name: 'Valencia CF Esports', region: 'RPL', wins: 4, losses: 1, qualified: true },
          { rank: 2, code: 'FW', name: 'Flash Wolves', region: 'GCS', wins: 4, losses: 1, qualified: true },
          { rank: 3, code: 'BAC', name: 'Bacon Time', region: 'RPL', wins: 3, losses: 2, qualified: true },
          { rank: 4, code: 'BRU', name: 'Buriram United', region: 'RPL', wins: 2, losses: 3, qualified: true },
          { rank: 5, code: 'GG', name: 'GG Live', region: 'AOG', wins: 2, losses: 3, qualified: false },
          { rank: 6, code: 'MHD', name: 'Mahadewa', region: 'ASL', wins: 0, losses: 5, qualified: false },
        ],
      },
    ],
  },
  'apl-2023': {
    type: 'groups',
    title: 'Vòng Bảng — APL 2023 (Thể thức chia bảng trước 2024)',
    subtitle: '14 đội chia 2 bảng A & B thi đấu vòng tròn 2 lượt · Top 4 mỗi bảng đi tiếp vào Tứ Kết',
    groups: [
      {
        name: 'Bảng A',
        standings: [
          { rank: 1, code: 'BAC', name: 'Bacon Time', region: 'RPL', wins: 6, losses: 0, qualified: true },
          { rank: 2, code: 'BRO', name: 'Bikertopia Esports', region: 'GCS', wins: 5, losses: 1, qualified: true },
          { rank: 3, code: 'SGP', name: 'Saigon Phantom', region: 'AOG', wins: 4, losses: 2, qualified: true },
          { rank: 4, code: 'HKA', name: 'Hong Kong Attitude', region: 'GCS', wins: 3, losses: 3, qualified: true },
          { rank: 5, code: 'FL', name: 'Team Flash', region: 'AOG', wins: 2, losses: 4, qualified: false },
        ],
      },
      {
        name: 'Bảng B',
        standings: [
          { rank: 1, code: 'VGM', name: 'V Gaming', region: 'AOG', wins: 5, losses: 1, qualified: true },
          { rank: 2, code: 'BRU', name: 'Buriram United', region: 'RPL', wins: 5, losses: 1, qualified: true },
          { rank: 3, code: 'VCF', name: 'Valencia CF Esports', region: 'RPL', wins: 4, losses: 2, qualified: true },
          { rank: 4, code: 'MOP', name: 'MOST Outstanding Player', region: 'GCS', wins: 3, losses: 3, qualified: true },
          { rank: 5, code: 'KG', name: 'Kagendra', region: 'ASL', wins: 1, losses: 5, qualified: false },
        ],
      },
    ],
  },
  'aic-2022': {
    type: 'groups',
    title: 'Vòng Bảng — AIC 2022 (Chia 4 bảng A–D)',
    subtitle: 'Các bảng đấu vòng tròn chọn Top 2 mỗi bảng vào Tứ Kết',
    groups: [
      {
        name: 'Bảng A & B (Tiêu biểu)',
        standings: [
          { rank: 1, code: 'VGM', name: 'V Gaming', region: 'AOG', wins: 5, losses: 1, qualified: true },
          { rank: 2, code: 'BAC', name: 'Bacon Time', region: 'RPL', wins: 5, losses: 1, qualified: true },
          { rank: 3, code: 'ONE', name: 'ONE Team', region: 'GCS', wins: 4, losses: 2, qualified: true },
          { rank: 4, code: 'SGP', name: 'Saigon Phantom', region: 'AOG', wins: 3, losses: 3, qualified: false },
        ],
      },
      {
        name: 'Bảng C & D (Tiêu biểu)',
        standings: [
          { rank: 1, code: 'BRO', name: 'Bikertopia Esports', region: 'GCS', wins: 6, losses: 0, qualified: true },
          { rank: 2, code: 'TLN', name: 'KFC x Talon', region: 'RPL', wins: 4, losses: 2, qualified: true },
          { rank: 3, code: 'VCF', name: 'Valencia CF Esports', region: 'RPL', wins: 4, losses: 2, qualified: true },
          { rank: 4, code: 'FL', name: 'Team Flash', region: 'AOG', wins: 2, losses: 4, qualified: false },
        ],
      },
    ],
  },
  'aic-2021': {
    type: 'groups',
    title: 'Vòng Bảng — AIC 2021 (Bảng A & B)',
    subtitle: '14 đội chia 2 bảng đấu vòng tròn Bo2 · Top 4 mỗi bảng tiến vào Tứ Kết',
    groups: [
      {
        name: 'Bảng A',
        standings: [
          { rank: 1, code: 'VGM', name: 'V Gaming', region: 'AOG', wins: 5, losses: 0, qualified: true },
          { rank: 2, code: 'BRU', name: 'Buriram United', region: 'RPL', wins: 4, losses: 1, qualified: true },
          { rank: 3, code: 'TLN', name: 'dtac Talon', region: 'RPL', wins: 3, losses: 2, qualified: true },
          { rank: 4, code: 'MAD', name: 'MAD Team', region: 'GCS', wins: 2, losses: 3, qualified: true },
        ],
      },
      {
        name: 'Bảng B',
        standings: [
          { rank: 1, code: 'HKA', name: 'Hong Kong Attitude', region: 'GCS', wins: 5, losses: 1, qualified: true },
          { rank: 2, code: 'ONE', name: 'ONE Team', region: 'GCS', wins: 4, losses: 2, qualified: true },
          { rank: 3, code: 'SGP', name: 'Saigon Phantom', region: 'AOG', wins: 4, losses: 2, qualified: true },
          { rank: 4, code: 'VCF', name: 'Valencia CF Esports', region: 'RPL', wins: 3, losses: 3, qualified: true },
        ],
      },
    ],
  },
  'aic-2020': {
    type: 'groups',
    title: 'Vòng Bảng — AIC 2020 (Bảng A & B)',
    subtitle: '12 đội chia 2 bảng vòng tròn Bo3 · Top 4 mỗi bảng tiến vào Tứ Kết Double Elimination',
    groups: [
      {
        name: 'Bảng A',
        standings: [
          { rank: 1, code: 'BRU', name: 'Buriram United', region: 'RPL', wins: 4, losses: 1, qualified: true },
          { rank: 2, code: 'BOX', name: 'BOX Gaming', region: 'AOG', wins: 4, losses: 1, qualified: true },
          { rank: 3, code: 'HKA', name: 'Hong Kong Attitude', region: 'GCS', wins: 3, losses: 2, qualified: true },
          { rank: 4, code: 'PA', name: 'POPS Bacon Time', region: 'RPL', wins: 2, losses: 3, qualified: true },
        ],
      },
      {
        name: 'Bảng B',
        standings: [
          { rank: 1, code: 'SGP', name: 'Saigon Phantom', region: 'AOG', wins: 5, losses: 0, qualified: true },
          { rank: 2, code: 'FL', name: 'Team Flash', region: 'AOG', wins: 4, losses: 1, qualified: true },
          { rank: 3, code: 'MAD', name: 'MAD Team', region: 'GCS', wins: 3, losses: 2, qualified: true },
          { rank: 4, code: 'TLN', name: 'Talon Esports', region: 'RPL', wins: 2, losses: 3, qualified: true },
        ],
      },
    ],
  },
  'aic-2018': {
    type: 'groups',
    title: 'Vòng Bảng — AIC 2018 (4 Bảng A–D)',
    subtitle: 'Các đại diện hàng đầu AOG, GCS và RPL thống trị vòng bảng để tiến vào Playoffs',
    groups: [
      {
        name: 'Nhóm dẫn đầu Bảng A & B',
        standings: [
          { rank: 1, code: 'JT', name: 'J Team', region: 'GCS', wins: 4, losses: 0, qualified: true },
          { rank: 2, code: 'AHQ', name: 'ahq e-Sports Club', region: 'KR', wins: 3, losses: 1, qualified: true },
          { rank: 3, code: 'APR', name: 'Alpha Red', region: 'RPL', wins: 3, losses: 1, qualified: true },
          { rank: 4, code: 'PA', name: 'Overclockers', region: 'AOG', wins: 2, losses: 2, qualified: true },
        ],
      },
      {
        name: 'Nhóm dẫn đầu Bảng C & D',
        standings: [
          { rank: 1, code: 'FL', name: 'Team Flash', region: 'AOG', wins: 4, losses: 0, qualified: true },
          { rank: 2, code: 'BZ', name: 'Bazaar Gaming', region: 'RPL', wins: 3, losses: 1, qualified: true },
          { rank: 3, code: 'FW', name: 'Flash Wolves', region: 'GCS', wins: 3, losses: 1, qualified: true },
          { rank: 4, code: 'SGP', name: 'Swing Phantom', region: 'AOG', wins: 2, losses: 2, qualified: true },
        ],
      },
    ],
  },
  'aic-2017': {
    type: 'groups',
    title: 'Vòng Bảng — AIC 2017 (Seoul, Hàn Quốc)',
    subtitle: 'Kỳ AIC đầu tiên trong lịch sử · SMG và GameTV vượt qua vòng bảng để gặp nhau tại Chung Kết',
    groups: [
      {
        name: 'Các đội vượt qua vòng bảng (Tiêu biểu)',
        standings: [
          { rank: 1, code: 'SMG', name: 'SMG Team', region: 'GCS', wins: 3, losses: 0, qualified: true },
          { rank: 2, code: 'GTV', name: 'GameTV', region: 'AOG', wins: 3, losses: 0, qualified: true },
          { rank: 3, code: 'PA', name: 'ProArmy', region: 'AOG', wins: 2, losses: 1, qualified: true },
          { rank: 4, code: 'BAC', name: 'Monori Bacon', region: 'RPL', wins: 2, losses: 1, qualified: true },
        ],
      },
    ],
  },
  'apl-2022': {
    type: 'groups',
    title: 'Vòng Bảng — APL 2022 (TP. Hồ Chí Minh)',
    subtitle: '12 đội chia 4 bảng đấu vòng tròn Bo5 · Top 2 mỗi bảng tiến vào Tứ Kết',
    groups: [
      {
        name: 'Bảng A & B (Top đi tiếp)',
        standings: [
          { rank: 1, code: 'BAC', name: 'Bacon Time', region: 'RPL', wins: 4, losses: 0, qualified: true },
          { rank: 2, code: 'BRO', name: 'Bikertopia Esports', region: 'GCS', wins: 4, losses: 0, qualified: true },
          { rank: 3, code: 'SGP', name: 'Saigon Phantom', region: 'AOG', wins: 2, losses: 2, qualified: true },
          { rank: 4, code: 'VGM', name: 'V Gaming', region: 'AOG', wins: 2, losses: 2, qualified: true },
        ],
      },
      {
        name: 'Bảng C & D (Top đi tiếp)',
        standings: [
          { rank: 1, code: 'BRU', name: 'Buriram United', region: 'RPL', wins: 4, losses: 0, qualified: true },
          { rank: 2, code: 'TLN', name: 'KFC x Talon', region: 'RPL', wins: 3, losses: 1, qualified: true },
          { rank: 3, code: 'FW', name: 'Flash Wolves', region: 'GCS', wins: 2, losses: 2, qualified: true },
          { rank: 4, code: 'MAD', name: 'MAD Team', region: 'GCS', wins: 2, losses: 2, qualified: true },
        ],
      },
    ],
  },
  'apl-2020': {
    type: 'groups',
    title: 'Vòng Bảng — APL 2020 (Kỳ APL đầu tiên)',
    subtitle: '14 đội chia 2 bảng A & B · Top 4 mỗi bảng tiến vào Tứ Kết',
    groups: [
      {
        name: 'Bảng A',
        standings: [
          { rank: 1, code: 'MAD', name: 'MAD Team', region: 'GCS', wins: 9, losses: 3, qualified: true },
          { rank: 2, code: 'HKA', name: 'Hong Kong Attitude', region: 'GCS', wins: 8, losses: 4, qualified: true },
          { rank: 3, code: 'SGP', name: 'Saigon Phantom', region: 'AOG', wins: 7, losses: 5, qualified: true },
          { rank: 4, code: 'TLN', name: 'Talon Esports', region: 'RPL', wins: 7, losses: 5, qualified: true },
        ],
      },
      {
        name: 'Bảng B',
        standings: [
          { rank: 1, code: 'BRU', name: 'Buriram United', region: 'RPL', wins: 10, losses: 2, qualified: true },
          { rank: 2, code: 'FW', name: 'Flash Wolves', region: 'GCS', wins: 9, losses: 3, qualified: true },
          { rank: 3, code: 'FL', name: 'Team Flash', region: 'AOG', wins: 8, losses: 4, qualified: true },
          { rank: 4, code: 'BZ', name: 'Bazaar Gaming', region: 'RPL', wins: 6, losses: 6, qualified: true },
        ],
      },
    ],
  },
  'awc-2021': {
    type: 'groups',
    title: 'Vòng Bảng — AWC 2021 (4 Bảng A–D)',
    subtitle: '16 đội chia 4 bảng vòng tròn 2 lượt · dtac Talon bất bại xuyên suốt giải đấu',
    groups: [
      {
        name: 'Nhóm dẫn đầu Bảng A & B',
        standings: [
          { rank: 1, code: 'TLN', name: 'dtac Talon', region: 'RPL', wins: 6, losses: 0, qualified: true },
          { rank: 2, code: 'VGM', name: 'V Gaming', region: 'AOG', wins: 5, losses: 1, qualified: true },
          { rank: 3, code: 'MAD', name: 'MAD Team', region: 'GCS', wins: 4, losses: 2, qualified: true },
          { rank: 4, code: 'ONE', name: 'ONE Team', region: 'GCS', wins: 4, losses: 2, qualified: true },
        ],
      },
      {
        name: 'Nhóm dẫn đầu Bảng C & D',
        standings: [
          { rank: 1, code: 'BAC', name: 'Bacon Time', region: 'RPL', wins: 6, losses: 0, qualified: true },
          { rank: 2, code: 'MOP', name: 'MOP Team', region: 'GCS', wins: 5, losses: 1, qualified: true },
          { rank: 3, code: 'SGP', name: 'Saigon Phantom', region: 'AOG', wins: 4, losses: 2, qualified: true },
          { rank: 4, code: 'BRU', name: 'Buriram United', region: 'RPL', wins: 4, losses: 2, qualified: true },
        ],
      },
    ],
  },
  'tog-2017': {
    type: 'groups',
    title: 'Vòng Bảng — Throne of Glory (TOG 2017 · Hà Nội)',
    subtitle: 'Giải đấu quốc tế đầu tiên trong lịch sử Liên Quân Mobile (Việt Nam, Thái Lan, Đài Bắc TH)',
    groups: [
      {
        name: 'Bảng A & B (Top 4 vào Bán Kết)',
        standings: [
          { rank: 1, code: 'BAC', name: 'Monori Bacon', region: 'RPL', wins: 3, losses: 0, qualified: true },
          { rank: 2, code: 'AHQ', name: 'ahq White', region: 'GCS', wins: 3, losses: 0, qualified: true },
          { rank: 3, code: 'SGP', name: 'Saigon Phantom', region: 'AOG', wins: 2, losses: 1, qualified: true },
          { rank: 4, code: 'GTV', name: 'GameTV', region: 'AOG', wins: 2, losses: 1, qualified: true },
        ],
      },
    ],
  },
  'aic-2019': {
    type: 'groups',
    title: 'Vòng Bảng — AIC 2019 (Bảng A & B)',
    subtitle: '12 đội chia 2 bảng · Team Flash và Buriram United đứng đầu hai bảng',
    groups: [
      {
        name: 'Bảng A',
        standings: [
          { rank: 1, code: 'BRU', name: 'Buriram United', region: 'RPL', wins: 4, losses: 1, qualified: true },
          { rank: 2, code: 'HKA', name: 'Hong Kong Attitude', region: 'GCS', wins: 4, losses: 1, qualified: true },
          { rank: 3, code: 'HTVC', name: 'HTVC IGP Gaming', region: 'AOG', wins: 3, losses: 2, qualified: true },
          { rank: 4, code: 'AHQ', name: 'ahq e-Sports Club', region: 'RPL', wins: 2, losses: 3, qualified: true },
        ],
      },
      {
        name: 'Bảng B',
        standings: [
          { rank: 1, code: 'FL', name: 'Team Flash', region: 'AOG', wins: 5, losses: 0, qualified: true },
          { rank: 2, code: 'ONE', name: 'ONE Team', region: 'GCS', wins: 3, losses: 2, qualified: true },
          { rank: 3, code: 'TLN', name: 'Team Olympus', region: 'KR', wins: 3, losses: 2, qualified: true },
          { rank: 4, code: 'OPT', name: 'Opus', region: 'EU', wins: 2, losses: 3, qualified: true },
        ],
      },
    ],
  },
  'awc-2019': {
    type: 'groups',
    title: 'Vòng Bảng — AWC 2019 (Đà Nẵng)',
    subtitle: '12 đội tuyển khu vực chia 2 bảng · Việt Nam (Team Flash) và Đài Bắc TH (MAD Team) dẫn đầu',
    groups: [
      {
        name: 'Bảng A',
        standings: [
          { rank: 1, code: 'MAD', name: 'Đài Bắc TH (MAD)', region: 'GCS', wins: 5, losses: 0, qualified: true },
          { rank: 2, code: 'TH', name: 'Thái Lan WC', region: 'RPL', wins: 4, losses: 1, qualified: true },
          { rank: 3, code: 'VN2', name: 'Việt Nam WC (BOX)', region: 'AOG', wins: 3, losses: 2, qualified: true },
          { rank: 4, code: 'NA', name: 'Bắc Mỹ', region: 'NA', wins: 2, losses: 3, qualified: true },
        ],
      },
      {
        name: 'Bảng B',
        standings: [
          { rank: 1, code: 'FL', name: 'Việt Nam (Team Flash)', region: 'AOG', wins: 5, losses: 0, qualified: true },
          { rank: 2, code: 'TH1', name: 'Thái Lan', region: 'RPL', wins: 4, losses: 1, qualified: true },
          { rank: 3, code: 'CN', name: 'Trung Quốc', region: 'CN', wins: 3, losses: 2, qualified: true },
          { rank: 4, code: 'ONE', name: 'Đài Bắc TH WC', region: 'GCS', wins: 2, losses: 3, qualified: true },
        ],
      },
    ],
  },
  'aog-winter-2026': {
    type: 'groups',
    title: 'Vòng Bảng — ĐTDV Mùa Đông 2026 (Top 6 vào Playoffs Bo7)',
    subtitle: '6 đội dẫn đầu tiến vào Playoffs Nhánh Thắng/Nhánh Thua (FPL, SGP, BME, FL, BOX, GAM)',
    groups: [
      {
        name: 'Top 6 Playoffs ĐTDV Mùa Đông 2026',
        standings: [
          { rank: 1, code: 'SGP', name: 'Saigon Phantom', wins: 12, losses: 2, qualified: true },
          { rank: 2, code: 'FPL', name: 'FPT Polytechnic', wins: 11, losses: 3, qualified: true },
          { rank: 3, code: 'BME', name: 'BOOM Esports VN', wins: 10, losses: 4, qualified: true },
          { rank: 4, code: 'FL', name: 'FPT x Flash', wins: 9, losses: 5, qualified: true },
          { rank: 5, code: 'BOX', name: 'Box Gaming', wins: 8, losses: 6, qualified: true },
          { rank: 6, code: 'GAM', name: 'GAM Esports', wins: 7, losses: 7, qualified: true },
        ],
      },
    ],
  },
  'rpl-winter-2026': {
    type: 'groups',
    title: 'Vòng Bảng — RPL Winter 2026 (Vòng tròn 2 lượt Bo5)',
    subtitle: 'Top 4 tiến vào vòng Championship tại Bangkok',
    groups: [
      {
        name: 'Bảng Xếp Hạng Vòng Bảng RPL Winter 2026',
        standings: [
          { rank: 1, code: 'BRU', name: 'Buriram United Esports', wins: 13, losses: 1, qualified: true },
          { rank: 2, code: 'FS', name: 'FULL SENSE', wins: 11, losses: 3, qualified: true },
          { rank: 3, code: 'BAC', name: 'Bacon Time', wins: 10, losses: 4, qualified: true },
          { rank: 4, code: 'EA', name: 'eArena', wins: 9, losses: 5, qualified: true },
          { rank: 5, code: 'TEN', name: 'Tenacity', wins: 8, losses: 6, qualified: false },
        ],
      },
    ],
  },
  'gcs-spring-2026': {
    type: 'groups',
    title: 'Vòng Bảng — GCS Spring 2026 (6 đội · Vòng tròn Bo5)',
    subtitle: 'Top 4 bước vào Playoffs tranh ngôi vương Đài Bắc Trung Hoa',
    groups: [
      {
        name: 'Bảng Xếp Hạng Vòng Bảng GCS Spring 2026',
        standings: [
          { rank: 1, code: 'FW', name: 'Flash Wolves', wins: 12, losses: 3, qualified: true },
          { rank: 2, code: 'DCG', name: 'Deep Cross Gaming', wins: 11, losses: 4, qualified: true },
          { rank: 3, code: 'ANK', name: 'ANK Gaming', wins: 9, losses: 6, qualified: true },
          { rank: 4, code: 'BMG', name: 'BanMei Gaming', wins: 8, losses: 7, qualified: true },
          { rank: 5, code: 'ONE', name: 'ONE Team', wins: 4, losses: 11, qualified: false },
          { rank: 6, code: 'HKA', name: 'Hong Kong Attitude', wins: 1, losses: 14, qualified: false },
        ],
      },
    ],
  },
  'aog-spring-2026': {
    type: 'groups',
    title: 'Vòng Bảng — ĐTDV Mùa Xuân 2026 (Vòng tròn 2 lượt Bo5)',
    subtitle: 'Top 4 tiến vào Playoffs: FPT x Flash, Saigon Phantom, FPT Polytechnic, GAM Esports',
    groups: [
      {
        name: 'Bảng Xếp Hạng Vòng Bảng AOG Xuân 2026',
        standings: [
          { rank: 1, code: 'FL', name: 'FPT x Flash', wins: 12, losses: 2, qualified: true },
          { rank: 2, code: 'SGP', name: 'Saigon Phantom', wins: 11, losses: 3, qualified: true },
          { rank: 3, code: 'FPL', name: 'FPT Polytechnic', wins: 10, losses: 4, qualified: true },
          { rank: 4, code: 'GAM', name: 'GAM Esports', wins: 8, losses: 6, qualified: true },
          { rank: 5, code: 'VGM', name: 'One Star Esports', wins: 6, losses: 8, qualified: false },
          { rank: 6, code: 'BOX', name: 'Box Gaming', wins: 5, losses: 9, qualified: false },
        ],
      },
    ],
  },
  'aog-winter-2025': {
    type: 'groups',
    title: 'Vòng Bảng — ĐTDV Mùa Đông 2025 (Vòng tròn 2 lượt Bo5)',
    subtitle: 'Top 4 tiến vào Playoffs: Saigon Phantom, FPT x Flash, One Star Esports, Super Nova',
    groups: [
      {
        name: 'Bảng Xếp Hạng Vòng Bảng AOG Đông 2025',
        standings: [
          { rank: 1, code: 'SGP', name: 'Saigon Phantom', wins: 12, losses: 2, qualified: true },
          { rank: 2, code: 'FL', name: 'FPT x Flash', wins: 11, losses: 3, qualified: true },
          { rank: 3, code: 'VGM', name: 'One Star Esports', wins: 10, losses: 4, qualified: true },
          { rank: 4, code: 'SPN', name: 'Super Nova', wins: 8, losses: 6, qualified: true },
          { rank: 5, code: 'BOX', name: 'Box Gaming', wins: 6, losses: 8, qualified: false },
        ],
      },
    ],
  },
  'aog-spring-2025': {
    type: 'groups',
    title: 'Vòng Bảng — ĐTDV Mùa Xuân 2025 (Vòng tròn 2 lượt Bo5)',
    subtitle: 'Top 4 tiến vào Playoffs: Saigon Phantom, FPT x Flash, One Star Esports, Box Gaming',
    groups: [
      {
        name: 'Bảng Xếp Hạng Vòng Bảng AOG Xuân 2025',
        standings: [
          { rank: 1, code: 'SGP', name: 'Saigon Phantom', wins: 12, losses: 2, qualified: true },
          { rank: 2, code: 'FL', name: 'FPT x Flash', wins: 11, losses: 3, qualified: true },
          { rank: 3, code: 'VGM', name: 'One Star Esports', wins: 9, losses: 5, qualified: true },
          { rank: 4, code: 'BOX', name: 'Box Gaming', wins: 8, losses: 6, qualified: true },
          { rank: 5, code: 'SPN', name: 'Super Nova', wins: 6, losses: 8, qualified: false },
        ],
      },
    ],
  },
  'aog-winter-2024': {
    type: 'groups',
    title: 'Vòng Bảng — ĐTDV Mùa Đông 2024 (Vòng tròn 2 lượt Bo5)',
    subtitle: 'Top 4 tiến vào Playoffs: Saigon Phantom, The DareDevil Team, One Star Esports, FPT x Flash',
    groups: [
      {
        name: 'Bảng Xếp Hạng Vòng Bảng AOG Đông 2024',
        standings: [
          { rank: 1, code: 'SGP', name: 'Saigon Phantom', wins: 13, losses: 1, qualified: true },
          { rank: 2, code: 'TDT', name: 'The DareDevil Team', wins: 10, losses: 4, qualified: true },
          { rank: 3, code: 'VGM', name: 'One Star Esports', wins: 10, losses: 4, qualified: true },
          { rank: 4, code: 'FL', name: 'FPT x Flash', wins: 9, losses: 5, qualified: true },
          { rank: 5, code: 'GG', name: 'GG Live', wins: 6, losses: 8, qualified: false },
        ],
      },
    ],
  },
  'aog-winter-2023': {
    type: 'groups',
    title: 'Vòng Bảng — ĐTDV Mùa Đông 2023',
    subtitle: 'Top 4 tiến vào Playoffs: Saigon Phantom, V Gaming, GG Live, Team Flash',
    groups: [
      {
        name: 'Bảng Xếp Hạng Vòng Bảng AOG Đông 2023',
        standings: [
          { rank: 1, code: 'SGP', name: 'Saigon Phantom', wins: 13, losses: 1, qualified: true },
          { rank: 2, code: 'VGM', name: 'V Gaming', wins: 11, losses: 3, qualified: true },
          { rank: 3, code: 'GG', name: 'GG Live', wins: 9, losses: 5, qualified: true },
          { rank: 4, code: 'FL', name: 'Team Flash', wins: 8, losses: 6, qualified: true },
          { rank: 5, code: 'TDT', name: 'The DareDevil Team', wins: 7, losses: 7, qualified: false },
        ],
      },
    ],
  },
  'aog-winter-2021': {
    type: 'groups',
    title: 'Vòng Bảng — ĐTDV Mùa Đông 2021',
    subtitle: 'Top 4 tiến vào Playoffs: V Gaming, Saigon Phantom, Team Flash, BOX Gaming',
    groups: [
      {
        name: 'Bảng Xếp Hạng Vòng Bảng AOG Đông 2021',
        standings: [
          { rank: 1, code: 'VGM', name: 'V Gaming', wins: 13, losses: 1, qualified: true },
          { rank: 2, code: 'SGP', name: 'Saigon Phantom', wins: 12, losses: 2, qualified: true },
          { rank: 3, code: 'FL', name: 'Team Flash', wins: 10, losses: 4, qualified: true },
          { rank: 4, code: 'BOX', name: 'BOX Gaming', wins: 8, losses: 6, qualified: true },
        ],
      },
    ],
  },
  'aog-winter-2019': {
    type: 'groups',
    title: 'Vòng Bảng — ĐTDV Mùa Đông 2019',
    subtitle: 'HTVC IGP Gaming dẫn đầu vòng bảng vào thẳng Chung Kết · Team Flash, BOX Gaming, SGP vào Playoffs bậc thang',
    groups: [
      {
        name: 'Bảng Xếp Hạng Vòng Bảng AOG Đông 2019',
        standings: [
          { rank: 1, code: 'IGP', name: 'HTVC IGP Gaming', wins: 12, losses: 2, qualified: true },
          { rank: 2, code: 'FL', name: 'Team Flash', wins: 11, losses: 3, qualified: true },
          { rank: 3, code: 'SGP', name: 'Saigon Phantom', wins: 9, losses: 5, qualified: true },
          { rank: 4, code: 'BOX', name: 'BOX Gaming', wins: 8, losses: 6, qualified: true },
        ],
      },
    ],
  },
  'aog-winter-2017': {
    type: 'groups',
    title: 'Vòng Bảng — ĐTDV Mùa Đông 2017',
    subtitle: 'Top 4 tiến vào Playoffs: GameTV, ProArmy, Saigon Phantom, Adonis Esports',
    groups: [
      {
        name: 'Bảng Xếp Hạng Vòng Bảng AOG Đông 2017',
        standings: [
          { rank: 1, code: 'GTV', name: 'GameTV', wins: 11, losses: 3, qualified: true },
          { rank: 2, code: 'PA', name: 'ProArmy', wins: 10, losses: 4, qualified: true },
          { rank: 3, code: 'SGP', name: 'Saigon Phantom', wins: 9, losses: 5, qualified: true },
          { rank: 4, code: 'ADN', name: 'Adonis Esports', wins: 8, losses: 6, qualified: true },
        ],
      },
    ],
  },
  'aog-origin-2016': {
    type: 'groups',
    title: 'Vòng Loại Toàn Quốc — Khởi Nguyên 2016 / ĐTHT Xuân 2017',
    subtitle: 'Những đội tuyển đặt nền móng cho Liên Quân Mobile chuyên nghiệp tại Việt Nam',
    groups: [
      {
        name: 'Top 4 Vòng Chung Kết ĐTHT Xuân 2017',
        standings: [
          { rank: 1, code: 'SSG', name: 'Saigon Super Games (SSG)', wins: 6, losses: 1, qualified: true },
          { rank: 2, code: 'GTV', name: 'GameTV', wins: 5, losses: 2, qualified: true },
          { rank: 3, code: 'SGP', name: 'Saigon Phantom', wins: 4, losses: 3, qualified: true },
          { rank: 4, code: 'HZ', name: 'Huế Zone', wins: 4, losses: 3, qualified: true },
        ],
      },
    ],
  },
  'rpl-summer-2026': {
    type: 'groups',
    title: 'Vòng Bảng — RPL Summer 2026 (Thái Lan)',
    subtitle: 'Top 4 tiến vào Championship: FULL SENSE, Buriram United, King of Gamers Club, SOLYX',
    groups: [
      {
        name: 'Bảng Xếp Hạng Vòng Bảng RPL Summer 2026',
        standings: [
          { rank: 1, code: 'FS', name: 'FULL SENSE', wins: 12, losses: 2, qualified: true },
          { rank: 2, code: 'BRU', name: 'Buriram United Esports', wins: 11, losses: 3, qualified: true },
          { rank: 3, code: 'KOG', name: 'King of Gamers Club', wins: 9, losses: 5, qualified: true },
          { rank: 4, code: 'SLX', name: 'SOLYX', wins: 8, losses: 6, qualified: true },
          { rank: 5, code: 'BAC', name: 'Bacon Time', wins: 7, losses: 7, qualified: false },
        ],
      },
    ],
  },
  'rpl-winter-2025': {
    type: 'groups',
    title: 'Vòng Bảng — RPL Winter 2025 (Thái Lan)',
    subtitle: 'Top 4 tiến vào Championship: Bacon Time, FULL SENSE, Buriram United, PSG Esports',
    groups: [
      {
        name: 'Bảng Xếp Hạng Vòng Bảng RPL Winter 2025',
        standings: [
          { rank: 1, code: 'BAC', name: 'Bacon Time', wins: 12, losses: 2, qualified: true },
          { rank: 2, code: 'FS', name: 'FULL SENSE', wins: 11, losses: 3, qualified: true },
          { rank: 3, code: 'BRU', name: 'Buriram United Esports', wins: 10, losses: 4, qualified: true },
          { rank: 4, code: 'PSG', name: 'PSG Esports', wins: 8, losses: 6, qualified: true },
          { rank: 5, code: 'EA', name: 'eArena', wins: 7, losses: 7, qualified: false },
        ],
      },
    ],
  },
  'rpl-summer-2025': {
    type: 'groups',
    title: 'Vòng Bảng — RPL Summer 2025 (Thái Lan)',
    subtitle: 'Top 4 tiến vào Championship: Buriram United, eArena, Bacon Time, Talon',
    groups: [
      {
        name: 'Bảng Xếp Hạng Vòng Bảng RPL Summer 2025',
        standings: [
          { rank: 1, code: 'BRU', name: 'Buriram United Esports', wins: 12, losses: 2, qualified: true },
          { rank: 2, code: 'EA', name: 'eArena', wins: 11, losses: 3, qualified: true },
          { rank: 3, code: 'BAC', name: 'Bacon Time', wins: 10, losses: 4, qualified: true },
          { rank: 4, code: 'TLN', name: 'Talon', wins: 9, losses: 5, qualified: true },
          { rank: 5, code: 'FS', name: 'FULL SENSE', wins: 8, losses: 6, qualified: false },
        ],
      },
    ],
  },
  'rpl-winter-2023': {
    type: 'groups',
    title: 'Vòng Bảng — RPL Winter 2023 (Thái Lan)',
    subtitle: 'Top 4 tiến vào Championship: Bacon Time, Talon, Valencia CF Esports, Buriram United',
    groups: [
      {
        name: 'Bảng Xếp Hạng Vòng Bảng RPL Winter 2023',
        standings: [
          { rank: 1, code: 'BAC', name: 'Bacon Time', wins: 14, losses: 2, qualified: true },
          { rank: 2, code: 'TLN', name: 'Talon', wins: 12, losses: 4, qualified: true },
          { rank: 3, code: 'VCF', name: 'Valencia CF Esports', wins: 11, losses: 5, qualified: true },
          { rank: 4, code: 'BRU', name: 'Buriram United Esports', wins: 10, losses: 6, qualified: true },
        ],
      },
    ],
  },
  'rpl-s1-2018': {
    type: 'groups',
    title: 'Vòng Bảng — RPL Season 1 (2018 · Mùa đầu tiên)',
    subtitle: 'IT.City Bacon thống trị mùa giải chuyên nghiệp đầu tiên tại Thái Lan',
    groups: [
      {
        name: 'Top 4 Vòng Bảng RPL Season 1 (2018)',
        standings: [
          { rank: 1, code: 'BAC', name: 'IT.City Bacon', wins: 13, losses: 1, qualified: true },
          { rank: 2, code: 'APR', name: 'Alpha Red', wins: 10, losses: 4, qualified: true },
          { rank: 3, code: 'BZ', name: 'Bazaar Gaming', wins: 9, losses: 5, qualified: true },
          { rank: 4, code: 'TDC', name: 'Diamond Cobra', wins: 8, losses: 6, qualified: true },
        ],
      },
    ],
  },
  'gcs-summer-2026': {
    type: 'groups',
    title: 'Vòng Bảng — GCS Summer 2026 (Đài Bắc Trung Hoa)',
    subtitle: 'Top 4 bước vào Playoffs tranh cúp tại sân vận động Taipei Dome',
    groups: [
      {
        name: 'Bảng Xếp Hạng Vòng Bảng GCS Summer 2026',
        standings: [
          { rank: 1, code: 'ANK', name: 'ANK Gaming', wins: 12, losses: 3, qualified: true },
          { rank: 2, code: 'DCG', name: 'Deep Cross Gaming', wins: 11, losses: 4, qualified: true },
          { rank: 3, code: 'HKA', name: 'Hong Kong Attitude', wins: 9, losses: 6, qualified: true },
          { rank: 4, code: 'FW', name: 'WANIN Flash Wolves', wins: 8, losses: 7, qualified: true },
          { rank: 5, code: 'ONE', name: 'ONE Team', wins: 4, losses: 11, qualified: false },
          { rank: 6, code: 'BMG', name: 'BanMei Gaming', wins: 1, losses: 14, qualified: false },
        ],
      },
    ],
  },
  'gcs-summer-2025': {
    type: 'groups',
    title: 'Vòng Bảng — GCS Summer 2025',
    subtitle: 'Top 4 bước vào Playoffs: Flash Wolves, Hong Kong Attitude, Deep Cross Gaming, ONE Team',
    groups: [
      {
        name: 'Bảng Xếp Hạng Vòng Bảng GCS Summer 2025',
        standings: [
          { rank: 1, code: 'FW', name: 'Flash Wolves', wins: 12, losses: 3, qualified: true },
          { rank: 2, code: 'HKA', name: 'Hong Kong Attitude', wins: 10, losses: 5, qualified: true },
          { rank: 3, code: 'DCG', name: 'Deep Cross Gaming', wins: 9, losses: 6, qualified: true },
          { rank: 4, code: 'ONE', name: 'ONE Team', wins: 8, losses: 7, qualified: true },
          { rank: 5, code: 'BMG', name: 'BanMei Gaming', wins: 4, losses: 11, qualified: false },
        ],
      },
    ],
  },
  'gcs-spring-2025': {
    type: 'groups',
    title: 'Vòng Bảng — GCS Spring 2025',
    subtitle: 'Top 4 bước vào Playoffs: Flash Wolves, ONE Team, BanMei Gaming, Hong Kong Attitude',
    groups: [
      {
        name: 'Bảng Xếp Hạng Vòng Bảng GCS Spring 2025',
        standings: [
          { rank: 1, code: 'FW', name: 'Flash Wolves', wins: 13, losses: 2, qualified: true },
          { rank: 2, code: 'ONE', name: 'ONE Team', wins: 10, losses: 5, qualified: true },
          { rank: 3, code: 'BMG', name: 'BanMei Gaming', wins: 9, losses: 6, qualified: true },
          { rank: 4, code: 'HKA', name: 'Hong Kong Attitude', wins: 7, losses: 8, qualified: true },
          { rank: 5, code: 'ANK', name: 'ANK Gaming', wins: 4, losses: 11, qualified: false },
        ],
      },
    ],
  },
  'gcs-summer-2020': {
    type: 'groups',
    title: 'Vòng Bảng — GCS Summer 2020',
    subtitle: 'Flash Wolves, MAD Team, Hong Kong Attitude và ONE Team dẫn đầu vòng bảng',
    groups: [
      {
        name: 'Bảng Xếp Hạng Vòng Bảng GCS Summer 2020',
        standings: [
          { rank: 1, code: 'FW', name: 'Flash Wolves', wins: 12, losses: 3, qualified: true },
          { rank: 2, code: 'MAD', name: 'MAD Team', wins: 11, losses: 4, qualified: true },
          { rank: 3, code: 'HKA', name: 'Hong Kong Attitude', wins: 9, losses: 6, qualified: true },
          { rank: 4, code: 'ONE', name: 'ONE Team', wins: 8, losses: 7, qualified: true },
        ],
      },
    ],
  },
  'gcs-summer-2017': {
    type: 'groups',
    title: 'Vòng Bảng — GCS Summer 2017 (Mùa khai sinh)',
    subtitle: 'SMG Team áp đảo mùa giải chuyên nghiệp đầu tiên tại Đài Bắc Trung Hoa',
    groups: [
      {
        name: 'Top 4 Vòng Bảng GCS Summer 2017',
        standings: [
          { rank: 1, code: 'SMG', name: 'SMG Team', wins: 11, losses: 1, qualified: true },
          { rank: 2, code: 'ST', name: 'S.T', wins: 9, losses: 3, qualified: true },
          { rank: 3, code: 'JT', name: 'J Team', wins: 8, losses: 4, qualified: true },
          { rank: 4, code: 'AHQ', name: 'ahq White', wins: 6, losses: 6, qualified: true },
        ],
      },
    ],
  },
  'asl-2026': {
    type: 'groups',
    title: 'Vòng Bảng — ASL 2026 (Indonesia)',
    subtitle: 'Kagendra tiếp tục thống trị giải quốc nội Indonesia',
    groups: [
      {
        name: 'Top 4 Vòng Bảng ASL 2026',
        standings: [
          { rank: 1, code: 'KG', name: 'Kagendra', wins: 10, losses: 0, qualified: true },
          { rank: 2, code: 'MHD', name: 'Mahadewa', wins: 8, losses: 2, qualified: true },
          { rank: 3, code: 'DEWA', name: 'Dewa United', wins: 5, losses: 5, qualified: true },
          { rank: 4, code: 'ARC', name: 'ArchAngel', wins: 4, losses: 6, qualified: true },
        ],
      },
    ],
  },
  'awc-2018': {
    type: 'groups',
    title: 'Vòng Bảng — AWC 2018 (Los Angeles, Hoa Kỳ)',
    subtitle: '12 đội tuyển khu vực chia 4 bảng · Thái Lan, Hàn Quốc (ahq), Đài Bắc TH và Việt Nam tiến vào Playoffs',
    groups: [
      {
        name: 'Các đội dẫn đầu Bảng A–D (Tiêu biểu)',
        standings: [
          { rank: 1, code: 'BAC', name: 'Thái Lan (IT.City Bacon)', region: 'RPL', wins: 4, losses: 0, qualified: true },
          { rank: 2, code: 'AHQ', name: 'Hàn Quốc (ahq)', region: 'KR', wins: 4, losses: 0, qualified: true },
          { rank: 3, code: 'JT', name: 'Đài Bắc TH (J Team)', region: 'GCS', wins: 3, losses: 1, qualified: true },
          { rank: 4, code: 'SGP', name: 'Việt Nam (SGP)', region: 'AOG', wins: 3, losses: 1, qualified: true },
        ],
      },
    ],
  },
};
