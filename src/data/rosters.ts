export interface RosterPlayer {
  role: 'Caesar' | 'Rừng' | 'Mid' | 'Xạ thủ' | 'Trợ thủ' | 'Dự bị';
  ign: string;
}

export interface TeamSeasonRoster {
  season: string;
  achievement?: string;
  coach?: string;
  players: RosterPlayer[];
}

/** Đội hình chuẩn đối chiếu từ Liquipedia Arena of Valor & Cao Thủ Liên Quân */
export const TEAM_ROSTERS: Record<string, TeamSeasonRoster[]> = {
  FPL: [
    {
      season: 'AIC 2026 & ĐTDV Đông 2026',
      achievement: 'Vô địch ĐTDV Đông 2026 · Chung Kết Nhánh Thắng AIC 2026',
      coach: 'Han (HLV trưởng) · Chu (Trợ lý)',
      players: [
        { role: 'Caesar', ign: 'Vịt (Đội trưởng)' },
        { role: 'Rừng', ign: 'ThànhDuy' },
        { role: 'Mid', ign: 'Sleepy' },
        { role: 'Xạ thủ', ign: 'Sindhu' },
        { role: 'Trợ thủ', ign: 'ThếKhang' },
      ],
    },
    {
      season: 'APL 2026 (Hạng 3)',
      achievement: 'Hạng 3 APL 2026 (chỉ thua Bacon Time 3–4 ở CK Nhánh Thua)',
      coach: 'Han',
      players: [
        { role: 'Caesar', ign: 'Vịt' },
        { role: 'Rừng', ign: 'Oguu (Đội trưởng)' },
        { role: 'Mid', ign: 'Sleepy' },
        { role: 'Xạ thủ', ign: 'ThànhDuy' },
        { role: 'Trợ thủ', ign: 'ThếKhang' },
      ],
    },
  ],
  BME: [
    {
      season: 'AIC 2026 & ĐTDV Đông 2026',
      achievement: 'Á quân ĐTDV Đông 2026 · Top 6 AIC 2026',
      coach: 'Davi (MapleSnow)',
      players: [
        { role: 'Caesar', ign: 'VinhHoang (TinSr)' },
        { role: 'Rừng', ign: 'Anne (Đội trưởng)' },
        { role: 'Mid', ign: 'Failure' },
        { role: 'Xạ thủ', ign: 'ĐứcTiệp' },
        { role: 'Trợ thủ', ign: 'Tama' },
      ],
    },
  ],
  BOX: [
    {
      season: 'AIC 2026 & ĐTDV Đông 2026',
      achievement: 'Hạng 4 ĐTDV Đông 2026 · Swiss Stage AIC 2026',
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
      achievement: 'Hạng 3 ĐTDV Xuân 2025 · APL 2025',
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
      season: 'APL 2026 & ĐTDV 2026',
      achievement: 'Top 4 ĐTDV Xuân 2026 · APL 2026',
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
      achievement: 'Top 8 Playoffs AIC 2026 · Á quân GCS Summer 2025',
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
      season: '2025 – 2026 (AIC 2026)',
      achievement: 'Top 8 Playoffs AIC 2026 · Top 3 GCS 2025',
      players: [
        { role: 'Caesar', ign: 'Leduo' },
        { role: 'Rừng', ign: 'TLin' },
        { role: 'Mid', ign: 'Tura' },
        { role: 'Xạ thủ', ign: 'Wuliu / YouLun' },
        { role: 'Trợ thủ', ign: 'Junnn' },
      ],
    },
  ],
  FL: [
    {
      season: 'APL 2026 & AIC 2025 (FPT x Flash)',
      achievement: 'Vô địch ĐTDV Đông 2025 & Xuân 2026 · Top 6 APL 2026',
      coach: 'Tony (HLV trưởng) · Minju (Phân tích)',
      players: [
        { role: 'Caesar', ign: 'HuyHoàng' },
        { role: 'Rừng', ign: 'Gray' },
        { role: 'Mid', ign: 'Maris (Đội trưởng)' },
        { role: 'Xạ thủ', ign: 'BéTrọc' },
        { role: 'Trợ thủ', ign: 'Yutan' },
      ],
    },
    {
      season: '2021 (ĐTDV Xuân 2021)',
      achievement: 'Vô địch ĐTDV Mùa Xuân 2021 (4–0 SGP)',
      coach: 'Đạt Kòii',
      players: [
        { role: 'Caesar', ign: 'Gấu' },
        { role: 'Rừng', ign: 'ADC / Gray' },
        { role: 'Mid', ign: 'XB' },
        { role: 'Xạ thủ', ign: 'Daim' },
        { role: 'Trợ thủ', ign: 'ProE' },
      ],
    },
    {
      season: '2019 (Grand Slam)',
      achievement: 'Cú ăn 4 lịch sử: ĐTDV Xuân/Đông, AWC & AIC 2019',
      coach: 'Harvin',
      players: [
        { role: 'Caesar', ign: 'Gấu' },
        { role: 'Rừng', ign: 'ADC (FMVP AWC 2019)' },
        { role: 'Mid', ign: 'XB (FMVP AIC 2019)' },
        { role: 'Xạ thủ', ign: 'Elly / Đạt Kòii' },
        { role: 'Trợ thủ', ign: 'ProE' },
      ],
    },
  ],
  SGP: [
    {
      season: 'AIC 2026',
      achievement: 'Hạng 3 ĐTDV Đông 2026 · Swiss Stage AIC 2026',
      coach: 'F1 (FirstOne) · Dép (Zeref)',
      players: [
        { role: 'Caesar', ign: 'Nolan' },
        { role: 'Rừng', ign: '23xJuly' },
        { role: 'Mid', ign: 'Fish (Cá · Đội trưởng)' },
        { role: 'Xạ thủ', ign: 'Shin' },
        { role: 'Trợ thủ', ign: 'Khoa' },
      ],
    },
    {
      season: 'APL 2026',
      achievement: 'Á quân ĐTDV Xuân 2026 · Top 8 Playoffs APL 2026',
      coach: 'Turtle (GTurtle)',
      players: [
        { role: 'Caesar', ign: 'Nolan' },
        { role: 'Rừng', ign: 'Yuu' },
        { role: 'Mid', ign: 'Fish (Đội trưởng)' },
        { role: 'Xạ thủ', ign: 'Shin' },
        { role: 'Trợ thủ', ign: 'Khoa' },
      ],
    },
    {
      season: 'AIC 2025',
      achievement: 'Á quân ĐTDV Đông 2025 · AIC 2025',
      players: [
        { role: 'Caesar', ign: 'Khoa' },
        { role: 'Rừng', ign: 'Bângg (Lai Bâng)' },
        { role: 'Mid', ign: 'Fish' },
        { role: 'Xạ thủ', ign: 'Yiwei' },
        { role: 'Trợ thủ', ign: 'Chip' },
      ],
    },
    {
      season: 'APL 2025',
      achievement: 'Top 6 Playoffs APL 2025',
      players: [
        { role: 'Caesar', ign: 'Kuga' },
        { role: 'Rừng', ign: 'Bângg (Lai Bâng)' },
        { role: 'Mid', ign: 'Fish' },
        { role: 'Xạ thủ', ign: 'Phoenix' },
        { role: 'Trợ thủ', ign: 'Khoa' },
      ],
    },
    {
      season: '2023 (Vô địch APL)',
      achievement: 'Vô địch APL 2023 (FMVP: Lai Bâng) & ĐTDV 2023',
      coach: 'Titan',
      players: [
        { role: 'Caesar', ign: 'Jiro' },
        { role: 'Rừng', ign: 'Lai Bâng (FMVP)' },
        { role: 'Mid', ign: 'Fish' },
        { role: 'Xạ thủ', ign: 'Red' },
        { role: 'Trợ thủ', ign: 'Khoa' },
      ],
    },
  ],
  VGM: [
    {
      season: 'AIC 2025 (One Star Esports)',
      achievement: 'Top Playoffs ĐTDV & AIC 2025',
      players: [
        { role: 'Caesar', ign: 'BirdLB' },
        { role: 'Rừng', ign: 'Stark' },
        { role: 'Mid', ign: 'Zet' },
        { role: 'Xạ thủ', ign: 'Sea' },
        { role: 'Trợ thủ', ign: 'Karl / Phuscc' },
      ],
    },
    {
      season: '2022 (Vô địch AIC)',
      achievement: 'Vô địch AIC 2022 ($2M · FMVP: Maris)',
      coach: 'NoFear',
      players: [
        { role: 'Caesar', ign: 'BirdLB' },
        { role: 'Rừng', ign: 'QuangHai' },
        { role: 'Mid', ign: 'Maris (FMVP)' },
        { role: 'Xạ thủ', ign: 'HoàngTĐ' },
        { role: 'Trợ thủ', ign: 'Han (Đội trưởng)' },
      ],
    },
  ],
  BRU: [
    {
      season: '2026 (APL & AIC 2026)',
      achievement: 'Vô địch RPL Summer & Winter 2026 · Top 4 AIC 2026',
      coach: 'TaoX · Mistgunz',
      players: [
        { role: 'Caesar', ign: 'Littleboyz' },
        { role: 'Rừng', ign: 'AlmondP' },
        { role: 'Mid', ign: 'NuNu' },
        { role: 'Xạ thủ', ign: 'Ligky (Đội trưởng)' },
        { role: 'Trợ thủ', ign: 'Deawwy (Sub: Summer)' },
      ],
    },
    {
      season: '2025 (APL & AIC 2025)',
      achievement: 'Hạng 3 APL 2025 · AIC 2025',
      players: [
        { role: 'Caesar', ign: 'Littleboyz' },
        { role: 'Rừng', ign: 'Kanashi / PogPog' },
        { role: 'Mid', ign: 'NuNu' },
        { role: 'Xạ thủ', ign: 'Ligky' },
        { role: 'Trợ thủ', ign: 'Deawwy' },
      ],
    },
    {
      season: '2021 (Vô địch AIC)',
      achievement: 'Vô địch AIC 2021 (4–3 VGM · FMVP: NuNu)',
      players: [
        { role: 'Caesar', ign: 'Overfly' },
        { role: 'Rừng', ign: 'F1 (FirstOne)' },
        { role: 'Mid', ign: 'NuNu (FMVP)' },
        { role: 'Xạ thủ', ign: 'Difoxn' },
        { role: 'Trợ thủ', ign: 'KSSA' },
      ],
    },
  ],
  FS: [
    {
      season: '2025 – 2026 (Vô địch AIC 2025)',
      achievement: 'Vô địch RPL Winter 2025 & AIC 2025 (FMVP: Noar) · Top 6 AIC 2026',
      coach: 'Lycan · VanExcel',
      players: [
        { role: 'Caesar', ign: 'AshEarth (Đội trưởng)' },
        { role: 'Rừng', ign: 'Overone' },
        { role: 'Mid', ign: 'Agetsive' },
        { role: 'Xạ thủ', ign: 'Sharkz' },
        { role: 'Trợ thủ', ign: 'NOARje (Noar · FMVP)' },
      ],
    },
  ],
  TEN: [
    {
      season: 'AIC 2026 (Kế thừa Talon)',
      achievement: 'Top 4 AIC 2026 (hạ ĐKVĐ FULL SENSE 4–3)',
      coach: 'Goru · Lee',
      players: [
        { role: 'Caesar', ign: 'SRY (Sub: NTNz)' },
        { role: 'Rừng', ign: 'Erez (Sub: PogPog)' },
        { role: 'Mid', ign: 'Fakeplayz' },
        { role: 'Xạ thủ', ign: 'MOOP' },
        { role: 'Trợ thủ', ign: 'Difoxn (Đội trưởng)' },
      ],
    },
  ],
  TLN: [
    {
      season: 'APL 2025',
      achievement: 'Mùa giải cuối trước khi chuyển giao sang Tenacity (01/2026)',
      players: [
        { role: 'Caesar', ign: 'NTNz' },
        { role: 'Rừng', ign: 'AlmondP' },
        { role: 'Mid', ign: 'IpodPro' },
        { role: 'Xạ thủ', ign: 'KrataiA' },
        { role: 'Trợ thủ', ign: 'Difoxn' },
      ],
    },
    {
      season: '2023 (Vô địch AIC)',
      achievement: 'Vô địch RPL Winter 2023 & AIC 2023 (FMVP: Erez)',
      players: [
        { role: 'Caesar', ign: 'NTNz' },
        { role: 'Rừng', ign: 'PogPog' },
        { role: 'Mid', ign: 'IpodPro' },
        { role: 'Xạ thủ', ign: 'Erez (FMVP)' },
        { role: 'Trợ thủ', ign: 'Difoxn' },
      ],
    },
    {
      season: '2021 (Vô địch AWC)',
      achievement: 'Vô địch AWC 2021 bất bại (4–3 MOP · FMVP: Erez)',
      players: [
        { role: 'Caesar', ign: 'NTNz' },
        { role: 'Rừng', ign: 'MOOP / Happy' },
        { role: 'Mid', ign: 'IpodPro' },
        { role: 'Xạ thủ', ign: 'Erez (FMVP)' },
        { role: 'Trợ thủ', ign: 'Tony' },
      ],
    },
  ],
  BAC: [
    {
      season: '2025 – 2026 (APL 2026)',
      achievement: 'Á quân APL 2026 (2–4 DCG)',
      players: [
        { role: 'Caesar', ign: 'MarkKy' },
        { role: 'Rừng', ign: 'Bonus / Erez' },
        { role: 'Mid', ign: 'Kimsensei' },
        { role: 'Xạ thủ', ign: 'Opar / Erez' },
        { role: 'Trợ thủ', ign: 'TaoX' },
      ],
    },
    {
      season: 'APL 2025',
      achievement: 'Swiss Stage APL 2025',
      players: [
        { role: 'Caesar', ign: 'MarkKy' },
        { role: 'Rừng', ign: 'Myra' },
        { role: 'Mid', ign: 'Kimsensei' },
        { role: 'Xạ thủ', ign: 'Erez' },
        { role: 'Trợ thủ', ign: 'TaoX' },
      ],
    },
    {
      season: '2024 (Vô địch AIC)',
      achievement: 'Vô địch AIC 2024 (4–0 BMG · FMVP: Erez)',
      players: [
        { role: 'Caesar', ign: 'MarkKy' },
        { role: 'Rừng', ign: 'AlmondP' },
        { role: 'Mid', ign: 'Kimsensei' },
        { role: 'Xạ thủ', ign: 'Erez (FMVP)' },
        { role: 'Trợ thủ', ign: 'TaoX' },
      ],
    },
    {
      season: '2017 – 2018 (Monori Bacon)',
      achievement: 'Vô địch TOG 2017 & RPL Season 1 (2018) · Á quân AWC 2018',
      players: [
        { role: 'Caesar', ign: 'Cherie' },
        { role: 'Rừng', ign: '007x' },
        { role: 'Mid', ign: 'MeMarkz' },
        { role: 'Xạ thủ', ign: 'JameCo' },
        { role: 'Trợ thủ', ign: 'Moss / Remix' },
      ],
    },
  ],
  EA: [
    {
      season: 'AIC 2026',
      achievement: 'Hạng 3 RPL Winter 2026 · Swiss Stage AIC 2026',
      coach: 'TNK',
      players: [
        { role: 'Caesar', ign: 'JKP (Jakkapat)' },
        { role: 'Rừng', ign: 'NBank (Đội trưởng)' },
        { role: 'Mid', ign: 'JDai' },
        { role: 'Xạ thủ', ign: 'Negan' },
        { role: 'Trợ thủ', ign: 'PJ' },
      ],
    },
    {
      season: 'APL 2025 (Á quân)',
      achievement: 'Vô địch RPL Summer 2025 · Á quân APL 2025',
      players: [
        { role: 'Caesar', ign: 'SRY' },
        { role: 'Rừng', ign: 'NBank' },
        { role: 'Mid', ign: 'QQ' },
        { role: 'Xạ thủ', ign: 'Negan' },
        { role: 'Trợ thủ', ign: 'Pichu' },
      ],
    },
  ],
  DCG: [
    {
      season: '2026 (Vô địch APL 2026)',
      achievement: 'Vô địch GCS Spring 2026 & APL 2026 (FMVP: Xcen)',
      coach: 'Hanzo · Liang',
      players: [
        { role: 'Caesar', ign: 'Weiyu' },
        { role: 'Rừng', ign: 'Xcen (Đội trưởng · FMVP)' },
        { role: 'Mid', ign: 'XinChen' },
        { role: 'Xạ thủ', ign: 'YouLun' },
        { role: 'Trợ thủ', ign: 'Yaooo' },
      ],
    },
    {
      season: '2025 (APL & AIC 2025)',
      achievement: 'Top 8 Playoffs APL 2025 · AIC 2025',
      players: [
        { role: 'Caesar', ign: 'Dong' },
        { role: 'Rừng', ign: 'Xcen' },
        { role: 'Mid', ign: 'XinChen / LunLun' },
        { role: 'Xạ thủ', ign: 'DK' },
        { role: 'Trợ thủ', ign: 'BaiYa' },
      ],
    },
  ],
  FW: [
    {
      season: '2025 – 2026 (WANIN FW)',
      achievement: 'Vô địch APL 2025 (FMVP: NaiLiu) · Á quân AIC 2025',
      coach: 'Linkou',
      players: [
        { role: 'Caesar', ign: 'NaiLiu (Sub: Kawhi)' },
        { role: 'Rừng', ign: 'Zhan' },
        { role: 'Mid', ign: 'Zhenzhe' },
        { role: 'Xạ thủ', ign: 'YuXiang (Đội trưởng)' },
        { role: 'Trợ thủ', ign: 'WeiZ' },
      ],
    },
    {
      season: '2020 (Vô địch APL)',
      achievement: 'Nhà vô địch APL đầu tiên (FMVP: Heroes)',
      players: [
        { role: 'Caesar', ign: 'Heroes (FMVP)' },
        { role: 'Rừng', ign: 'Kato' },
        { role: 'Mid', ign: 'XiXi' },
        { role: 'Xạ thủ', ign: 'GaDuo' },
        { role: 'Trợ thủ', ign: 'Gua' },
      ],
    },
  ],
  ANK: [
    {
      season: '2026 (APL & AIC 2026)',
      achievement: 'Vô địch GCS Summer 2026 · Hạng 4 APL 2026 · CK Nhánh Thắng AIC 2026',
      coach: 'Alan',
      players: [
        { role: 'Caesar', ign: 'WeiT' },
        { role: 'Rừng', ign: 'LiTing (Đội trưởng)' },
        { role: 'Mid', ign: 'Long' },
        { role: 'Xạ thủ', ign: 'GuoGuy (Sub: BUU)' },
        { role: 'Trợ thủ', ign: 'Tao' },
      ],
    },
    {
      season: 'APL 2025 (Hạng 4)',
      achievement: 'Top 4 APL 2025',
      players: [
        { role: 'Caesar', ign: 'Tao' },
        { role: 'Rừng', ign: 'LiTing' },
        { role: 'Mid', ign: 'Hanzo' },
        { role: 'Xạ thủ', ign: 'Zirui' },
        { role: 'Trợ thủ', ign: 'Pika' },
      ],
    },
  ],
  BMG: [
    {
      season: 'APL 2026',
      achievement: 'Top 4 GCS Spring 2026 · APL & AIC 2026',
      coach: 'Ting',
      players: [
        { role: 'Caesar', ign: 'Leduo' },
        { role: 'Rừng', ign: 'Yanyan' },
        { role: 'Mid', ign: 'Wanyi' },
        { role: 'Xạ thủ', ign: 'Kai' },
        { role: 'Trợ thủ', ign: 'Neil (Đội trưởng)' },
      ],
    },
    {
      season: '2024 – 2025 (Vô địch APL 2024)',
      achievement: 'Vô địch GCS Spring 2024 & APL 2024 (FMVP: Yanyan) · Á quân AIC 2024',
      players: [
        { role: 'Caesar', ign: 'Kawhi' },
        { role: 'Rừng', ign: 'Yanyan (FMVP)' },
        { role: 'Mid', ign: 'Neil' },
        { role: 'Xạ thủ', ign: 'Kai' },
        { role: 'Trợ thủ', ign: 'Junnn / DerN' },
      ],
    },
  ],
  SMG: [
    {
      season: '2017 (Nhà vua AIC đầu tiên)',
      achievement: 'Vô địch GCS Summer 2017 & AIC 2017 (4–1 GameTV)',
      players: [
        { role: 'Caesar', ign: 'Liang' },
        { role: 'Rừng', ign: 'ChiChi (FMVP)' },
        { role: 'Mid', ign: 'Hanzo' },
        { role: 'Xạ thủ', ign: 'Sirenia' },
        { role: 'Trợ thủ', ign: 'Genji / Lulala' },
      ],
    },
  ],
  JT: [
    {
      season: '2018 (Vô địch AIC)',
      achievement: 'Vô địch GCS Spring 2018 & AIC 2018 (4–0 FL) · Á quân GCS Summer 2018',
      players: [
        { role: 'Caesar', ign: 'Yuzon' },
        { role: 'Rừng', ign: 'Neil (FMVP)' },
        { role: 'Mid', ign: 'Star' },
        { role: 'Xạ thủ', ign: 'Winds' },
        { role: 'Trợ thủ', ign: 'Benny' },
      ],
    },
  ],
  MAD: [
    {
      season: '2020 (Vô địch AIC)',
      achievement: 'Vô địch GCS Summer 2020 & AIC 2020 (4–2 SGP · FMVP: 03.22)',
      players: [
        { role: 'Caesar', ign: 'Rest' },
        { role: 'Rừng', ign: 'Neil' },
        { role: 'Mid', ign: 'Star' },
        { role: 'Xạ thủ', ign: '03.22 (FMVP)' },
        { role: 'Trợ thủ', ign: 'KuKu' },
      ],
    },
  ],
  GTV: [
    {
      season: '2017 (Á quân AIC 2017 & Vô địch ĐTDV Đông 2017)',
      achievement: 'Vô địch ĐTDV Mùa Đông 2017 (4–3 ProArmy) · Á quân AIC 2017 tại Seoul',
      players: [
        { role: 'Caesar', ign: 'PS Man (Đội trưởng)' },
        { role: 'Rừng', ign: 'Bé Chanh' },
        { role: 'Mid', ign: 'XB' },
        { role: 'Xạ thủ', ign: 'Henry / Matoong' },
        { role: 'Trợ thủ', ign: 'ProE' },
      ],
    },
  ],
  AHQ: [
    {
      season: '2018 (Vô địch AWC 2018 & GCS Summer 2018)',
      achievement: 'Vô địch AWC 2018 tại Los Angeles (MVP: Rush) · Vô địch GCS Summer 2018 (FMVP: HAK)',
      coach: 'Rainer',
      players: [
        { role: 'Caesar', ign: 'Sun' },
        { role: 'Rừng', ign: 'Rush (MVP AWC 2018)' },
        { role: 'Mid', ign: 'HAK (FMVP GCS Summer 2018)' },
        { role: 'Xạ thủ', ign: 'Chaser' },
        { role: 'Trợ thủ', ign: 'JJak' },
      ],
    },
  ],
  BRO: [
    {
      season: '2022 – 2023 (2 lần liên tiếp vô địch GCS)',
      achievement: 'Vô địch GCS Summer 2022 (FMVP: Xin) & GCS Spring 2023 (FMVP: TLin)',
      players: [
        { role: 'Caesar', ign: 'Pika' },
        { role: 'Rừng', ign: 'TLin (FMVP Spring 2023)' },
        { role: 'Mid', ign: 'Xin (FMVP Summer 2022)' },
        { role: 'Xạ thủ', ign: 'Zirui' },
        { role: 'Trợ thủ', ign: 'T1' },
      ],
    },
  ],
  EVOS: [
    {
      season: '2018 – 2020 (4 lần vô địch ASL liên tiếp)',
      achievement: 'Vô địch ASL Season 1, 2, 3, 4 · Đại diện Indonesia tại AWC 2018 & AIC 2019',
      players: [
        { role: 'Caesar', ign: 'WyvorZ' },
        { role: 'Rừng', ign: 'Wiraww' },
        { role: 'Mid', ign: 'Ahmad' },
        { role: 'Xạ thủ', ign: 'Hanss' },
        { role: 'Trợ thủ', ign: 'Carraway' },
      ],
    },
  ],
  KG: [
    {
      season: '2023 – 2025',
      achievement: 'Vô địch ASL Spring 2023 & Spring 2024 · Đại diện Indonesia tại APL & AIC',
      players: [
        { role: 'Caesar', ign: 'Hanss' },
        { role: 'Rừng', ign: 'Wiraww' },
        { role: 'Mid', ign: 'Senko' },
        { role: 'Xạ thủ', ign: 'Enyx' },
        { role: 'Trợ thủ', ign: 'Muhfers' },
      ],
    },
  ],
};
