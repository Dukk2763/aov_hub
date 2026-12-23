import { useMemo, useState } from 'react';
import { Award, Medal, Trophy } from 'lucide-react';
import { HALL_OF_FAME } from '../data/tournaments';
import { LeagueLogo } from './LeagueLogo';
import { TeamLogo } from './TeamLogo';

type TournamentFilter = 'ALL' | 'AIC' | 'APL' | 'AWC' | 'TOG';
type RegionFilter = 'ALL' | 'VN' | 'TH' | 'TW' | 'KR';

export function HallOfFame() {
  const [tourFilter, setTourFilter] = useState<TournamentFilter>('ALL');
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('ALL');

  const filtered = useMemo(() => {
    return HALL_OF_FAME.filter((item) => {
      const matchTour = tourFilter === 'ALL' || item.tournament === tourFilter;
      const matchRegion = regionFilter === 'ALL' || item.regionKey === regionFilter;
      return matchTour && matchRegion;
    });
  }, [tourFilter, regionFilter]);

  const counts = useMemo(() => {
    return {
      TH: HALL_OF_FAME.filter((x) => x.regionKey === 'TH').length,
      VN: HALL_OF_FAME.filter((x) => x.regionKey === 'VN').length,
      TW: HALL_OF_FAME.filter((x) => x.regionKey === 'TW').length,
      KR: HALL_OF_FAME.filter((x) => x.regionKey === 'KR').length,
    };
  }, []);

  return (
    <section id="bang-vang" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-kicker">
              <Trophy size={15} /> Lịch sử vinh quang
            </div>
            <h2 className="section-title">Bảng Vàng Vô Địch Quốc Tế (2017 – 12/2026)</h2>
            <p className="section-subtitle">
              Tổng hợp đầy đủ 19 kỳ giải quốc tế Liên Quân Mobile từ Throne of Glory 2017, AWC,
              AIC đến APL 2026 — đối chiếu chính xác tỷ số Chung Kết và Finals MVP từ Liquipedia.
            </p>
          </div>
        </div>

        <div className="region-trophy-summary">
          <div className="trophy-summary-card" style={{ borderLeft: '3px solid var(--th-blue)' }}>
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Thái Lan (RPL)</div>
              <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                Bacon · Talon · BRU · FULL SENSE
              </div>
            </div>
            <div className="trophy-count" style={{ color: 'var(--th-blue)' }}>
              {counts.TH}
            </div>
          </div>

          <div className="trophy-summary-card" style={{ borderLeft: '3px solid var(--tw-green)' }}>
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Đài Bắc Trung Hoa (GCS)
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                SMG · JT · FW · MAD · BMG · DCG
              </div>
            </div>
            <div className="trophy-count" style={{ color: 'var(--tw-green)' }}>
              {counts.TW}
            </div>
          </div>

          <div className="trophy-summary-card" style={{ borderLeft: '3px solid var(--vn-red)' }}>
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Việt Nam (AOG)</div>
              <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                Team Flash · V Gaming · Saigon Phantom
              </div>
            </div>
            <div className="trophy-count" style={{ color: 'var(--vn-red)' }}>
              {counts.VN}
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '20px',
          }}
        >
          <div className="filter-bar">
            {(['ALL', 'AIC', 'APL', 'AWC', 'TOG'] as TournamentFilter[]).map((t) => (
              <button
                key={t}
                type="button"
                className={`filter-tab ${tourFilter === t ? 'active' : ''}`}
                onClick={() => setTourFilter(t)}
              >
                {t === 'ALL' ? 'Mọi giải quốc tế' : t}
              </button>
            ))}
          </div>

          <div className="filter-bar">
            {(
              [
                { k: 'ALL', label: 'Mọi khu vực' },
                { k: 'VN', label: 'Việt Nam (AOG)' },
                { k: 'TH', label: 'Thái Lan (RPL)' },
                { k: 'TW', label: 'GCS' },
                { k: 'KR', label: `Hàn Quốc (${counts.KR})` },
              ] as { k: RegionFilter; label: string }[]
            ).map((r) => (
              <button
                key={r.k}
                type="button"
                className={`filter-tab ${regionFilter === r.k ? 'active' : ''}`}
                onClick={() => setRegionFilter(r.k)}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        <div className="hof-table-wrap">
          <table className="hof-table">
            <thead>
              <tr>
                <th>Năm</th>
                <th>Giải đấu</th>
                <th>Nhà vô địch</th>
                <th>Á quân</th>
                <th>Tỷ số</th>
                <th>Finals MVP</th>
                <th>Dấu ấn nổi bật</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((entry) => (
                <tr key={`${entry.year}-${entry.tournament}`}>
                  <td className="font-display" style={{ fontWeight: 700 }}>
                    {entry.year}
                  </td>
                  <td>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                      <LeagueLogo code={entry.tournament} size={26} />
                      <span className={`hof-badge ${entry.tournament}`}>{entry.tournament}</span>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <TeamLogo code={entry.championCode} size={32} />
                      <div>
                        <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <Award size={14} color="var(--gold)" />
                          {entry.champion}
                        </div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                          {entry.championRegion}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
                      <TeamLogo code={entry.runnerUpCode} size={26} />
                      <span>{entry.runnerUp}</span>
                    </div>
                  </td>
                  <td>
                    <span className="score-pill">{entry.score}</span>
                  </td>
                  <td>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        color: 'var(--gold-bright)',
                        fontWeight: 600,
                      }}
                    >
                      <Medal size={14} /> {entry.fmvp}
                    </span>
                  </td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: '0.84rem', maxWidth: '300px' }}>
                    {entry.highlight}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '32px', color: 'var(--text-muted)' }}>
                    Không có dữ liệu phù hợp với bộ lọc hiện tại.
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
