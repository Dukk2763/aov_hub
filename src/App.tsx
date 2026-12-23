import { useEffect, useState } from 'react';
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ArrowRight, Flame, GitBranch, Layers, Shield, Swords, Trophy } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MatchCenter } from './components/MatchCenter';
import { AicHistoryGallery } from './components/AicHistoryGallery';
import { MajorHistoryGallery } from './components/MajorHistoryGallery';
import { BracketExplorer } from './components/BracketExplorer';
import { EcosystemMap } from './components/EcosystemMap';
import { TournamentExplorer } from './components/TournamentExplorer';
import { HallOfFame } from './components/HallOfFame';
import { TeamsSection } from './components/TeamsSection';
import { HeroMetaPage } from './components/HeroMetaPage';
import { RoadmapAndRules } from './components/RoadmapAndRules';
import { TournamentModal } from './components/TournamentModal';
import {
  APL_HISTORY_CHAPTERS,
  APL_HISTORY_META,
  AWC_HISTORY_CHAPTERS,
  AWC_HISTORY_META,
} from './data/aplAwcHistory';
import type { Tournament } from './data/tournaments';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

const HOME_PORTALS = [
  {
    to: '/ban-pick',
    icon: Swords,
    kicker: '/ban-pick',
    title: 'Kết Quả & Ban/Pick Trong Game',
    desc: 'Xem kết quả từng ván đấu AIC 2026, APL 2026, ĐTDV 2026 với màn hình Ban/Pick 5v5 ảnh tướng thật.',
  },
  {
    to: '/aic-history',
    icon: Flame,
    kicker: '/aic-history',
    title: '9 Nhà Vô Địch Lịch Sử AIC',
    desc: 'Bộ sưu tập tranh kỷ niệm AIC (2017–2025) kèm trích dẫn bình luận kinh điển từng trận Chung Kết.',
  },
  {
    to: '/apl-history',
    icon: Flame,
    kicker: '/apl-history',
    title: '6 Nhà Vô Địch Lịch Sử APL',
    desc: 'Bộ tranh kỷ niệm & lịch sử 6 mùa APL (2020–2026): FW, BAC, SGP, BMG, FW và DCG cùng danh sách FMVP.',
  },
  {
    to: '/awc-history',
    icon: Flame,
    kicker: '/awc-history',
    title: '4 Nhà Vô Địch Di Sản TOG & AWC',
    desc: 'Di sản quốc tế TOG & AWC (2017–2021): Hà Nội (Monori Bacon), Hollywood (Hàn Quốc), Đà Nẵng (Team Flash) và dtac Talon.',
  },
  {
    to: '/bracket',
    icon: GitBranch,
    kicker: '/bracket',
    title: 'Full Bracket, Swiss & Vòng Bảng',
    desc: 'Sơ đồ nhánh đấu có đường nối trực quan, Swiss Stage (2024+), Vòng Bảng (<2024) và lịch sử đầy đủ 2016–2026.',
  },
  {
    to: '/giai-dau',
    icon: Layers,
    kicker: '/giai-dau',
    title: 'Hệ Thống Giải Đấu & Luật',
    desc: 'Chi tiết AIC, APL, AOG, RPL, GCS, ASL, AWC, lộ trình thi đấu năm và mô phỏng Global Ban-Pick.',
  },
  {
    to: '/bang-vang',
    icon: Trophy,
    kicker: '/bang-vang',
    title: 'Bảng Vàng Quốc Tế',
    desc: 'Thống kê đầy đủ 19 kỳ giải quốc tế (TOG, AWC, AIC, APL), tỷ số Chung Kết và Finals MVP 2017–2026.',
  },
  {
    to: '/doi-tuyen',
    icon: Shield,
    kicker: '/doi-tuyen',
    title: 'Đội Tuyển & Đội Hình Từng Mùa',
    desc: 'Logo thật và danh sách 5 vị trí thi đấu qua từng mùa giải của các ông lớn AOG, RPL, GCS và ASL.',
  },
  {
    to: '/tuong',
    icon: Trophy,
    kicker: '/tuong',
    title: 'Meta Tướng & Top Tuyển Thủ MVP',
    desc: 'Thống kê tỷ lệ Cấm/Chọn, Win Rate của 110+ vị tướng và bảng xếp hạng MVP từ 376 ván đấu thật.',
  },
];

function HomePage({ onSelectTournament }: { onSelectTournament: (t: Tournament) => void }) {
  return (
    <>
      <Hero onSelectTournament={onSelectTournament} />

      <section className="section">
        <div className="container">
          <div className="section-header" style={{ marginBottom: '28px' }}>
            <div>
              <div className="section-kicker">Khám phá theo chuyên mục</div>
              <h2 className="section-title">Các Trang Chuyên Sâu Của AOV Esports Hub</h2>
            </div>
          </div>

          <div className="portal-grid">
            {HOME_PORTALS.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.to} to={item.to} className="portal-card">
                  <div className="portal-card-top">
                    <span className="portal-icon">
                      <Icon size={18} />
                    </span>
                    <span className="portal-path font-display">{item.kicker}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <span className="portal-go">
                    Mở trang <ArrowRight size={15} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <EcosystemMap onSelectTournament={onSelectTournament} />
    </>
  );
}

export function App() {
  const [selectedTournament, setSelectedTournament] = useState<Tournament | null>(null);

  return (
    <div className="app-shell">
      <ScrollToTop />
      <Navbar />

      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage onSelectTournament={setSelectedTournament} />} />
          <Route path="/ban-pick" element={<MatchCenter />} />
          <Route path="/aic-history" element={<AicHistoryGallery />} />
          <Route
            path="/apl-history"
            element={<MajorHistoryGallery meta={APL_HISTORY_META} chapters={APL_HISTORY_CHAPTERS} />}
          />
          <Route
            path="/awc-history"
            element={<MajorHistoryGallery meta={AWC_HISTORY_META} chapters={AWC_HISTORY_CHAPTERS} />}
          />
          <Route path="/bracket" element={<BracketExplorer />} />
          <Route
            path="/giai-dau"
            element={
              <>
                <TournamentExplorer onSelectTournament={setSelectedTournament} />
                <RoadmapAndRules />
              </>
            }
          />
          <Route path="/bang-vang" element={<HallOfFame />} />
          <Route path="/doi-tuyen" element={<TeamsSection />} />
          <Route path="/tuong" element={<HeroMetaPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <strong style={{ color: 'var(--text-primary)' }}>AOV Esports Hub</strong> — Cổng thông
            tin tổng hợp các giải đấu Liên Quân Mobile (AIC, APL, AOG, RPL, GCS, ASL, AWC).
          </div>
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <Link to="/ban-pick">Ban/Pick</Link>
            <Link to="/aic-history">Lịch sử AIC</Link>
            <Link to="/apl-history">Lịch sử APL</Link>
            <Link to="/awc-history">Lịch sử AWC</Link>
            <Link to="/bracket">Bracket &amp; Swiss</Link>
            <Link to="/doi-tuyen">Đội tuyển</Link>
          </div>
        </div>
      </footer>

      <TournamentModal
        tournament={selectedTournament}
        onClose={() => setSelectedTournament(null)}
      />
    </div>
  );
}

export default App;
