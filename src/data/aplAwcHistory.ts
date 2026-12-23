export interface MajorHistoryChapter {
  year: number;
  title: string;
  subtitle: string;
  matchup: string;
  champion: string;
  championCode: string;
  region: 'GCS' | 'AOG' | 'RPL' | 'KR';
  score: string;
  fmvp: string;
  fmvpSkin?: string;
  image: string;
  casterQuote: string;
  story: string[];
}

export interface MajorHistoryMeta {
  code: 'APL' | 'AWC';
  seriesTag: string;
  headline: string;
  yearsSpan: string;
  intro: string;
}

export const APL_HISTORY_META: MajorHistoryMeta = {
  code: 'APL',
  seriesTag: 'APL HISTORY · 6 MÙA GIẢI QUỐC TẾ GIỮA NĂM',
  headline: '6 Nhà Vô Địch Trong Lịch Sử APL',
  yearsSpan: '2020 – 2026',
  intro:
    'Ra đời năm 2020 giữa đại dịch COVID-19 để thay thế AWC, Arena of Valor Premier League (APL) nhanh chóng trở thành đại giải quốc tế giữa năm danh giá bậc nhất. Từ cú ngược dòng ván 7 của Flash Wolves 2020, màn phá dớp của Saigon Phantom 2023 đến cú hat-trick thống trị của GCS (2024–2026), mỗi mùa APL đều khắc ghi những khoảnh khắc bất tử.',
};

