import { Link } from 'react-router-dom';
import { ArrowRight, Award, Flame, Globe2 } from 'lucide-react';
import { TOURNAMENTS, type Tournament } from '../data/tournaments';

interface HeroProps {
  onSelectTournament: (t: Tournament) => void;
}

export function Hero({ onSelectTournament }: HeroProps) {
  const quickBadges = TOURNAMENTS.filter((t) => t.id !== 'awc');

  return (
    <section id="top" className="hero">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="container hero-layout">
        <div>
          <div className="hero-eyebrow">
            <span className="pulse-dot" />
            Lưu trữ chuẩn xác 10 năm Esports (2016 – 12/2026) · AIC 2026 Playoffs
          </div>
          <h1 className="hero-title">
            Toàn Cảnh Các Giải Đấu <span className="accent">Liên Quân Mobile</span> Đỉnh Cao
          </h1>
          <p className="hero-desc">
            Khám phá bản đồ Esports chuyên nghiệp của Arena of Valor — từ hai đại giải quốc tế{' '}
            <strong>AIC</strong> và <strong>APL</strong> đến các giải quốc nội danh giá{' '}
            <strong>AOG (Việt Nam)</strong>, <strong>RPL (Thái Lan)</strong>,{' '}
            <strong>GCS (Đài Bắc Trung Hoa)</strong> và <strong>ASL (Indonesia)</strong>.
          </p>

          <div className="hero-actions">
            <Link to="/ban-pick" className="btn-primary">
              <Flame size={18} />
              Xem Kết Quả &amp; Ban/Pick
              <ArrowRight size={17} />
            </Link>
            <Link to="/aic-history" className="btn-secondary">
              <Award size={18} />
              9 Nhà Vô Địch AIC
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <div className="hero-stat-val">2 Đại Giải</div>
              <div className="hero-stat-label">APL (Giữa năm) &amp; AIC (Cuối năm)</div>
            </div>
            <div>
              <div className="hero-stat-val">4 Khu Vực</div>
              <div className="hero-stat-label">AOG · RPL · GCS · ASL</div>
            </div>
            <div>
              <div className="hero-stat-val">Global BP</div>
              <div className="hero-stat-label">Cấm chọn quốc tế Bo5 / Bo7</div>
            </div>
          </div>
        </div>

        <div className="hero-stage-card">
          <div className="hero-stage-glow" aria-hidden="true" />

          <div className="crest-wrap">
            <svg
              width="132"
              height="132"
              viewBox="0 0 140 140"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Biểu trưng giải đấu Liên Quân Mobile"
            >
              <defs>
                <linearGradient id="goldShield" x1="20" y1="15" x2="120" y2="125" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#F8DA8C" />
                  <stop offset="0.5" stopColor="#D9A441" />
                  <stop offset="1" stopColor="#9A6B16" />
                </linearGradient>
                <linearGradient id="innerDark" x1="70" y1="22" x2="70" y2="120" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#1B2336" />
                  <stop offset="1" stopColor="#0C101A" />
                </linearGradient>
              </defs>
              <circle cx="70" cy="70" r="64" stroke="rgba(217,164,65,0.28)" strokeWidth="1.5" strokeDasharray="5 5" />
              <path
                d="M70 14L114 32V68C114 96 95 115 70 126C45 115 26 96 26 68V32L70 14Z"
                fill="url(#innerDark)"
                stroke="url(#goldShield)"
                strokeWidth="3"
              />
              <path
                d="M70 30L98 42V66C98 85 86 99 70 108C54 99 42 85 42 66V42L70 30Z"
                fill="rgba(217,164,65,0.08)"
                stroke="rgba(248,218,140,0.45)"
                strokeWidth="1.2"
              />
              <path
                d="M70 43L76 62H92L79 73L84 91L70 80L56 91L61 73L48 62H64L70 43Z"
                fill="url(#goldShield)"
              />
            </svg>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '12px',
            }}
          >
            <span
              className="font-display"
              style={{
                fontSize: '0.82rem',
                letterSpacing: '0.09em',
                textTransform: 'uppercase',
                color: 'var(--gold-bright)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <Globe2 size={15} />
              Truy cập nhanh giải đấu
            </span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Nhấn để xem chi tiết</span>
          </div>

          <div className="stage-badge-list">
            {quickBadges.map((t) => (
              <button
                key={t.id}
                type="button"
                className="stage-pill"
                onClick={() => onSelectTournament(t)}
              >
                <div>
                  <div className="stage-pill-code">{t.code}</div>
                  <div className="stage-pill-sub">{t.region}</div>
                </div>
                <span className="stage-dot" style={{ backgroundColor: t.accent }} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
