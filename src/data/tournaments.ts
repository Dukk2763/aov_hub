export type TournamentTier = 'international' | 'regional' | 'legacy';

export interface Tournament {
  id: string;
  code: string;
  name: string;
  vietnameseName: string;
  tier: TournamentTier;
  region: string;
  regionCode: 'INTL' | 'VN' | 'TH' | 'TW' | 'ID';
  accent: string;
  seasonTiming: string;
  prizePool: string;
  founded: string;
  formatSummary: string;
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
  formatDetails: string[];
  notableChampions: { year: string; team: string; region?: string }[];
  slotAllocation?: string;
}

export interface HallOfFameEntry {
  year: number;
  tournament: 'AIC' | 'APL' | 'AWC';
  champion: string;
  championCode: string;
  championRegion: 'Việt Nam (AOG)' | 'Thái Lan (RPL)' | 'Đài Bắc Trung Hoa (GCS)';
  regionKey: 'VN' | 'TH' | 'TW';
  runnerUp: string;
  runnerUpCode: string;
  score: string;
  fmvp: string;
  highlight: string;
}

export interface EsportsTeam {
  id: string;
  tag: string;
  name: string;
  league: 'AOG' | 'RPL' | 'GCS' | 'ASL';
  region: string;
  accent: string;
  titles: string[];
  playstyle: string;
  signatureFact: string;
}

export interface SeasonPhase {
  quarter: string;
  period: string;
  title: string;
  tierLabel: string;
  leagues: string[];
  description: string;
  isMajor: boolean;
}

