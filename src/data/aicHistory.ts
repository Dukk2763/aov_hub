export interface AicChampionChapter {
  year: number;
  title: string;
  subtitle: string;
  matchup: string;
  champion: string;
  championCode: string;
  region: 'GCS' | 'AOG' | 'RPL';
  score: string;
  image: string;
  casterQuote: string;
  story: string[];
}

export const AIC_HISTORY_META = {
  seriesTag: 'AIC HISTORY #9 · CAO THỦ LIÊN QUÂN',
  headline: '9 Nhà Vô Địch Trong Lịch Sử AIC',
  intro:
    'Chín mùa giải, chín lần ngai vàng được chinh phục. Từ SMG mở đầu lịch sử, J Team, Team Flash, MAD Team, Buriram United Esports, V Gaming, Talon Esports, Bacon Time đến Full Sense, mỗi nhà vô địch đều bước qua những trận chiến nghẹt thở để biến khoảnh khắc quyết định thành di sản.',
  coverImage: `${import.meta.env.BASE_URL}aic-history/cover.jpg`,
  infographicImage: `${import.meta.env.BASE_URL}aic-history/infographic.jpg`,
  sourceUrl:
    'https://www.facebook.com/caothuLQM/posts/pfbid02DRNHPF5Lz7ACWopLS65wJmTWcN7JfCJjGYBogbHWY5HoSDP77Kp9icdsCqqU39JRl',
};

