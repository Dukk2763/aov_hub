import { useMemo, useState } from 'react';
import { Award, BarChart3, Crown, Search, Sparkles } from 'lucide-react';
import { computeHeroAndPlayerStats, type RealTournamentKey } from '../utils/realMatches';
import { HeroPortrait } from './HeroPortrait';
import { TeamLogo } from './TeamLogo';

type FilterKey = 'ALL' | RealTournamentKey;
type SortKey = 'presence' | 'picks' | 'bans' | 'winrate';

const TOURNAMENT_FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'ALL', label: 'Tất cả (720+ ván thật)' },
  { key: 'aic-2026', label: 'AIC 2026 Playoffs' },
  { key: 'aic-2026-swiss', label: 'AIC 2026 Swiss' },
  { key: 'aog-winter-2026', label: 'ĐTDV Đông 2026' },
  { key: 'rpl-winter-2026', label: 'RPL Winter 2026' },
  { key: 'gcs-summer-2026', label: 'GCS Summer 2026' },
  { key: 'apl-2026', label: 'APL 2026' },
  { key: 'apl-2025', label: 'APL 2025' },
  { key: 'apl-2024', label: 'APL 2024' },
  { key: 'apl-2023', label: 'APL 2023' },
  { key: 'apl-2022', label: 'APL 2022' },
];

