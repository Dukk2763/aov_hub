import { useMemo, useState } from 'react';
import { Calendar, ChevronRight, Coins, Layers, MapPin } from 'lucide-react';
import { TOURNAMENTS, type Tournament, type TournamentTier } from '../data/tournaments';
import { LeagueLogo } from './LeagueLogo';

interface TournamentExplorerProps {
  onSelectTournament: (t: Tournament) => void;
}

type FilterOption = 'all' | TournamentTier;

const FILTER_TABS: { value: FilterOption; label: string }[] = [
  { value: 'all', label: 'Tất cả giải đấu' },
  { value: 'international', label: 'Quốc tế (AIC, APL)' },
  { value: 'regional', label: 'Khu vực (AOG, RPL, GCS, ASL)' },
  { value: 'legacy', label: 'Di sản (AWC)' },
];

export function TournamentExplorer({ onSelectTournament }: TournamentExplorerProps) {
  const [filter, setFilter] = useState<FilterOption>('all');

  const items = useMemo(() => {
    if (filter === 'all') return TOURNAMENTS;
    return TOURNAMENTS.filter((t) => t.tier === filter);
  }, [filter]);

  return (
    <section id="giai-dau" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-kicker">
              <Layers size={15} /> Hệ thống giải đấu
            </div>
            <h2 className="section-title">Các Giải Đấu Trọng Điểm</h2>
            <p className="section-subtitle">
              Tìm hiểu thể thức, thời điểm khởi tranh, tổng giải thưởng và lịch sử của từng giải đấu
              chuyên nghiệp trong hệ thống Liên Quân Mobile.
            </p>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Lọc loại giải đấu">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={filter === tab.value}
                className={`filter-tab ${filter === tab.value ? 'active' : ''}`}
                onClick={() => setFilter(tab.value)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="tournaments-grid">
          {items.map((t) => (
            <article
              key={t.id}
              className="tournament-card"
              style={{ '--card-accent': t.accent } as React.CSSProperties}
            >
              <div className="t-card-top">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <LeagueLogo code={t.code} size={42} />
                  <span className="t-code-badge" style={{ color: t.accent }}>
                    {t.code}
                  </span>
                </div>
                <span className="t-tier-pill">
                  {t.tier === 'international'
                    ? 'Quốc tế'
                    : t.tier === 'regional'
                      ? 'Quốc nội'
                      : 'Di sản'}
                </span>
              </div>

              <h3 className="t-card-title">{t.vietnameseName}</h3>
              <div className="t-card-en">{t.name}</div>
              <p className="t-card-desc">{t.shortDesc}</p>

              <div className="t-card-specs">
                <div className="t-spec-row">
                  <span className="t-spec-label">
                    <MapPin size={14} /> Khu vực
                  </span>
                  <span className="t-spec-val">{t.region}</span>
                </div>
                <div className="t-spec-row">
                  <span className="t-spec-label">
                    <Calendar size={14} /> Thời điểm
                  </span>
                  <span className="t-spec-val">{t.seasonTiming}</span>
                </div>
                <div className="t-spec-row">
                  <span className="t-spec-label">
                    <Coins size={14} /> Tiền thưởng
                  </span>
                  <span className="t-spec-val" style={{ color: 'var(--gold-bright)' }}>
                    {t.prizePool}
                  </span>
                </div>
              </div>

              <button
                type="button"
                className="t-card-btn"
                onClick={() => onSelectTournament(t)}
              >
                Xem chi tiết &amp; Thể thức
                <ChevronRight size={16} />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