export const TOURNAMENTS: Tournament[] = [
  {
    id: 'aic',
    code: 'AIC',
    name: 'Arena of Valor International Championship',
    vietnameseName: 'Giải Vô Địch Quốc Tế Liên Quân Mobile',
    tier: 'international',
    region: 'Quốc tế',
    regionCode: 'INTL',
    accent: '#D9A441',
    seasonTiming: 'Cuối năm (Tháng 11 – Tháng 12)',
    prizePool: '$500,000 – $2,000,000',
    founded: '2017',
    formatSummary: 'Swiss Stage → Playoffs Nhánh Thắng Nhánh Thua (Bo5 / Bo7 Global Ban-Pick)',
    shortDesc:
      'Giải đấu quốc tế danh giá bậc nhất của Liên Quân Mobile mỗi dịp cuối năm. AIC 2026 (03/12 – 27/12/2026) đang bước vào vòng Top 4 Playoffs rực lửa.',
    fullDesc:
      'Ra đời từ năm 2017, AIC (Arena of Valor International Championship) là đỉnh cao danh vọng cuối mùa giải của bộ môn Liên Quân Mobile. Giải đấu nổi tiếng với bầu không khí sân khấu bùng nổ, thể thức Cấm Chọn Quốc Tế (Global Ban-Pick) đầy cân não và cuộc cạnh tranh quyết liệt giữa AOG, RPL, GCS và ASL. Tại AIC 2026 (tháng 12/2026), 4 đội mạnh nhất gồm ANK Gaming, FPT Polytechnic, Buriram United Esports và Tenacity đang tranh ngôi vô địch.',
    highlights: [
      'AIC 2026 (03/12 – 27/12/2026): ANK Gaming vs FPT Polytechnic ở Chung Kết Nhánh Thắng',
      'AIC 2025: FULL SENSE (RPL) lên ngôi sau khi hạ Flash Wolves 4–1',
      'Tổng tiền thưởng kỷ lục từng chạm mốc 2.000.000 USD (AIC 2022)',
      'Đánh dấu cuộc cạnh tranh ngôi vương khốc liệt giữa AOG, RPL và GCS',
    ],
    formatDetails: [
      'Swiss Stage: Các đội tranh suất vào Top 8 Playoffs qua các loạt Bo3 / Bo5',
      'Vòng Playoffs: Thể thức Nhánh Thắng – Nhánh Thua (Double Elimination)',
      'Chung Kết Tổng: Loạt Bo7 kịch tính, áp dụng Global Ban-Pick đến ván 6 và mở khóa tướng ở ván 7',
    ],
    notableChampions: [
      { year: '2026', team: 'Đang diễn ra (Top 4: ANK, FPL, BRU, TEN)', region: '12/2026' },
      { year: '2025', team: 'FULL SENSE', region: 'RPL' },
      { year: '2024', team: 'Bacon Time', region: 'RPL' },
      { year: '2023', team: 'Talon', region: 'RPL' },
      { year: '2022', team: 'V Gaming', region: 'AOG' },
      { year: '2019', team: 'Team Flash', region: 'AOG' },
    ],
    slotAllocation: 'Gồm 16 đội tuyển hàng đầu từ AOG, RPL, GCS và ASL.',
  },
  {
    id: 'apl',
    code: 'APL',
    name: 'Arena of Valor Premier League',
    vietnameseName: 'Giải Đấu Quốc Tế Giữa Năm',
    tier: 'international',
    region: 'Quốc tế',
    regionCode: 'INTL',
    accent: '#38BDF8',
    seasonTiming: 'Giữa năm (Tháng 6 – Tháng 7)',
    prizePool: '$500,000',
    founded: '2020',
    formatSummary: 'Swiss Stage 16 đội → Tứ Kết & Bán Kết Nhánh Thắng/Thua (Bo5 / Bo7)',
    shortDesc:
      'Đấu trường quốc tế giữa mùa quy tụ tinh hoa của 4 khu vực lớn sau giải Mùa Xuân. Các đại diện GCS vừa thống trị 3 mùa APL gần nhất (BMG 2024, FW 2025, DCG 2026).',
    fullDesc:
      'APL (Arena of Valor Premier League) ra mắt lần đầu năm 2020 và là một trong hai trụ cột quốc tế lớn nhất năm bên cạnh AIC. Giai đoạn 2024–2026 chứng kiến sự thăng hoa mạnh mẽ của khu vực GCS tại APL với 3 nhà vô địch liên tiếp: BanMei Gaming (2024), Flash Wolves (2025) và Deep Cross Gaming (2026).',
    highlights: [
      'APL 2026: Deep Cross Gaming (DCG) đánh bại Bacon Time 4–2 (FMVP: Xcen)',
      'APL 2025: Flash Wolves đánh bại eArena 4–2 (FMVP: NaiLiu)',
      'Tiên phong áp dụng thể thức Swiss Stage tạo ra hàng loạt trận cầu đinh ngay từ vòng đầu',
    ],
    formatDetails: [
      'Swiss Stage (16 đội): Đội thắng đủ 3 trận đi tiếp, thua 3 trận bị loại',
      'Tứ Kết trở đi: Double Elimination kết hợp bốc thăm cặp đấu đầy bất ngờ',
      'Áp dụng toàn diện luật Cấm Chọn Quốc Tế (Global Ban-Pick)',
    ],
    notableChampions: [
      { year: '2026', team: 'Deep Cross Gaming', region: 'GCS' },
      { year: '2025', team: 'Flash Wolves', region: 'GCS' },
      { year: '2024', team: 'BanMei Gaming', region: 'GCS' },
      { year: '2023', team: 'Saigon Phantom', region: 'AOG' },
      { year: '2022', team: 'Bacon Time', region: 'RPL' },
      { year: '2020', team: 'Flash Wolves', region: 'GCS' },
    ],
    slotAllocation: '16 đội tuyển hàng đầu dựa trên thành tích Mùa Xuân của AOG, RPL, GCS và ASL.',
  },
  {
    id: 'aog',
    code: 'AOG',
    name: 'Arena of Glory (Đấu Trường Danh Vọng)',
    vietnameseName: 'Đấu Trường Danh Vọng — Việt Nam',
    tier: 'regional',
    region: 'Việt Nam',
    regionCode: 'VN',
    accent: '#E63946',
    seasonTiming: '2 mùa/năm (Mùa Xuân & Mùa Đông)',
    prizePool: '~6 tỷ VNĐ / mùa',
    founded: '2017',
    formatSummary: 'Vòng Bảng Bo5 lượt đi-về → Playoffs bậc thang → Chung Kết Bo7',
    shortDesc:
      'Giải đấu Esports quốc nội hàng đầu Việt Nam. Giai đoạn 2025–2026 chứng kiến sự trỗi dậy bùng nổ của FPT x Flash và tân vương FPT Polytechnic (Mùa Đông 2026).',
    fullDesc:
      'Đấu Trường Danh Vọng (Arena of Glory — AOG) là giải đấu chuyên nghiệp cấp cao nhất của Liên Quân Mobile tại Việt Nam. Sau kỷ nguyên thống trị của Saigon Phantom, giai đoạn 2025–2026 mở ra chương mới cực kỳ sôi động với màn trở lại của FPT x Flash (Đông 2025, Xuân 2026) và kỳ tích vô địch kỷ niệm 10 năm của FPT Polytechnic trước BOOM Esports (Đông 2026).',
    highlights: [
      'ĐTDV Mùa Đông 2026 (10 năm Liên Quân): FPT Polytechnic lội ngược dòng hạ BOOM Esports 4–2',
      'ĐTDV Mùa Đông 2025 & Mùa Xuân 2026: FPT x Flash vô địch liên tiếp trước Saigon Phantom',
      'Biểu tượng chiếc Gươm và Khiên Danh Vọng độc nhất vô nhị cùng lượng người xem kỷ lục',
    ],
    formatDetails: [
      '8 đội tuyển chuyên nghiệp thi đấu vòng tròn 2 lượt (Bo5)',
      'Top 4 bước vào Playoffs theo thể thức Nhánh Thắng – Nhánh Thua',
      'Các đội dẫn đầu giành vé trực tiếp tới APL (sau Mùa Xuân) và AIC (sau Mùa Đông)',
    ],
    notableChampions: [
      { year: 'Đông 2026', team: 'FPT Polytechnic (FPL)' },
      { year: 'Đông 2025 – Xuân 2026', team: 'FPT x Flash' },
      { year: '2022–2024', team: 'Saigon Phantom' },
      { year: '2018–2021', team: 'Team Flash' },
    ],
    slotAllocation: 'Thường sở hữu 3–5 suất tham dự APL và AIC mỗi năm.',
  },
  {
    id: 'rpl',
    code: 'RPL',
    name: 'RoV Pro League',
    vietnameseName: 'Giải Vô Địch Quốc Nội Thái Lan',
    tier: 'regional',
    region: 'Thái Lan',
    regionCode: 'TH',
    accent: '#3B82F6',
    seasonTiming: '2 mùa/năm (Summer & Winter)',
    prizePool: '10.000.000 THB / mùa',
    founded: '2018',
    formatSummary: 'Vòng Bảng Bo5 2 lượt → Championship Playoffs (Bo7)',
    shortDesc:
      'Khu vực sở hữu chiều sâu đội hình đáng sợ bậc nhất thế giới (Realm of Valor — RoV), với những cuộc đua vô địch nảy lửa giữa Buriram United, FULL SENSE, Bacon Time và eArena.',
    fullDesc:
      'RoV Pro League (RPL) là giải đấu chuyên nghiệp đỉnh cao tại Thái Lan. Năm 2025 chứng kiến sự bùng nổ của eArena (Summer 2025) và FULL SENSE (Winter 2025 & AIC 2025), trước khi Buriram United Esports khẳng định bản lĩnh bằng cú đúp vô địch RPL Summer & Winter 2026.',
    highlights: [
      'RPL 2026: Buriram United Esports lập cú đúp vô địch cả Summer lẫn Winter trước FULL SENSE',
      'RPL Winter 2025: FULL SENSE đăng quang ấn tượng trước Bacon Time (4–1)',
      'RPL Summer 2025: eArena lên ngôi vô địch và giành ngôi Á quân APL 2025',
    ],
    formatDetails: [
      '8–9 đội tuyển thi đấu vòng tròn tính điểm Bo5',
      'Top 4 tiến vào vòng Championship thi đấu tại nhà thi đấu lớn ở Bangkok',
      'Hạt giống hàng đầu đại diện Thái Lan chinh chiến tại APL và AIC',
    ],
    notableChampions: [
      { year: '2026', team: 'Buriram United Esports (Summer & Winter)' },
      { year: '2025', team: 'FULL SENSE (Winter) / eArena (Summer)' },
      { year: '2022–2024', team: 'Bacon Time / Talon / eArena' },
    ],
    slotAllocation: 'Thường sở hữu 4–5 suất tham dự APL và AIC.',
  },
  {
    id: 'gcs',
    code: 'GCS',
    name: 'Garena Challenger Series',
    vietnameseName: 'Giải Quốc Nội Đài Bắc Trung Hoa',
    tier: 'regional',
    region: 'Đài Bắc Trung Hoa',
    regionCode: 'TW',
    accent: '#10B981',
    seasonTiming: '2 mùa/năm (Spring & Summer)',
    prizePool: '~4.600.000 TWD / mùa',
    founded: '2017',
    formatSummary: 'Vòng Bảng Bo5 → Playoffs bậc thang → Chung Kết Bo7',
    shortDesc:
      'Cái nôi sáng tạo meta của Liên Quân Mobile. Giai đoạn 2025–2026 bùng nổ với Flash Wolves, Deep Cross Gaming (vô địch APL 2026) và ANK Gaming tại AIC 2026.',
    fullDesc:
      'Garena Challenger Series (GCS) là giải đấu chuyên nghiệp của khu vực Đài Bắc Trung Hoa. Sau khi Flash Wolves thống trị năm 2025 (Spring, Summer và APL 2025), Deep Cross Gaming (DCG) đã phá vỡ thế độc tôn vào Xuân 2026 rồi lên ngôi APL 2026. Mùa Hè 2026 đánh dấu trận chung kết lịch sử tại sân vận động Taipei Dome kỷ niệm 10 năm Liên Quân Mobile.',
    highlights: [
      'GCS Spring 2026 & APL 2026: Deep Cross Gaming (DCG) lập cú đúp lịch sử',
      'GCS Summer 2026 tổ chức Chung Kết tại Taipei Dome nhân kỷ niệm 10 năm AOV',
      'AIC 2026: ANK Gaming tiến vào Chung Kết Nhánh Thắng đại diện cho sức mạnh GCS',
    ],
    formatDetails: [
      '6 đội tuyển thi đấu vòng tròn nhiều lượt Bo5 chất lượng cao',
      'Top 4 bước vào Playoffs tranh cúp vô địch khu vực',
      'Đội vô địch và các hạt giống cao giành suất thẳng tới APL & AIC',
    ],
    notableChampions: [
      { year: '2026', team: 'Deep Cross Gaming (Spring) / ANK Gaming & FW' },
      { year: '2025', team: 'Flash Wolves (Spring & Summer)' },
      { year: '2024', team: 'BanMei Gaming (BMG) / Flash Wolves' },
    ],
    slotAllocation: 'Thường sở hữu 3–5 suất tham dự APL và AIC.',
  },
  {
    id: 'asl',
    code: 'ASL',
    name: 'AOV Star League',
    vietnameseName: 'Giải Quốc Nội Indonesia',
    tier: 'regional',
    region: 'Indonesia',
    regionCode: 'ID',
    accent: '#F59E0B',
    seasonTiming: '2 mùa/năm (Spring & Winter)',
    prizePool: '~300.000.000 IDR / mùa',
    founded: '2018',
    formatSummary: 'Vòng Bảng → Playoffs chọn đại diện tham dự APL / AIC',
    shortDesc:
      'Đại diện thứ 4 trong hệ thống chuyên nghiệp AOV, nơi các đội tuyển Indonesia như Kagendra hay Mahadewa luôn mang đến tinh thần thi đấu quả cảm tại sân chơi quốc tế.',
    fullDesc:
      'AOV Star League (ASL) là giải đấu hàng đầu tại Indonesia và là mảnh ghép không thể thiếu của bức tranh Esports Liên Quân Mobile quốc tế. Các đại diện ASL luôn biết cách gây bất ngờ bằng những lựa chọn tướng táo bạo.',
    highlights: [
      'Kagendra là lá cờ đầu quen thuộc ở các kỳ AIC và APL giai đoạn 2023–2026',
      'Cửa ngõ quan trọng đưa tuyển thủ Indonesia cọ xát với đỉnh cao thế giới',
      'Thường xuyên tạo ra những ván thắng địa chấn trước các hạt giống khu vực lớn',
    ],
    formatDetails: [
      'Các đội tuyển hàng đầu Indonesia thi đấu vòng tròn tính điểm',
      'Nhà vô địch và Á quân giành quyền tham dự APL và AIC',
    ],
    notableChampions: [
      { year: '2024–2026', team: 'Kagendra / Mahadewa' },
      { year: '2020–2023', team: 'ArchAngel / Dewa United / Kagendra' },
    ],
    slotAllocation: 'Thường sở hữu 1–2 suất tham dự APL và AIC.',
  },
  {
    id: 'awc',
    code: 'AWC',
    name: 'Arena of Valor World Cup',
    vietnameseName: 'Cúp Thế Giới Liên Quân Mobile (Di sản)',
    tier: 'legacy',
    region: 'Quốc tế (Cấp đội tuyển khu vực)',
    regionCode: 'INTL',
    accent: '#A855F7',
    seasonTiming: 'Tổ chức giai đoạn 2018 – 2021',
    prizePool: '$500,000 – $550,000',
    founded: '2018',
    formatSummary: 'Các đội tuyển đại diện quốc gia/khu vực tranh tài theo thể thức World Cup',
    shortDesc:
      'Giải đấu huyền thoại gắn liền với ký ức tự hào của người hâm mộ Việt Nam — nơi Team Flash nâng cao chiếc cúp vô địch thế giới ngay trên sân nhà Đà Nẵng năm 2019.',
    fullDesc:
      'AWC (Arena of Valor World Cup) là giải vô địch thế giới mang màu sắc đội tuyển quốc gia/khu vực, từng được tổ chức vào các năm 2018 (Los Angeles), 2019 (Đà Nẵng) và 2021 (Online). Sau năm 2021, hệ thống quốc tế của Liên Quân Mobile được hợp nhất xoay quanh hai đại giải thường niên là APL và AIC.',
    highlights: [
      'AWC 2019 tại Cung Thể thao Tiên Sơn (Đà Nẵng): Team Flash vô địch đầy cảm xúc',
      'AWC 2021: dtac Talon (Thái Lan) lên ngôi bất bại sau trận chung kết Bo7 nghẹt thở',
      'Là tiền đề đưa Liên Quân Mobile vươn tầm toàn cầu với nhiều khu vực khách mời',
    ],
    formatDetails: [
      'Vòng bảng chia bảng đấu vòng tròn 2 lượt',
      'Playoffs áp dụng Global Ban-Pick đầy kịch tính',
    ],
    notableChampions: [
      { year: '2021', team: 'dtac Talon', region: 'Thái Lan' },
      { year: '2019', team: 'Team Flash', region: 'Việt Nam' },
      { year: '2018', team: 'ahq e-Sports Club', region: 'Hàn Quốc / GCS' },
    ],
  },
];