export function HeroMetaPage() {
  const [filter, setFilter] = useState<FilterKey>('ALL');
  const [sortBy, setSortBy] = useState<SortKey>('presence');
  const [query, setQuery] = useState('');

  const stats = useMemo(() => computeHeroAndPlayerStats(filter), [filter]);

  const displayedHeroes = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? stats.heroes.filter((h) => h.hero.toLowerCase().includes(q))
      : [...stats.heroes];

    list.sort((a, b) => {
      if (sortBy === 'picks') return b.picks - a.picks || b.winRatePct - a.winRatePct;
      if (sortBy === 'bans') return b.bans - a.bans || b.picks - a.picks;
      if (sortBy === 'winrate') {
        // Require at least 3 picks to avoid 1-game 100% noise when sorting by winrate
        const aMin = a.picks >= 3 ? 1 : 0;
        const bMin = b.picks >= 3 ? 1 : 0;
        if (aMin !== bMin) return bMin - aMin;
        return b.winRatePct - a.winRatePct || b.picks - a.picks;
      }
      return b.presencePct - a.presencePct || b.picks + b.bans - (a.picks + a.bans);
    });
    return list;
  }, [stats.heroes, query, sortBy]);

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-kicker">
              <BarChart3 size={15} /> Dữ liệu tổng hợp thực tế · Liquipedia 2025–2026
            </div>
            <h2 className="section-title">Thống Kê Meta Tướng &amp; Top Tuyển Thủ MVP</h2>
            <p className="section-subtitle">
              Tổng hợp tự động từ <strong>{stats.totalMatches} trận đấu</strong> (
              <strong>{stats.totalGames} ván thật</strong>) với{' '}
              <strong>{stats.heroes.length} vị tướng</strong> xuất hiện trong Ban/Pick chuyên nghiệp.
            </p>
          </div>
        </div>

        {/* Tournament Filter */}
        <div className="filter-bar" style={{ marginBottom: '22px' }}>
          {TOURNAMENT_FILTERS.map((t) => (
            <button
              key={t.key}
              type="button"
              className={`filter-tab ${filter === t.key ? 'active' : ''}`}
              onClick={() => setFilter(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Top MVP Players Strip */}
        {stats.mvps.length > 0 && (
          <div className="mvp-board">
            <div className="mvp-board-head">
              <span className="bm-sub-title">
                <Crown size={15} color="var(--gold)" /> Top Tuyển Thủ MVP Ván Đấu
              </span>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Tính từ các trận có ghi nhận MVP chính thức
              </span>
            </div>

            <div className="mvp-grid">
              {stats.mvps.slice(0, 12).map((p, idx) => (
                <div key={p.player} className={`mvp-card ${idx < 3 ? 'top' : ''}`}>
                  <span className="font-display mvp-rank">#{idx + 1}</span>
                  <div className="mvp-logos">
                    {p.teams.slice(0, 2).map((t) => (
                      <TeamLogo key={`${p.player}-${t}`} code={t} size={26} />
                    ))}
                  </div>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div className="mvp-name">{p.player}</div>
                    <div className="mvp-teams">{p.teams.join(' · ')}</div>
                  </div>
                  <span className="mvp-count font-display">
                    <Award size={12} /> {p.mvpCount}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Hero Controls */}
        <div className="hero-meta-controls">
          <div className="hero-search-box">
            <Search size={15} color="var(--text-muted)" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm tên tướng (VD: Aoi, Rouie, Dolia, Elsu, Florentino...)"
              aria-label="Tìm tên tướng"
            />
          </div>

          <div className="filter-bar">
            {(
              [
                { k: 'presence', label: 'Tỷ lệ Cấm/Chọn' },
                { k: 'picks', label: 'Nhiều lượt Pick' },
                { k: 'bans', label: 'Nhiều lượt Ban' },
                { k: 'winrate', label: 'Tỷ lệ thắng (≥3 ván)' },
              ] as { k: SortKey; label: string }[]
            ).map((s) => (
              <button
                key={s.k}
                type="button"
                className={`filter-tab ${sortBy === s.k ? 'active' : ''}`}
                onClick={() => setSortBy(s.k)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Hero Meta Table */}
        <div className="hof-table-wrap">
          <table className="hof-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Tướng</th>
                <th>Lượt Chọn (Pick)</th>
                <th>Lượt Cấm (Ban)</th>
                <th>Cấm/Chọn (Presence)</th>
                <th>Thắng – Thua</th>
                <th>Tỷ lệ thắng</th>
              </tr>
            </thead>
            <tbody>
              {displayedHeroes.map((h, idx) => (
                <tr key={h.hero}>
                  <td className="font-display" style={{ color: 'var(--text-muted)', fontWeight: 700 }}>
                    {idx + 1}
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div className="hm-avatar">
                        <HeroPortrait name={h.hero} />
                      </div>
                      <span style={{ fontWeight: 700 }}>{h.hero}</span>
                    </div>
                  </td>
                  <td className="font-display" style={{ fontWeight: 700, color: '#60a5fa' }}>
                    {h.picks}
                  </td>
                  <td className="font-display" style={{ fontWeight: 700, color: '#fca5a5' }}>
                    {h.bans}
                  </td>
                  <td>
                    <div className="hm-bar-wrap">
                      <span className="font-display" style={{ minWidth: '40px', fontWeight: 700 }}>
                        {h.presencePct}%
                      </span>
                      <div className="hm-bar-track">
                        <div className="hm-bar-fill" style={{ width: `${h.presencePct}%` }} />
                      </div>
                    </div>
                  </td>
                  <td style={{ color: 'var(--text-secondary)' }}>
                    {h.wins}W – {h.losses}L
                  </td>
                  <td>
                    {h.picks > 0 ? (
                      <span
                        className="score-pill"
                        style={{
                          color:
                            h.winRatePct >= 55
                              ? '#34d399'
                              : h.winRatePct <= 42
                                ? '#fca5a5'
                                : 'var(--text-primary)',
                        }}
                      >
                        {h.winRatePct}%
                      </span>
                    ) : (
                      <span style={{ color: 'var(--text-muted)' }}>—</span>
                    )}
                  </td>
                </tr>
              ))}
              {displayedHeroes.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '32px', color: 'var(--text-muted)' }}>
                    <Sparkles size={16} style={{ display: 'inline', marginRight: '6px' }} />
                    Không tìm thấy vị tướng phù hợp.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
