import { Link } from 'react-router-dom';
import { ArrowRight, Award, Flame, Globe2 } from 'lucide-react';
import { TOURNAMENTS, type Tournament } from '../data/tournaments';
import { LeagueLogo } from './LeagueLogo';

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
            <div className="aov-hero-crest">
              <img
                src={`${import.meta.env.BASE_URL}leagues/aov.jpg`}
                alt="Arena of Valor — Liên Quân Mobile"
              />
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '12px',
              gap: '8px',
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
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                  <LeagueLogo code={t.code} size={34} />
                  <div style={{ minWidth: 0 }}>
                    <div className="stage-pill-code">{t.code}</div>
                    <div className="stage-pill-sub">{t.region}</div>
                  </div>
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