export const HALL_OF_FAME: HallOfFameEntry[] = [
  {
    year: 2026,
    tournament: 'APL',
    champion: 'Deep Cross Gaming',
    championCode: 'DCG',
    championRegion: 'Đài Bắc Trung Hoa (GCS)',
    regionKey: 'TW',
    runnerUp: 'Bacon Time',
    runnerUpCode: 'BAC',
    score: '4 – 2',
    fmvp: 'Xcen',
    highlight: 'DCG giúp khu vực GCS hoàn tất cú hat-trick vô địch APL 3 năm liên tiếp (2024–2026).',
  },
  {
    year: 2025,
    tournament: 'AIC',
    champion: 'FULL SENSE',
    championCode: 'FS',
    championRegion: 'Thái Lan (RPL)',
    regionKey: 'TH',
    runnerUp: 'Flash Wolves',
    runnerUpCode: 'FW',
    score: '4 – 1',
    fmvp: 'Noar',
    highlight: 'Tân binh RPL tạo nên câu chuyện cổ tích: vô địch RPL Winter và thẳng tiến lên ngôi vương AIC 2025.',
  },
  {
    year: 2025,
    tournament: 'APL',
    champion: 'Flash Wolves',
    championCode: 'FW',
    championRegion: 'Đài Bắc Trung Hoa (GCS)',
    regionKey: 'TW',
    runnerUp: 'eArena',
    runnerUpCode: 'EA',
    score: '4 – 2',
    fmvp: 'NaiLiu',
    highlight: 'Bầy Sói Tia Chớp trở thành đội tuyển đầu tiên trong lịch sử 2 lần vô địch APL.',
  },
  {
    year: 2024,
    tournament: 'AIC',
    champion: 'Bacon Time',
    championCode: 'BAC',
    championRegion: 'Thái Lan (RPL)',
    regionKey: 'TH',
    runnerUp: 'BanMei Gaming',
    runnerUpCode: 'BMG',
    score: '4 – 0',
    fmvp: 'Erez',
    highlight: 'Màn hủy diệt tuyệt đối tại Chung Kết Tổng, đưa Bacon Time hoàn tất bộ sưu tập cúp AIC & APL.',
  },
  {
    year: 2024,
    tournament: 'APL',
    champion: 'BanMei Gaming',
    championCode: 'BMG',
    championRegion: 'Đài Bắc Trung Hoa (GCS)',
    regionKey: 'TW',
    runnerUp: 'Buriram United Esports',
    runnerUpCode: 'BRU',
    score: '4 – 1',
    fmvp: 'Kawhi',
    highlight: 'BMG mang chiếc cúp quốc tế trở lại GCS sau 4 năm chờ đợi bằng lối đánh kiểm soát hoàn hảo.',
  },
  {
    year: 2023,
    tournament: 'AIC',
    champion: 'Talon',
    championCode: 'TLN',
    championRegion: 'Thái Lan (RPL)',
    regionKey: 'TH',
    runnerUp: 'Valencia CF Esports',
    runnerUpCode: 'VCF',
    score: '4 – 2',
    fmvp: 'Erez',
    highlight: 'Trận nội chiến Thái Lan mãn nhãn ngay tại TP. Hồ Chí Minh, khẳng định sức mạnh chiều sâu của RPL.',
  },
  {
    year: 2023,
    tournament: 'APL',
    champion: 'Saigon Phantom',
    championCode: 'SGP',
    championRegion: 'Việt Nam (AOG)',
    regionKey: 'VN',
    runnerUp: 'Bacon Time',
    runnerUpCode: 'BAC',
    score: '4 – 1',
    fmvp: 'Lai Bâng',
    highlight: 'Bóng Ma Sài Thành phá dớp quốc tế đầy thuyết phục ngay trên đất Thái Lan trước đối thủ duyên nợ.',
  },
  {
    year: 2022,
    tournament: 'APL',
    champion: 'Bacon Time',
    championCode: 'BAC',
    championRegion: 'Thái Lan (RPL)',
    regionKey: 'TH',
    runnerUp: 'Saigon Phantom',
    runnerUpCode: 'SGP',
    score: '4 – 1',
    fmvp: 'MarkKy',
    highlight: 'Bacon Time lên ngôi vương với phong độ hủy diệt tại TP. Hồ Chí Minh.',
  },
  {
    year: 2022,
    tournament: 'AIC',
    champion: 'V Gaming',
    championCode: 'VGM',
    championRegion: 'Việt Nam (AOG)',
    regionKey: 'VN',
    runnerUp: 'ONE Team',
    runnerUpCode: 'ONE',
    score: '4 – 1',
    fmvp: 'Maris',
    highlight: 'Đại Bàng Đen V Gaming bước lên đỉnh cao thế giới trong mùa giải có tiền thưởng kỷ lục 2 triệu USD.',
  },
  {
    year: 2021,
    tournament: 'AIC',
    champion: 'Buriram United Esports',
    championCode: 'BRU',
    championRegion: 'Thái Lan (RPL)',
    regionKey: 'TH',
    runnerUp: 'V Gaming',
    runnerUpCode: 'VGM',
    score: '4 – 3',
    fmvp: 'NuNu',
    highlight: 'Một trong những trận Chung Kết Bo7 kịch tính bậc nhất lịch sử AOV khi BRU lội ngược dòng từ nhánh thua.',
  },
  {
    year: 2021,
    tournament: 'AWC',
    champion: 'dtac Talon',
    championCode: 'TLN',
    championRegion: 'Thái Lan (RPL)',
    regionKey: 'TH',
    runnerUp: 'MOP Team',
    runnerUpCode: 'MOP',
    score: '4 – 3',
    fmvp: 'Erez',
    highlight: 'Talon đăng quang bất bại cả giải đấu sau màn rượt đuổi tỷ số nghẹt thở ở ván 7.',
  },
  {
    year: 2019,
    tournament: 'AIC',
    champion: 'Team Flash',
    championCode: 'FL',
    championRegion: 'Việt Nam (AOG)',
    regionKey: 'VN',
    runnerUp: 'Buriram United Esports',
    runnerUpCode: 'BRU',
    score: '4 – 1',
    fmvp: 'XB',
    highlight: 'Team Flash hoàn tất cú ăn 4 lịch sử trong năm 2019, thiết lập kỷ nguyên hoàng kim của Việt Nam.',
  },
  {
    year: 2019,
    tournament: 'AWC',
    champion: 'Team Flash',
    championCode: 'FL',
    championRegion: 'Việt Nam (AOG)',
    regionKey: 'VN',
    runnerUp: 'MAD Team',
    runnerUpCode: 'MAD',
    score: '4 – 3',
    fmvp: 'ADC',
    highlight: 'Đêm Đà Nẵng không ngủ: Việt Nam lần đầu tiên vô địch thế giới Liên Quân Mobile.',
  },
];