export const APL_HISTORY_CHAPTERS: MajorHistoryChapter[] = [
  {
    year: 2020,
    title: 'Flash Wolves vs Buriram United — Khai Sinh Vương Triều APL',
    subtitle: 'Chung Kết APL 2020 · Online Quốc Tế · $350,000',
    matchup: 'Flash Wolves 4 – 3 Buriram United Esports',
    champion: 'Flash Wolves',
    championCode: 'FW',
    region: 'GCS',
    score: '4 – 3',
    fmvp: 'Heroes',
    image: `${import.meta.env.BASE_URL}apl-history/apl-2020.jpg`,
    casterQuote:
      '“Ván 7 định mệnh! Flash Wolves không hề nao núng trước sức ép từ Buriram United! Heroes cùng Kato mở giao tranh quá hoàn hảo… Nhà chính nổ tung và Bầy Sói Tia Chớp chính thức trở thành nhà vô địch APL đầu tiên trong lịch sử Liên Quân Mobile!”',
    story: [
      'Diễn ra hoàn toàn trực tuyến trong mùa hè 2020 khi AWC phải tạm hoãn vì dịch COVID-19, APL 2020 quy tụ 14 đội tuyển hàng đầu của AOG, RPL, GCS và ASL.',
      'Trận Chung Kết Tổng giữa Flash Wolves và Buriram United Esports kéo dài tới ván đấu thứ 7 nghẹt thở. Bản lĩnh thép của đường trên Heroes (FMVP) đã giúp đại diện GCS đánh bại ứng viên số 1 Thái Lan 4–3, mở ra trang sử đầu tiên của hệ thống APL.',
    ],
  },
  {
    year: 2022,
    title: 'Bacon Time vs Saigon Phantom — Đỉnh Cao Tại TP.HCM',
    subtitle: 'Chung Kết APL 2022 · TP. Hồ Chí Minh · $1,000,000',
    matchup: 'Bacon Time 4 – 1 Saigon Phantom',
    champion: 'Bacon Time',
    championCode: 'BAC',
    region: 'RPL',
    score: '4 – 1',
    fmvp: 'MarkKy',
    image: `${import.meta.env.BASE_URL}apl-history/apl-2022.jpg`,
    casterQuote:
      '“MarkKy càn lướt không thể ngăn cản! Bacon Time bẻ gãy hoàn toàn hàng phòng ngự của Saigon Phantom ngay tại TP. Hồ Chí Minh! Tỷ số là 4–1 — chiếc cúp APL 2022 cùng 1 triệu USD tiền thưởng chính thức gọi tên nhà vua Thái Lan!”',
    story: [
      'Trở lại sau một năm nhường lịch cho AWC 2021, APL 2022 được tổ chức hoành tráng tại TP. Hồ Chí Minh với tổng giải thưởng kỷ lục 1.000.000 USD.',
      'Bacon Time trình diễn thứ Liên Quân hủy diệt, lăn cầu tuyết chuẩn xác ở mọi giai đoạn. Với phong độ chói sáng của thần đồng đường Caesar MarkKy (FMVP), Bacon Time hạ gục chủ nhà Saigon Phantom 4–1 để mang cúp APL đầu tiên về cho RPL.',
    ],
  },
  {
    year: 2023,
    title: 'Saigon Phantom vs Bacon Time — Phá Dớp Trên Đất Thái',
    subtitle: 'Chung Kết APL 2023 · Bangkok, Thái Lan · $500,000',
    matchup: 'Saigon Phantom 4 – 1 Bacon Time',
    champion: 'Saigon Phantom',
    championCode: 'SGP',
    region: 'AOG',
    score: '4 – 1',
    fmvp: 'Lai Bâng',
    image: `${import.meta.env.BASE_URL}apl-history/apl-2023.jpg`,
    casterQuote:
      '“Lai Bâng lao vào quá rực lửa!! Bacon Time tan vỡ ngay trên sân nhà Bangkok! Không còn nỗi ám ảnh về nhì nữa — Saigon Phantom chính thức bước lên đỉnh cao thế giới với chiến thắng 4–1 không thể thuyết phục hơn tại APL 2023!!”',
    story: [
      'Sau hai lần lỗi hẹn đầy tiếc nuối ở Chung Kết AIC 2020 và APL 2022, Saigon Phantom bước vào APL 2023 tại Bangkok với quyết tâm đòi lại món nợ trước chính Bacon Time.',
      'Từ nhánh thua bùng nổ, Bóng Ma Sài Thành đã tái ngộ kỳ phùng địch thủ và thắng áp đảo 4–1. Đội trưởng Lai Bâng xứng đáng giành danh hiệu Finals MVP, đưa AOG lần đầu tiên chạm tay vào chiếc cúp APL danh giá.',
    ],
  },
  {
    year: 2024,
    title: 'BanMei Gaming vs Buriram United — Kỷ Nguyên Swiss Stage',
    subtitle: 'Chung Kết APL 2024 · Bangkok, Thái Lan · $500,000',
    matchup: 'BanMei Gaming 4 – 1 Buriram United Esports',
    champion: 'BanMei Gaming',
    championCode: 'BMG',
    region: 'GCS',
    score: '4 – 1',
    fmvp: 'Yanyan',
    fmvpSkin: 'Keera - Tigress',
    image: `${import.meta.env.BASE_URL}apl-history/apl-2024.jpg`,
    casterQuote:
      '“Yanyan với con bài Keera xuất quỷ nhập thần! BanMei Gaming kiểm soát tuyệt đối từng mục tiêu lớn trước Buriram United! Sau 4 năm dài chờ đợi, chiếc cúp quốc tế cuối cùng đã trở về với khu vực GCS!”',
    story: [
      'APL 2024 đi vào lịch sử khi lần đầu tiên áp dụng thể thức Swiss Stage 16 đội, tạo ra hàng loạt trận cầu sinh tử ngay từ vòng đầu.',
      'Tân vương GCS Spring 2024 BanMei Gaming đã tạo nên cơn địa chấn khi đánh bại Buriram United Esports 4–1 tại Chung Kết Tổng. Người đi rừng Yanyan đoạt FMVP (sở hữu trang phục Keera - Tigress), chấm dứt 4 năm khát cúp quốc tế của Đài Bắc Trung Hoa.',
    ],
  },
  {
    year: 2025,
    title: 'Flash Wolves vs eArena — Đội Đầu Tiên 2 Lần Vô Địch APL',
    subtitle: 'Chung Kết APL 2025 · BITEC Live Hall, Bangkok · $500,000',
    matchup: 'Flash Wolves 4 – 2 eArena',
    champion: 'Flash Wolves',
    championCode: 'FW',
    region: 'GCS',
    score: '4 – 2',
    fmvp: 'NaiLiu',
    fmvpSkin: "Florentino - Flash Wolves' Heart",
    image: `${import.meta.env.BASE_URL}apl-history/apl-2025.jpg`,
    casterQuote:
      '“1.820 ngày chờ đợi! NaiLiu múa Florentino quá đẳng cấp, xé toạc đội hình eArena ngay tại BITEC Live Hall! Flash Wolves chiến thắng 4–2 và đi vào lịch sử với tư cách đội tuyển đầu tiên 2 lần nâng cao chiếc cúp APL!”',
    story: [
      'Ngày 20/07/2025 tại BITEC Live Hall (Bangkok), Flash Wolves hoàn tất hành trình vĩ đại sau đúng 1.820 ngày kể từ chức vô địch APL 2020.',
      'Hạ gục đại diện chủ nhà eArena 4–2, Bầy Sói Tia Chớp trở thành tổ chức đầu tiên trong lịch sử 2 lần đăng quang APL. Đường trên NaiLiu giành FMVP (trang phục Florentino - Flash Wolves’ Heart), nối gót đàn anh Heroes.',
    ],
  },
  {
    year: 2026,
    title: 'Deep Cross Gaming vs Bacon Time — Cú Hat-Trick Của GCS',
    subtitle: 'Chung Kết APL 2026 · TP. Hồ Chí Minh · $500,000',
    matchup: 'Deep Cross Gaming 4 – 2 Bacon Time',
    champion: 'Deep Cross Gaming',
    championCode: 'DCG',
    region: 'GCS',
    score: '4 – 2',
    fmvp: 'Xcen',
    image: `${import.meta.env.BASE_URL}apl-history/apl-2026.jpg`,
    casterQuote:
      '“Xcen kiểm soát hoàn toàn khu rừng, DCG bóp nghẹt mọi nỗ lực phản kháng của Bacon Time! Tỷ số 4–2 chung cuộc — Deep Cross Gaming đăng quang APL 2026 và hoàn tất cú hat-trick vô địch APL 3 năm liên tiếp cho khu vực GCS!”',
    story: [
      'APL 2026 đánh dấu nhiều cột mốc mới: lần đầu giới thiệu eSports Valor Pass chia sẻ 20% doanh thu cho các đội tuyển và lần đầu có tới 3 đại diện AOG (FL, SGP, FPL) góp mặt ở Playoffs kể từ AIC 2020.',
      'Sau khi lật đổ Flash Wolves ở GCS Spring 2026, Deep Cross Gaming tiếp tục phong độ hủy diệt khi đánh bại Bacon Time 4–2 tại Chung Kết Tổng. Đội trưởng đi rừng Xcen nhận danh hiệu FMVP, khẳng định vị thế thống trị tuyệt đối của GCS tại đấu trường APL.',
    ],
  },
];

