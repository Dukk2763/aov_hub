import { useState } from 'react';
import { CalendarRange, Lock, Sparkles, Unlock } from 'lucide-react';
import { GLOBAL_BAN_PICK_RULES, SEASON_ROADMAP } from '../data/tournaments';

export function RoadmapAndRules() {
  const [gameNum, setGameNum] = useState<number>(4);

  const isGameSeven = gameNum === 7;
  const lockedPerTeam = isGameSeven ? 0 : (gameNum - 1) * 5;
  const totalUsedByBoth = isGameSeven ? 0 : (gameNum - 1) * 10;
  const pressurePct = isGameSeven ? 100 : Math.round((lockedPerTeam / 25) * 100);

  return (
    <section id="lo-trinh" className="section section-alt">
      <div className="container">
        {/* Annual Roadmap */}
        <div className="section-header">
          <div>
            <div className="section-kicker">
              <CalendarRange size={15} /> Chu kỳ thi đấu thường niên
            </div>
            <h2 className="section-title">Lộ Trình Một Năm Esports Liên Quân Mobile</h2>
            <p className="section-subtitle">
              Hệ thống giải đấu vận hành khép kín suốt 4 quý trong năm, xen kẽ giữa 2 mùa giải quốc
              nội và 2 đại giải quốc tế đỉnh cao.
            </p>
          </div>
        </div>

        <div className="roadmap-grid" style={{ marginBottom: '72px' }}>
          {SEASON_ROADMAP.map((phase) => (
            <div key={phase.title} className={`roadmap-card ${phase.isMajor ? 'major' : ''}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  className="font-display"
                  style={{
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    color: phase.isMajor ? 'var(--gold-bright)' : 'var(--cyan)',
                  }}
                >
                  {phase.quarter}
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {phase.period}
                </span>
              </div>
              <div
                style={{
                  fontSize: '0.74rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.07em',
                  color: phase.isMajor ? 'var(--gold)' : 'var(--text-muted)',
                  fontWeight: 700,
                }}
              >
                {phase.tierLabel}
              </div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{phase.title}</h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                {phase.description}
              </p>
              <div className="roadmap-chips">
                {phase.leagues.map((lg) => (
                  <span key={lg} className="roadmap-chip">
                    {lg}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Global Ban-Pick Explainer */}
        <div className="section-header" style={{ marginBottom: '28px' }}>
          <div>
            <div className="section-kicker">
              <Sparkles size={15} /> Đặc sản chiến thuật AOV
            </div>
            <h2 className="section-title">Luật Cấm Chọn Quốc Tế (Global Ban-Pick)</h2>
            <p className="section-subtitle">
              Thể thức làm nên thương hiệu kịch tính cho AIC, APL, AOG, RPL và GCS trong mọi loạt
              trận Bo5 &amp; Bo7.
            </p>
          </div>
        </div>

        <div className="gbp-layout">
          <div className="gbp-rules-list">
            {GLOBAL_BAN_PICK_RULES.map((rule) => (
              <div key={rule.step} className="gbp-rule-item">
                <div className="gbp-step">{rule.step}</div>
                <div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '4px' }}>
                    {rule.title}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{rule.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="gbp-sim">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span
                className="font-display"
                style={{
                  fontSize: '0.84rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--gold-bright)',
                  fontWeight: 700,
                }}
              >
                Mô phỏng loạt trận Bo7
              </span>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Chọn số ván đấu
              </span>
            </div>

            <div className="gbp-game-buttons" role="group" aria-label="Chọn ván đấu Bo7">
              {[1, 2, 3, 4, 5, 6, 7].map((g) => (
                <button
                  key={g}
                  type="button"
                  className={`gbp-game-btn ${gameNum === g ? 'active' : ''}`}
                  onClick={() => setGameNum(g)}
                >
                  V{g}
                </button>
              ))}
            </div>

            <div className="gbp-sim-metrics">
              <div className="gbp-metric-box">
                <div
                  style={{
                    fontSize: '0.78rem',
                    color: 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  {isGameSeven ? <Unlock size={14} color="#10B981" /> : <Lock size={14} color="var(--gold)" />}
                  Tướng bị khóa / mỗi đội
                </div>
                <div
                  className="font-display"
                  style={{
                    fontSize: '1.75rem',
                    fontWeight: 700,
                    marginTop: '4px',
                    color: isGameSeven ? '#10B981' : 'var(--gold-bright)',
                  }}
                >
                  {isGameSeven ? '0 (Mở khóa)' : `${lockedPerTeam} tướng`}
                </div>
              </div>

              <div className="gbp-metric-box">
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Tổng lượt pick đã tiêu hao
                </div>
                <div
                  className="font-display"
                  style={{ fontSize: '1.75rem', fontWeight: 700, marginTop: '4px' }}
                >
                  {isGameSeven ? 'Reset toàn bộ' : `${totalUsedByBoth} lượt`}
                </div>
              </div>
            </div>

            <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              {isGameSeven ? (
                <>
                  <strong style={{ color: '#10B981' }}>Ván 7 Định Mệnh (Blind / Full Unlock):</strong>{' '}
                  Toàn bộ các vị tướng đã chọn ở 6 ván trước đều được mở khóa trở lại. Hai đội bước
                  vào trận quyết chiến với đội hình tủ mạnh nhất!
                </>
              ) : gameNum === 1 ? (
                <>
                  <strong>Ván 1 Khởi Đầu:</strong> Chưa có vị tướng nào bị khóa bởi Global Ban-Pick.
                  Các đội ưu tiên các con bài mạnh nhất meta hiện tại.
                </>
              ) : (
                <>
                  <strong>Ván {gameNum}:</strong> Mỗi đội không thể chọn lại{' '}
                  <strong>{lockedPerTeam} vị tướng</strong> mà chính họ đã dùng trong {gameNum - 1}{' '}
                  ván trước. Áp lực bể tướng tăng cao rõ rệt!
                </>
              )}
            </div>

            <div className="gbp-bar-track" aria-hidden="true">
              <div
                className="gbp-bar-fill"
                style={{
                  width: `${Math.max(8, pressurePct)}%`,
                  background: isGameSeven
                    ? 'linear-gradient(90deg, #10B981, #38BDF8)'
                    : 'linear-gradient(90deg, var(--gold), #f59e0b)',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
