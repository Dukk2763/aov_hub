import { ArrowUp, Crown, Globe2 } from 'lucide-react';
import { TOURNAMENTS, type Tournament } from '../data/tournaments';
import { LeagueLogo } from './LeagueLogo';

interface EcosystemMapProps {
  onSelectTournament: (t: Tournament) => void;
}

export function EcosystemMap({ onSelectTournament }: EcosystemMapProps) {
  const majors = TOURNAMENTS.filter((t) => t.tier === 'international');
  const regionals = TOURNAMENTS.filter((t) => t.tier === 'regional');

  return (
    <section id="he-sinh-thai" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-kicker">
              <Globe2 size={15} /> Cấu trúc hệ thống
            </div>
            <h2 className="section-title">Bản Đồ Hệ Sinh Thái Esports Liên Quân Mobile</h2>
            <p className="section-subtitle">
              Các đội tuyển tranh tài tại 4 giải quốc nội chuyên nghiệp (Mùa Xuân &amp; Mùa Đông) để
              giành tấm vé bước lên hai sân khấu quốc tế lớn nhất năm là <strong>APL</strong> và{' '}
              <strong>AIC</strong>. Nhấn vào từng giải để xem chi tiết.
            </p>
          </div>
        </div>

        <div className="eco-wrapper">
          <div>
            <div className="eco-tier-label">
              <Crown size={14} color="var(--gold)" /> Cấp Độ Quốc Tế (International Majors)
            </div>
            <div className="eco-majors-grid">
              {majors.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className="eco-node eco-node-major"
                  style={{ '--node-accent': t.accent } as React.CSSProperties}
                  onClick={() => onSelectTournament(t)}
                >
                  <div className="eco-node-head">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <LeagueLogo code={t.code} size={38} />
                      <span className="eco-code" style={{ color: t.accent }}>
                        {t.code}
                      </span>
                    </div>
                    <span className="eco-tag">{t.seasonTiming}</span>
                  </div>
                  <div className="eco-name">{t.vietnameseName}</div>
                  <div className="eco-meta">{t.shortDesc}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="eco-connector" aria-hidden="true">
            <ArrowUp size={16} />
            <span>Top hạt giống từ 4 giải quốc nội giành suất tiến vào APL &amp; AIC</span>
            <ArrowUp size={16} />
          </div>

          <div>
            <div className="eco-tier-label">Cấp Độ Khu Vực (Regional Pro Leagues)</div>
            <div className="eco-regionals-grid">
              {regionals.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className="eco-node"
                  style={{ '--node-accent': t.accent } as React.CSSProperties}
                  onClick={() => onSelectTournament(t)}
                >
                  <div className="eco-node-head">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <LeagueLogo code={t.code} size={36} />
                      <span className="eco-code" style={{ color: t.accent }}>
                        {t.code}
                      </span>
                    </div>
                    <span className="eco-tag">{t.region}</span>
                  </div>
                  <div className="eco-name">{t.name}</div>
                  <div className="eco-meta">{t.prizePool}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