export const ESPORTS_TEAMS: EsportsTeam[] = [
  {
    id: 'fpl',
    tag: 'FPL',
    name: 'FPT Polytechnic',
    league: 'AOG',
    region: 'Việt Nam',
    accent: '#F97316',
    titles: ['Vô địch ĐTDV Mùa Đông 2026', 'Chung Kết Nhánh Thắng AIC 2026'],
    playstyle: 'Giao tranh tốc độ cao, chủ động áp đặt nhịp độ từ sớm',
    signatureFact: 'Tân vương Đấu Trường Danh Vọng Mùa Đông 2026 và niềm hy vọng số 1 của Việt Nam tại AIC 2026.',
  },
  {
    id: 'fl',
    tag: 'FL',
    name: 'FPT x Flash (Team Flash)',
    league: 'AOG',
    region: 'Việt Nam',
    accent: '#F59E0B',
    titles: ['Vô địch ĐTDV Đông 2025 & Xuân 2026', 'AWC 2019 & AIC 2019'],
    playstyle: 'Macro chuẩn xác, bản lĩnh Bo7 giàu truyền thống',
    signatureFact: 'Biểu tượng bất diệt của Liên Quân Mobile Việt Nam với màn trở lại ngai vàng ngoạn mục giai đoạn 2025–2026.',
  },
  {
    id: 'sgp',
    tag: 'SGP',
    name: 'Saigon Phantom',
    league: 'AOG',
    region: 'Việt Nam',
    accent: '#E63946',
    titles: ['Vô địch APL 2023', 'Kỷ lục vô địch ĐTDV liên tiếp'],
    playstyle: 'Giao tranh tổng bùng nổ & kiểm soát mục tiêu lớn',
    signatureFact: 'Bóng Ma Sài Thành — thế lực giàu thành tích bậc nhất kỷ nguyên hiện đại của Đấu Trường Danh Vọng.',
  },
  {
    id: 'vgm',
    tag: 'VGM',
    name: 'V Gaming (One Star)',
    league: 'AOG',
    region: 'Việt Nam',
    accent: '#EAB308',
    titles: ['Vô địch AIC 2022 ($2M)', 'Á quân AIC 2021'],
    playstyle: 'Kỷ luật, bền bỉ và cực mạnh trong các loạt trận dài hơi',
    signatureFact: 'Đại Bàng Đen — chủ nhân chức vô địch AIC 2022 với mức tiền thưởng lớn nhất lịch sử Liên Quân Mobile.',
  },
  {
    id: 'bme',
    tag: 'BME',
    name: 'BOOM Esports',
    league: 'AOG',
    region: 'Việt Nam',
    accent: '#EF4444',
    titles: ['Á quân ĐTDV Mùa Đông 2026', 'Top 6 AIC 2026'],
    playstyle: 'Táo bạo, đánh cánh mạnh và không ngại đổi mục tiêu',
    signatureFact: 'Thế lực mới đầy bùng nổ của AOG năm 2026, từng hủy diệt HKA 3–0 tại Tứ Kết AIC 2026.',
  },
  {
    id: 'box',
    tag: 'BOX',
    name: 'Box Gaming',
    league: 'AOG',
    region: 'Việt Nam',
    accent: '#E63946',
    titles: ['Hạng 4 ĐTDV Đông 2026', 'Tham dự AIC 2026 & APL 2025'],
    playstyle: 'Giao tranh chắc chắn & kiên cường ở nhánh thua',
    signatureFact: 'Loại FPT x Flash 4–3 tại Playoffs ĐTDV Đông 2026 để giành vé tham dự AIC 2026.',
  },
  {
    id: 'gam',
    tag: 'GAM',
    name: 'GAM Esports',
    league: 'AOG',
    region: 'Việt Nam',
    accent: '#F59E0B',
    titles: ['Top 4 ĐTDV Xuân 2026', 'Tham dự APL 2026'],
    playstyle: 'Tốc độ, đột biến dưới sự dẫn dắt của HLV PSMan',
    signatureFact: 'Tổ chức Esports hàng đầu Việt Nam góp mặt tại Playoffs ĐTDV 2026 và APL 2026.',
  },
  {
    id: 'bru',
    tag: 'BRU',
    name: 'Buriram United Esports',
    league: 'RPL',
    region: 'Thái Lan',
    accent: '#3B82F6',
    titles: ['Vô địch RPL Summer & Winter 2026', 'Vô địch AIC 2021', 'Top 4 AIC 2026'],
    playstyle: 'Kỷ luật thép, cực kỳ lì lợm ở nhánh thua Bo7',
    signatureFact: 'Thống trị tuyệt đối RPL 2026 và đang tiến sâu ở nhánh thua AIC 2026 sau khi hạ BOOM Esports 4–1.',
  },
  {
    id: 'fs',
    tag: 'FS',
    name: 'FULL SENSE',
    league: 'RPL',
    region: 'Thái Lan',
    accent: '#14B8A6',
    titles: ['Vô địch AIC 2025', 'Vô địch RPL Winter 2025'],
    playstyle: 'Kiểm soát tầm nhìn chặt chẽ & xoay chuyển đội hình linh hoạt',
    signatureFact: 'Nhà đương kim vô địch AIC 2025 với sự dẫn dắt xuất sắc của FMVP Noar.',
  },
  {
    id: 'bac',
    tag: 'BAC',
    name: 'Bacon Time',
    league: 'RPL',
    region: 'Thái Lan',
    accent: '#38BDF8',
    titles: ['Vô địch AIC 2024', 'Vô địch APL 2022', 'Á quân APL 2026'],
    playstyle: 'Lăn cầu tuyết nghẹt thở & phối hợp đồng đội chuẩn xác',
    signatureFact: 'Đội tuyển giàu fan bậc nhất Thái Lan và sở hữu cả hai danh hiệu quốc tế lớn AIC & APL.',
  },
  {
    id: 'tln',
    tag: 'TLN',
    name: 'Talon Esports (2020–2025)',
    league: 'RPL',
    region: 'Thái Lan',
    accent: '#F43F5E',
    titles: ['Vô địch AIC 2023', 'Vô địch AWC 2021', '3 lần vô địch RPL'],
    playstyle: 'Biến hóa chiến thuật & bản lĩnh chung kết Bo7',
    signatureFact: 'Thế lực huyền thoại của RPL trước khi chuyển giao đội hình sang Tenacity đầu năm 2026.',
  },
  {
    id: 'ea',
    tag: 'EA',
    name: 'eArena',
    league: 'RPL',
    region: 'Thái Lan',
    accent: '#EC4899',
    titles: ['Vô địch RPL Summer 2025', 'Á quân APL 2025'],
    playstyle: 'Giao tranh trực diện & bắt lẻ cực kỳ sắc bén',
    signatureFact: 'Ngựa ô vươn mình thành thế lực lớn của Thái Lan từ mùa giải 2025.',
  },
  {
    id: 'dcg',
    tag: 'DCG',
    name: 'Deep Cross Gaming',
    league: 'GCS',
    region: 'Đài Bắc Trung Hoa',
    accent: '#A78BFA',
    titles: ['Vô địch APL 2026', 'Vô địch GCS Spring 2026'],
    playstyle: 'Macro tinh quái, tối ưu tài nguyên và giao tranh tổng sắc lạnh',
    signatureFact: 'Chủ nhân chức vô địch APL 2026 cùng ngôi sao FMVP Xcen.',
  },
  {
    id: 'fw',
    tag: 'FW',
    name: 'Flash Wolves',
    league: 'GCS',
    region: 'Đài Bắc Trung Hoa',
    accent: '#60A5FA',
    titles: ['Vô địch APL 2025 & APL 2020', 'Á quân AIC 2025', 'Vô địch GCS 2025'],
    playstyle: 'Tốc độ cao, chủ động ép giao tranh và đánh nửa trên mạnh mẽ',
    signatureFact: 'Đội tuyển đầu tiên trong lịch sử Liên Quân Mobile 2 lần nâng cúp APL.',
  },
  {
    id: 'ank',
    tag: 'ANK',
    name: 'ANK Gaming',
    league: 'GCS',
    region: 'Đài Bắc Trung Hoa',
    accent: '#10B981',
    titles: ['Chung Kết Nhánh Thắng AIC 2026', 'Top đầu GCS 2026'],
    playstyle: 'Sáng tạo trong khâu Ban/Pick & giao tranh mục tiêu chuẩn xác',
    signatureFact: 'Đại diện xuất sắc nhất của GCS tại AIC 2026, đang đứng trước cơ hội lớn giành cúp vô địch.',
  },
  {
    id: 'ten',
    tag: 'TEN',
    name: 'Tenacity',
    league: 'RPL',
    region: 'Thái Lan',
    accent: '#22D3EE',
    titles: ['Top 4 AIC 2026', 'Kế thừa đội hình Talon (từ 01/2026)'],
    playstyle: 'Bản lĩnh ván 7, xoay chuyển đội hình cực kỳ biến hóa',
    signatureFact: 'Đội tuyển Thái Lan kế thừa nòng cốt Talon (Erez, NTNz, Difoxn, SRY), loại ĐKVĐ FULL SENSE 4–3 tại AIC 2026.',
  },
  {
    id: 'bmg',
    tag: 'BMG',
    name: 'BanMei Gaming',
    league: 'GCS',
    region: 'Đài Bắc Trung Hoa',
    accent: '#34D399',
    titles: ['Vô địch APL 2024', 'Á quân AIC 2024'],
    playstyle: 'Kiểm soát tài nguyên chặt chẽ & đánh giao tranh khoa học',
    signatureFact: 'Đội tuyển mở màn chuỗi 3 chức vô địch APL liên tiếp cho khu vực GCS.',
  },
  {
    id: 'hka',
    tag: 'HKA',
    name: 'Hong Kong Attitude',
    league: 'GCS',
    region: 'Đài Bắc Trung Hoa',
    accent: '#FB923C',
    titles: ['3 lần vô địch GCS', 'Top 8 Playoffs AIC 2026'],
    playstyle: 'Kỷ luật chiến thuật & kiểm soát mục tiêu lớn chắc chắn',
    signatureFact: 'Đại diện kỳ cựu của GCS vượt qua vòng Swiss AIC 2026 với thành tích 3–1.',
  },
  {
    id: 'one',
    tag: 'ONE',
    name: 'ONE Team',
    league: 'GCS',
    region: 'Đài Bắc Trung Hoa',
    accent: '#FB7185',
    titles: ['2 lần vô địch GCS', 'Á quân AIC 2022', 'Top 8 Playoffs AIC 2026'],
    playstyle: 'Đánh cánh mạnh & giao tranh quyết đoán ở giai đoạn giữa trận',
    signatureFact: 'Xuất sắc hạ Flash Wolves 3–2 ở vòng 5 Swiss Stage để tiến vào Playoffs AIC 2026.',
  },
  {
    id: 'smg',
    tag: 'SMG',
    name: 'SMG Team (2017–2018)',
    league: 'GCS',
    region: 'Đài Bắc Trung Hoa',
    accent: '#34D399',
    titles: ['Vô địch AIC 2017 (Kỳ đầu tiên)', 'Vô địch GCS Summer 2017'],
    playstyle: 'Kiểm soát sắc bén & kỹ năng cá nhân vượt trội thời kỳ sơ khai',
    signatureFact: 'Still Moving Under Gunfire — nhà vua quốc tế đầu tiên trong lịch sử AIC.',
  },
  {
    id: 'jt',
    tag: 'JT',
    name: 'J Team (2018)',
    league: 'GCS',
    region: 'Đài Bắc Trung Hoa',
    accent: '#10B981',
    titles: ['Vô địch AIC 2018 (4–0 FL)', 'Vô địch GCS Spring & Summer 2018'],
    playstyle: 'Giao tranh tổng hủy diệt với hạt nhân Neil – Yuzon – Star',
    signatureFact: 'Thiết lập kỷ nguyên thống trị GCS 2017–2018 trước khi nòng cốt chuyển sang MAD Team.',
  },
  {
    id: 'mad',
    tag: 'MAD',
    name: 'MAD Team (2019–2022)',
    league: 'GCS',
    region: 'Đài Bắc Trung Hoa',
    accent: '#10B981',
    titles: ['Vô địch AIC 2020', 'Á quân AWC 2019', 'Vô địch GCS 2019 & 2020'],
    playstyle: 'Lì lợm ở nhánh thua & giao tranh kéo dài bản lĩnh',
    signatureFact: 'Kỳ phùng địch thủ kinh điển của Team Flash và Saigon Phantom giai đoạn 2019–2020.',
  },
  {
    id: 'kg',
    tag: 'KG',
    name: 'Kagendra',
    league: 'ASL',
    region: 'Indonesia',
    accent: '#F59E0B',
    titles: ['Nhiều lần vô địch ASL (2023–2026)'],
    playstyle: 'Táo bạo, không ngại giao tranh và thường có các bài dị',
    signatureFact: 'Lá cờ đầu của Esports Liên Quân Mobile Indonesia trên đấu trường quốc tế.',
  },
];