export const AIC_HISTORY_CHAPTERS: AicChampionChapter[] = [
  {
    year: 2017,
    title: 'SMG vs GameTV — Nhà Vua Đầu Tiên',
    subtitle: 'Chung Kết AIC 2017 · Seoul, Hàn Quốc',
    matchup: 'SMG Team 4 – 1 GameTV',
    champion: 'SMG Team',
    championCode: 'SMG',
    region: 'GCS',
    score: '4 – 1',
    image: `${import.meta.env.BASE_URL}aic-history/aic-2017.jpg`,
    casterQuote:
      '“ChiChi nhảy tới! Dùng phong ba thẳng vào người của Henry, hạ gục được Henry, qua đó nhảy qua người XB, kết liễu được XB… Chỉ còn một mình PS Man còn sống còn đối phương là 5 người!!! Có thể chúng ta sẽ mất chức vô địch tại giải đấu lần này…”',
    story: [
      'Pha giao tranh cuối cùng khai sinh ra nhà vua đầu tiên của AIC. SMG khi đó là một thế lực thực sự khi sở hữu lối chơi kỹ năng cùng chiến thuật kiểm soát sắc bén ngay từ những ngày đầu của Liên Quân Mobile.',
      'GameTV — đại diện Việt Nam — với lối chơi đột biến và quả cảm dù đã nỗ lực hết mình nhưng vẫn không thể đảo ngược được tình thế.',
    ],
  },
  {
    year: 2018,
    title: 'Team Flash vs J Team — Thời Kỳ Thống Trị Của GCS',
    subtitle: 'Chung Kết AIC 2018 · Bangkok, Thái Lan',
    matchup: 'J Team 4 – 0 Team Flash',
    champion: 'J Team',
    championCode: 'JT',
    region: 'GCS',
    score: '4 – 0',
    image: `${import.meta.env.BASE_URL}aic-history/aic-2018.jpg`,
    casterQuote:
      '“Quá khó đánh! Thất bại đang tới rất gần! Rất đáng tiếc… XB! Tiếp theo là ADC, tiếp theo là DatKoii… Và đó là 4 điểm hạ gục dành cho JTeam. Yuzon bỏ trụ tốc biến. Và như vậy AIC 2018 đã có cái tên vô địch đó là J Team!!!!”',
    story: [
      'Đây là lần thứ hai liên tiếp Việt Nam góp mặt tại trận Chung kết AIC, nhưng cũng là lần thứ hai đại diện nước nhà phải lỡ hẹn với ngai vàng. Dù Team Flash từng đánh bại J Team với tỷ số 3-0 đầy thuyết phục tại Chung kết Nhánh Thắng, cục diện trận Chung kết Tổng lại hoàn toàn đảo chiều khi đại diện GCS giành chiến thắng áp đảo 4-0.',
      'Không chỉ đưa J Team lên ngôi vô địch, kết quả này còn mở ra thời kỳ thống trị của GCS với hai chức vô địch AIC liên tiếp.',
    ],
  },
  {
    year: 2019,
    title: 'Team Flash vs Buriram United Esports — Thời Kỳ Vinh Quang',
    subtitle: 'Chung Kết AIC 2019 · ICONSIAM, Bangkok',
    matchup: 'Team Flash 4 – 1 Buriram United Esports',
    champion: 'Team Flash',
    championCode: 'FL',
    region: 'AOG',
    score: '4 – 1',
    image: `${import.meta.env.BASE_URL}aic-history/aic-2019.jpg`,
    casterQuote:
      '“Đây là tình huống băng vào của chúng ta! XB lấy được mạng của First One, đó là chủ lực đầu tiên của đối phương phải nằm xuống. XB đang tỏa sáng trong tình huống này, Nunu đó là người kế tiếp phải lên bảng đếm số!! Và đây sẽ là chiến thắng dành cho đội tuyển Việt Nam!!! Và chiến thắng dành cho Team Flash.”',
    story: [
      'Ngay trên thánh địa ICONSIAM, Team Flash đã tạo nên màn trình diễn áp đảo trước Buriram United Esports, khép lại trận Chung kết với chiến thắng 4-1 đầy thuyết phục. Không chỉ chinh phục ngai vàng AIC, đại diện Việt Nam còn hoàn tất cú Grand Slam vô tiền khoáng hậu, đánh dấu đỉnh cao huy hoàng của một thế hệ Team Flash huyền thoại.',
      'Đồng thời, thất bại này cũng tiếp tục kéo dài lời nguyền chưa thể chạm tay vào chiếc cúp AIC trên sân nhà của các đại diện RPL.',
    ],
  },
  {
    year: 2020,
    title: 'Saigon Phantom vs MAD Team — Hào Quang Cuối Cùng',
    subtitle: 'Chung Kết AIC 2020',
    matchup: 'MAD Team 4 – 2 Saigon Phantom',
    champion: 'MAD Team',
    championCode: 'MAD',
    region: 'GCS',
    score: '4 – 2',
    image: `${import.meta.env.BASE_URL}aic-history/aic-2020.jpg`,
    casterQuote:
      '“Chúng ta đang bị mất đi dần từng người từng người một! 0322 là quá trâu, mọi thứ là quá khó. Bâng nằm lại và đó cũng là lúc hy vọng của Saigon Phantom dập tắt trong lần đầu tiên họ bước vào trận Chung Kết của một giải đấu Quốc Tế. Xin chúc mừng MAD Team với chức vô địch của AIC 2020!!!”',
    story: [
      'Bước lên từ Nhánh Thua, MAD Team đã lần lượt khuất phục ba đại diện AOG để hiên ngang tiến vào trận Chung kết. Trước Saigon Phantom, sức mạnh vượt trội của nhà vua tiếp tục được khẳng định bằng chiến thắng 4-2 đầy thuyết phục.',
      'Chức vô địch AIC 2020 đã đánh dấu thời kỳ đỉnh cao của MAD Team, tập thể hùng mạnh từng là kỳ phùng địch thủ của Team Flash huyền thoại.',
    ],
  },
  {
    year: 2021,
    title: 'V Gaming vs Buriram United Esports — RPL Trỗi Dậy',
    subtitle: 'Chung Kết AIC 2021 · Bo7 Kinh Điển',
    matchup: 'Buriram United Esports 4 – 3 V Gaming',
    champion: 'Buriram United Esports',
    championCode: 'BRU',
    region: 'RPL',
    score: '4 – 3',
    image: `${import.meta.env.BASE_URL}aic-history/aic-2021.jpg`,
    casterQuote:
      '“Nunu bắt được vị trí của Maris rồi! Nunu vẫn là một con quái vật. Buriram United Esports tràn vào… Và thôi rồi V Gaming ơi!! Chức vô địch của AIC 2021 gọi tên Buriram United Esports!! Liên Quân Mobile thế giới sẽ không còn nợ Nunu một chức vô địch nào nữa!!!”',
    story: [
      'Trận Chung kết giữa BRU và VGM đã trở thành màn so tài nghẹt thở nhất lịch sử AIC khi kéo dài đến ván đấu thứ 7. Từ bờ vực thất bại, Nunu cùng những người đồng đội đã tạo nên cuộc lội ngược dòng không tưởng, đưa Buriram United Esports chạm tay vào chiếc cúp vô địch danh giá.',
      'Chiến thắng ấy không chỉ giúp Nunu hoàn thành giấc mơ chinh phục đỉnh cao quốc tế mà còn mở ra chương mới cho RPL, chính thức phá vỡ thế thống trị kéo dài của AOG và GCS.',
    ],
  },
  {
    year: 2022,
    title: 'ONE Team Esports vs V Gaming — Đỉnh Cao AOG',
    subtitle: 'Chung Kết AIC 2022 · Tổng thưởng $2,000,000',
    matchup: 'V Gaming 4 – 1 ONE Team Esports',
    champion: 'V Gaming',
    championCode: 'VGM',
    region: 'AOG',
    score: '4 – 1',
    image: `${import.meta.env.BASE_URL}aic-history/aic-2022.jpg`,
    casterQuote:
      '“Zhe lên bảng đếm số! 5 đánh 3, V Gaming ơi tràn vào đi!! Đây rồi, V Gaming đang tiến vào. 5 người của V Gaming, thời khắc này đang tới rồi. LunLun lên bảng đếm số, chúng ta băng vào nhà chính bên phía đối phương. Và đây rồi V Gaming ơi!!! V Gaming là tân vương của AIC 2022!”',
    story: [
      'Sau ba năm chờ đợi, AOG đã một lần nữa trở lại đỉnh cao thế giới với thế hệ V Gaming hùng mạnh, thi đấu đầy máu lửa và nhiệt huyết. Đứng dậy sau thất bại đầy tiếc nuối tại Chung kết AIC 2021, VGM đã có màn trở lại ngoạn mục, khuất phục ONE Team Esports để chính thức chạm tay vào ngai vàng.',
      'Chiến thắng này giúp V Gaming xóa bỏ cái mác "Vua Về Nhì" và khẳng định vị thế thế lực thực sự trên đấu trường quốc tế.',
    ],
  },
  {
    year: 2023,
    title: 'Valencia CF Esports vs TALON — Nội Chiến RPL',
    subtitle: 'Chung Kết AIC 2023 · TP. Hồ Chí Minh',
    matchup: 'TALON 4 – 2 Valencia CF Esports',
    champion: 'TALON',
    championCode: 'TLN',
    region: 'RPL',
    score: '4 – 2',
    image: `${import.meta.env.BASE_URL}aic-history/aic-2023.jpg`,
    casterQuote:
      '“Luyện ngục bay vào quá đẹp từ Difoxn… Valencia CF Esports vỡ vụn mất 3 người rồi, có thể họ sẽ mất đi ván thi đấu này luôn!! TALON đang trên con đường để trở thành nhà vô địch của AIC 2023. Quét sạch dành cho TALON. Và đương kim vô địch của AIC 2023 xin được gọi tên TALON!!!!”',
    story: [
      'Lần đầu tiên trong lịch sử AIC, trận Chung kết trở thành cuộc nội chiến giữa hai đại diện cùng khu vực RPL. Trước Valencia CF Esports, TALON đã phô diễn sức mạnh vượt trội bằng màn trình diễn áp đảo.',
      'Tiếp nối thành công của Buriram United Esports, TALON chính thức đưa RPL tiến sâu hơn vào kỷ nguyên thống trị trên bản đồ Liên Quân Mobile thế giới.',
    ],
  },
  {
    year: 2024,
    title: 'Bacon Time vs BanMei Gaming — Nhà Vô Địch Tuyệt Đối',
    subtitle: 'Chung Kết AIC 2024 · TP. Hồ Chí Minh',
    matchup: 'Bacon Time 4 – 0 BanMei Gaming',
    champion: 'Bacon Time',
    championCode: 'BAC',
    region: 'RPL',
    score: '4 – 0',
    image: `${import.meta.env.BASE_URL}aic-history/aic-2024.jpg`,
    casterQuote:
      '“Kai bị shutdown bởi TaoX rồi!!! Kimsensei quay lại cùng Erez ăn Caesar bạo chúa. Có lẽ là hết rồi!!! Đương kim vô địch của AIC 2024 xin được gọi tên… Bacon Time!!! 4-0 của Bacon Time trước BanMei Gaming!!! Nhà vô địch tuyệt đối của AIC 2024!!!”',
    story: [
      'Bất chấp những hoài nghi về sức mạnh sau những biến động đội hình, Bacon Time 2024 đã chứng minh bản lĩnh của nhà vua bằng chiến thắng trắng 4-0 tại Chung kết Tổng trước BanMei Gaming.',
      'Đặc biệt, Erez đã đi vào lịch sử khi trở thành tuyển thủ đầu tiên và duy nhất bảo vệ thành công ngôi vương AIC.',
    ],
  },
  {
    year: 2025,
    title: 'FULL SENSE vs Flash Wolves — Kỷ Nguyên Thống Trị Của RPL',
    subtitle: 'Chung Kết AIC 2025',
    matchup: 'FULL SENSE 4 – 1 Flash Wolves',
    champion: 'FULL SENSE',
    championCode: 'FS',
    region: 'RPL',
    score: '4 – 1',
    image: `${import.meta.env.BASE_URL}aic-history/aic-2025.jpg`,
    casterQuote:
      '“AshEarth tốc biến tụ nguyệt trảm, anh ta outplay hay!!! YuXiang bị kéo lại và thế là FW mất đi hai người! Full Sense đang tiến vào nhà chính bên phía Flash Wolves, Noar quá hay!! Nhà vô địch của giải đấu quốc tế AIC 2025 xin được gọi tên Full Sense!!!”',
    story: [
      'Hành trình lên ngôi của Full Sense tại AIC 2025 là màn trình diễn đầy thuyết phục của một nhà vua thực thụ với lối chơi tốc độ, khả năng áp đặt thế trận cùng những chiến thuật đầy biến hóa.',
      'Chức vô địch này đưa RPL trở thành khu vực giàu thành tích nhất lịch sử AIC với 4 lần chạm tay vào ngai vàng.',
    ],
  },
];