export const AWC_HISTORY_META: MajorHistoryMeta = {
  code: 'AWC',
  seriesTag: 'AWC & TOG HISTORY · DI SẢN KHỞI NGUYÊN & CÚP THẾ GIỚI',
  headline: '4 Nhà Vô Địch Di Sản TOG & AWC',
  yearsSpan: '2017 – 2021',
  intro:
    'Từ giải đấu quốc tế đầu tiên trong lịch sử Liên Quân Mobile — Garena Throne of Glory 2017 tại Hà Nội — đến 3 kỳ Arena of Valor World Cup (Los Angeles 2018, Đà Nẵng 2019 và 2021), đây là chương di sản giàu cảm xúc nhất của Esports Liên Quân Mobile.',
};

export const AWC_HISTORY_CHAPTERS: MajorHistoryChapter[] = [
  {
    year: 2017,
    title: 'Monori Bacon vs ahq White — Khởi Nguyên Quốc Tế Tại Hà Nội',
    subtitle: 'Chung Kết Throne of Glory 2017 · Hà Nội · 15–16/07/2017',
    matchup: 'Monori Bacon (TH) 3 – 2 ahq White (TW)',
    champion: 'Monori Bacon',
    championCode: 'BAC',
    region: 'RPL',
    score: '3 – 2',
    fmvp: 'MeMarkz',
    image: `${import.meta.env.BASE_URL}awc-history/tog-2017.svg`,
    casterQuote:
      '“Giải đấu quốc tế đầu tiên trong lịch sử Liên Quân Mobile đã khép lại bằng ván 5 nghẹt thở tại Hà Nội! MeMarkz, Cherie và 007x tỏa sáng đúng lúc — Monori Bacon xuất sắc đánh bại ahq White 3–2 để lên ngôi vô địch Garena Throne of Glory 2017!”',
    story: [
      'Garena Throne of Glory (TOG 2017) diễn ra ngày 15–16/07/2017 tại Hà Nội là giải đấu quốc tế đầu tiên của Liên Quân Mobile, quy tụ 8 đội tuyển mạnh nhất từ 3 khu vực đầu tiên phát hành game là Việt Nam, Thái Lan và Đài Bắc Trung Hoa.',
      'Đội hình huyền thoại của Monori Bacon (Cherie, JameCo, MeMarkz, ReMix, 007x) đã vượt qua vòng bảng bất bại và hạ ahq White 3–2 ở trận Chung Kết kịch tính, đặt viên gạch đầu tiên cho kỷ nguyên Esports quốc tế của AOV.',
    ],
  },
  {
    year: 2018,
    title: 'Hàn Quốc (ahq) vs Thái Lan (IT.City Bacon) — Đêm Hollywood',
    subtitle: 'Chung Kết AWC 2018 · TCL Chinese Theatre, Los Angeles · $550,000',
    matchup: 'Team Korea (ahq) 4 – 3 Team Thailand (IT.City Bacon)',
    champion: 'Team Korea (ahq)',
    championCode: 'AHQ',
    region: 'KR',
    score: '4 – 3',
    fmvp: 'Rush (Overall MVP)',
    image: `${import.meta.env.BASE_URL}awc-history/awc-2018.jpg`,
    casterQuote:
      '“Từ thất bại 0–3 ở Chung Kết Nhánh Thắng, Hàn Quốc đã trở lại đầy ngoạn mục! Rush và HAK tỏa sáng rực rỡ ở ván 7 định mệnh tại Los Angeles! Chức vô địch AWC đầu tiên trong lịch sử gọi tên Đội tuyển Hàn Quốc!”',
    story: [
      'AWC 2018 là kỳ World Cup đầu tiên của Liên Quân Mobile và cũng là giải quốc tế duy nhất tính đến nay được tổ chức bên ngoài châu Á (tại TCL Chinese Theatre, Los Angeles, Mỹ) với 12 đội tuyển đại diện 9 khu vực toàn cầu.',
      'Dù để thua trắng 0–3 trước Thái Lan (IT.City Bacon) ở Chung Kết Nhánh Thắng, đội tuyển Hàn Quốc (nòng cốt ahq: Sun, Rush, HAK, Chaser, JJak) đã quật khởi từ nhánh thua và phục thù 4–3 đầy kịch tính ở Chung Kết Tổng, đưa Rush lên ngôi Overall MVP.',
    ],
  },
  {
    year: 2019,
    title: 'Việt Nam (Team Flash) vs Đài Bắc TH (MAD Team) — Đêm Đà Nẵng Không Ngủ',
    subtitle: 'Chung Kết AWC 2019 · Cung Thể thao Tiên Sơn, Đà Nẵng · $500,000',
    matchup: 'Team Flash (VN) 4 – 3 MAD Team (TW)',
    champion: 'Team Flash (VN)',
    championCode: 'FL',
    region: 'AOG',
    score: '4 – 3',
    fmvp: 'ADC',
    fmvpSkin: 'Nakroth - Mecha Templar',
    image: `${import.meta.env.BASE_URL}awc-history/awc-2019.jpg`,
    casterQuote:
      '“Đội tuyển Việt Nam đang tràn vào nhà chính!! Cả Cung Thể thao Tiên Sơn như vỡ òa!! Ván 7 đã kết thúc — Team Flash chính thức vô địch thế giới AWC 2019 ngay trên sân nhà Việt Nam!! Lịch sử Esports Việt Nam đã sang trang!!”',
    story: [
      'Ngày 14/07/2019 tại Cung Thể thao Tiên Sơn (Đà Nẵng), trước hàng nghìn khán giả phủ kín khán đài, Team Flash (Gấu, ADC, XB, Elly, ProE) đã tạo nên trận Chung Kết Bo7 kinh điển nhất lịch sử Liên Quân Mobile trước MAD Team của Neil.',
      'Chiến thắng 4–3 nghẹt thở không chỉ mang về chức vô địch thế giới đầu tiên cho Esports Việt Nam mà còn giúp Team Flash trở thành đội chủ nhà duy nhất trong lịch sử AOV giữ cúp ở lại sân nhà. ADC giành FMVP đầu tiên có trang phục vinh danh riêng (Nakroth - Mecha Templar).',
    ],
  },
  {
    year: 2021,
    title: 'dtac Talon vs MOP Team — Nhà Vua Bất Bại Cuối Cùng Của AWC',
    subtitle: 'Chung Kết AWC 2021 · Online Quốc Tế · $500,000',
    matchup: 'dtac Talon 4 – 3 MOP Team',
    champion: 'dtac Talon',
    championCode: 'TLN',
    region: 'RPL',
    score: '4 – 3',
    fmvp: 'Erez',
    fmvpSkin: 'Thorne - Crimson Talon',
    image: `${import.meta.env.BASE_URL}awc-history/awc-2021.jpg`,
    casterQuote:
      '“Erez bắn cháy màn hình với con bài Thorne!! Trận đấu kéo dài tới ván 7 căng thẳng đến nghẹt thở và dtac Talon vẫn đứng vững! Không thua một loạt trận nào suốt giải — Thái Lan lần đầu tiên chạm tay vào chiếc cúp thế giới AWC!”',
    story: [
      'Trở lại vào mùa hè 2021 với 16 đội tuyển từ 9 khu vực sau một năm gián đoạn vì đại dịch, AWC 2021 trở thành kỳ AWC cuối cùng trước khi hệ thống quốc tế hợp nhất xoay quanh APL và AIC.',
      'dtac Talon (NTNz, MOOP/Happy, IpodPro, Erez, Tony) thể hiện bản lĩnh phi thường khi bất bại suốt cả giải đấu và đánh bại hiện tượng MOP Team 4–3 ở ván 7 quyết định. Xạ thủ Erez đoạt FMVP cùng trang phục Thorne - Crimson Talon, mở đầu thời kỳ vàng son của RPL.',
    ],
  },
];