export const SEASON_ROADMAP: SeasonPhase[] = [
  {
    quarter: 'Q1 – Q2',
    period: 'Tháng 2 – Tháng 5',
    title: 'Giải Quốc Nội Mùa Xuân',
    tierLabel: 'Vòng loại khu vực',
    leagues: ['AOG Xuân', 'RPL Summer', 'GCS Spring', 'ASL Spring'],
    description:
      '4 khu vực lớn khởi tranh tìm kiếm nhà vô địch quốc nội và xác định các hạt giống mạnh nhất giành vé tham dự APL.',
    isMajor: false,
  },
  {
    quarter: 'Q2 – Q3',
    period: 'Tháng 6 – Tháng 7',
    title: 'APL — Arena of Valor Premier League',
    tierLabel: 'Đại giải Quốc Tế #1',
    leagues: ['16 Đội Tuyển', 'Swiss Stage', 'Playoffs Bo7'],
    description:
      'Cuộc hội ngộ giữa năm của những nhà vô địch Mùa Xuân. Năm 2026 chứng kiến Deep Cross Gaming (GCS) đăng quang thuyết phục.',
    isMajor: true,
  },
  {
    quarter: 'Q3 – Q4',
    period: 'Tháng 8 – Tháng 10',
    title: 'Giải Quốc Nội Mùa Đông',
    tierLabel: 'Vòng loại khu vực',
    leagues: ['AOG Đông', 'RPL Winter', 'GCS Summer', 'ASL Winter'],
    description:
      'Giai đoạn nước rút kỷ niệm 10 năm Liên Quân Mobile (2026) để tìm ra tân vương quốc nội và tấm vé vàng dự AIC.',
    isMajor: false,
  },
  {
    quarter: 'Q4',
    period: 'Tháng 11 – Tháng 12',
    title: 'AIC — International Championship',
    tierLabel: 'Đại giải Quốc Tế #2',
    leagues: ['AIC 2026: 03–27/12', 'Global Ban-Pick', 'Top 4 Playoffs'],
    description:
      'Sân khấu danh giá nhất khép lại năm thi đấu Liên Quân Mobile. AIC 2026 đang bước vào tuần lễ Chung Kết cuối tháng 12.',
    isMajor: true,
  },
];

export const GLOBAL_BAN_PICK_RULES = [
  {
    step: '01',
    title: 'Không lặp lại tướng đã dùng',
    desc: 'Trong một loạt Bo5 hoặc Bo7, mỗi vị tướng mà một đội đã chọn ở các ván trước sẽ bị khóa và không được chọn lại ở các ván tiếp theo (tính riêng cho từng đội).',
  },
  {
    step: '02',
    title: 'Thử thách bể tướng & Ban/Pick',
    desc: 'Ở ván 6 của loạt Bo7, mỗi đội đã sử dụng tới 25 vị tướng khác nhau. Điều này buộc HLV và tuyển thủ phải có bể tướng cực sâu và chuẩn bị hàng loạt giáo án chiến thuật.',
  },
  {
    step: '03',
    title: 'Ván 7 quyết định — Mở khóa toàn bộ',
    desc: 'Khi loạt Bo7 chạm tới ván 7 định mệnh (như trận Tenacity 4–3 FULL SENSE tại AIC 2026), toàn bộ tướng đã dùng trước đó được mở khóa trở lại để hai đội tung ra đội hình mạnh nhất.',
  },
];
