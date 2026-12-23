import { useEffect } from 'react';
import { Calendar, Coins, Layers, MapPin, Trophy, X } from 'lucide-react';
import type { Tournament } from '../data/tournaments';
import { LeagueLogo } from './LeagueLogo';

interface TournamentModalProps {
  tournament: Tournament | null;
  onClose: () => void;
}

export function TournamentModal({ tournament, onClose }: TournamentModalProps) {
  useEffect(() => {
    if (!tournament) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [tournament, onClose]);

  if (!tournament) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-tournament-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" aria-label="Đóng" onClick={onClose}>
          <X size={18} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px', flexWrap: 'wrap' }}>
          <LeagueLogo code={tournament.code} size={46} />
          <span
            className="font-display"
            style={{
              fontSize: '1.65rem',
              fontWeight: 700,
              color: tournament.accent,
              letterSpacing: '0.05em',
            }}
          >
            {tournament.code}
          </span>
          <span className="t-tier-pill">
            {tournament.tier === 'international'
              ? 'Giải Quốc Tế'
              : tournament.tier === 'regional'
                ? 'Giải Quốc Nội'
                : 'Di Sản Lịch Sử'}
          </span>
        </div>

        <h3 id="modal-tournament-title" style={{ fontSize: '1.35rem', fontWeight: 700 }}>
          {tournament.vietnameseName}
        </h3>
        <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
          {tournament.name} · Ra mắt từ {tournament.founded}
        </p>

        <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>{tournament.fullDesc}</p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '12px',
            marginTop: '20px',
          }}
        >
          <div className="gbp-metric-box">
            <div className="t-spec-label" style={{ marginBottom: '4px', fontSize: '0.78rem' }}>
              <MapPin size={14} /> Khu vực
            </div>
            <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{tournament.region}</div>
          </div>
          <div className="gbp-metric-box">
            <div className="t-spec-label" style={{ marginBottom: '4px', fontSize: '0.78rem' }}>
              <Calendar size={14} /> Thời điểm
            </div>
            <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{tournament.seasonTiming}</div>
          </div>
          <div className="gbp-metric-box">
            <div className="t-spec-label" style={{ marginBottom: '4px', fontSize: '0.78rem' }}>
              <Coins size={14} /> Tiền thưởng
            </div>
            <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--gold-bright)' }}>
              {tournament.prizePool}
            </div>
          </div>
        </div>

        {tournament.slotAllocation && (
          <div className="modal-section">
            <h4>
              <Layers size={14} style={{ display: 'inline', marginRight: '6px' }} />
              Phân bổ suất thi đấu
            </h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              {tournament.slotAllocation}
            </p>
          </div>
        )}

        <div className="modal-section">
          <h4>Thể thức thi đấu tiêu biểu</h4>
          <ul className="modal-list">
            {tournament.formatDetails.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <h4>Điểm nhấn nổi bật</h4>
          <ul className="modal-list">
            {tournament.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <h4>
            <Trophy size={14} style={{ display: 'inline', marginRight: '6px' }} />
            Các nhà vô địch tiêu biểu
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {tournament.notableChampions.map((c) => (
              <span
                key={`${c.year}-${c.team}`}
                style={{
                  fontSize: '0.84rem',
                  padding: '6px 12px',
                  borderRadius: '8px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <strong style={{ color: 'var(--gold-bright)' }}>{c.year}:</strong> {c.team}
                {c.region ? ` (${c.region})` : ''}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
