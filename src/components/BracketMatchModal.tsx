import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Info, Radio, Users, X } from 'lucide-react';
import type { BracketMatchNode, TournamentBracket } from '../data/brackets';
import { getTeamRosterForSeason } from '../utils/matchDraftGenerator';
import { findRealBracketMatch } from '../utils/realMatches';
import { BanPickArena } from './BanPickArena';
import { TeamLogo } from './TeamLogo';

interface BracketMatchModalProps {
  bracket: TournamentBracket;
  roundTitle: string;
  match: BracketMatchNode | null;
  onClose: () => void;
}

export function BracketMatchModal({
  bracket,
  roundTitle,
  match,
  onClose,
}: BracketMatchModalProps) {
  const [gameIdx, setGameIdx] = useState(0);

  useEffect(() => {
    setGameIdx(0);
  }, [match?.id]);

  useEffect(() => {
    if (!match) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [match, onClose]);

  const rosterA = useMemo(
    () => (match ? getTeamRosterForSeason(match.teamA.code, bracket.year, bracket.season) : null),
    [match, bracket.year, bracket.season],
  );
  const rosterB = useMemo(
    () => (match ? getTeamRosterForSeason(match.teamB.code, bracket.year, bracket.season) : null),
    [match, bracket.year, bracket.season],
  );

  const realGames = useMemo(() => {
    if (!match || match.upcoming) return null;
    return findRealBracketMatch(
      bracket.id,
      match.teamA.code,
      match.teamB.code,
      match.teamA.score,
      match.teamB.score,
    );
  }, [bracket.id, match]);

  const activeGame = realGames?.[gameIdx] ?? realGames?.[0] ?? null;

  const lockedPools = useMemo(() => {
    if (!realGames || !activeGame || activeGame.isFullUnlock) {
      return { blue: [] as string[], red: [] as string[] };
    }
    const blueLocked: string[] = [];
    const redLocked: string[] = [];
    for (let i = 0; i < gameIdx; i++) {
      const prev = realGames[i];
      if (!prev) continue;
      if (prev.blue.teamCode === activeGame.blue.teamCode) blueLocked.push(...prev.blue.picks);
      if (prev.red.teamCode === activeGame.blue.teamCode) blueLocked.push(...prev.red.picks);
      if (prev.blue.teamCode === activeGame.red.teamCode) redLocked.push(...prev.blue.picks);
      if (prev.red.teamCode === activeGame.red.teamCode) redLocked.push(...prev.red.picks);
    }
    return { blue: blueLocked, red: redLocked };
  }, [realGames, activeGame, gameIdx]);

  if (!match) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Chi tiết trận đấu Bracket"
      onClick={onClose}
    >
      <div className="modal-panel bm-modal" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" aria-label="Đóng" onClick={onClose}>
          <X size={18} />
        </button>

        {/* Match Header */}
        <div className="bm-header">
          <div className="mc-scoreboard-top" style={{ marginBottom: '12px' }}>
            <span className="mc-tour-tag">{bracket.season}</span>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{roundTitle}</span>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{bracket.dates}</span>
          </div>

          <div className="mc-versus-row" style={{ marginBottom: 0 }}>
            <div className="mc-versus-team">
              <TeamLogo code={match.teamA.code} size={48} />
              <div>
                <div className="mc-versus-name">{match.teamA.name}</div>
                <div className="mc-team-region">{match.teamA.code}</div>
              </div>
            </div>

            <div className="mc-versus-score font-display">
              {match.upcoming ? (
                <span style={{ fontSize: '1.25rem', color: 'var(--gold-bright)' }}>VS</span>
              ) : (
                <>
                  <span
                    style={{
                      color:
                        Number(match.teamA.score) > Number(match.teamB.score)
                          ? 'var(--gold-bright)'
                          : 'var(--text-secondary)',
                    }}
                  >
                    {match.teamA.score}
                  </span>
                  <span style={{ color: 'var(--text-muted)', margin: '0 8px' }}>:</span>
                  <span
                    style={{
                      color:
                        Number(match.teamB.score) > Number(match.teamA.score)
                          ? 'var(--gold-bright)'
                          : 'var(--text-secondary)',
                    }}
                  >
                    {match.teamB.score}
                  </span>
                </>
              )}
            </div>

            <div className="mc-versus-team right">
              <div style={{ textAlign: 'right' }}>
                <div className="mc-versus-name">{match.teamB.name}</div>
                <div className="mc-team-region">{match.teamB.code}</div>
              </div>
              <TeamLogo code={match.teamB.code} size={48} />
            </div>
          </div>
        </div>

        {/* Both Teams' Verified Lineups */}
        <div className="bm-rosters-section">
          <div className="bm-sub-title">
            <Users size={14} color="var(--gold)" /> Đội hình 2 đội tại {bracket.season}
          </div>
          <div className="bm-rosters-grid">
            <div className="bm-roster-card">
              <div className="bm-roster-head">
                <TeamLogo code={match.teamA.code} size={24} />
                <strong>{match.teamA.name}</strong>
                {rosterA?.coach && <span className="bm-coach">HLV: {rosterA.coach}</span>}
              </div>
              {rosterA ? (
                <div className="bm-player-list">
                  {rosterA.players.map((p) => (
                    <div key={`a-${p.role}`} className="bm-player-pill">
                      <span className="roster-role">{p.role}</span>
                      <span className="roster-ign">{p.ign}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bm-roster-empty">Đang cập nhật danh sách đội hình cho đội này.</div>
              )}
            </div>

            <div className="bm-roster-card">
              <div className="bm-roster-head">
                <TeamLogo code={match.teamB.code} size={24} />
                <strong>{match.teamB.name}</strong>
                {rosterB?.coach && <span className="bm-coach">HLV: {rosterB.coach}</span>}
              </div>
              {rosterB ? (
                <div className="bm-player-list">
                  {rosterB.players.map((p) => (
                    <div key={`b-${p.role}`} className="bm-player-pill">
                      <span className="roster-role">{p.role}</span>
                      <span className="roster-ign">{p.ign}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bm-roster-empty">Đang cập nhật danh sách đội hình cho đội này.</div>
              )}
            </div>
          </div>
        </div>

        {/* Real Verified Ban/Pick Arena OR Honest Notice */}
        {match.upcoming ? (
          <div className="mc-upcoming-box" style={{ marginTop: '18px' }}>
            <Radio size={24} color="var(--gold-bright)" />
            <h3>Trận đấu sắp diễn ra ({match.label || bracket.dates})</h3>
            <p>
              Bảng Ban/Pick từng ván sẽ được cập nhật chính xác từ Liquipedia ngay sau khi trận đấu
              hoàn tất.
            </p>
          </div>
        ) : realGames && activeGame ? (
          <div style={{ marginTop: '18px' }}>
            <div className="mc-game-tabs" role="tablist" aria-label="Chọn ván đấu">
              {realGames.map((g, idx) => (
                <button
                  key={g.gameNumber}
                  type="button"
                  role="tab"
                  aria-selected={idx === gameIdx}
                  className={`mc-game-tab ${idx === gameIdx ? 'active' : ''}`}
                  onClick={() => setGameIdx(idx)}
                >
                  <span className="font-display">Ván {g.gameNumber}</span>
                  <span className="mc-game-winner-mini">
                    {g.winnerCode} thắng {g.duration ? `· ${g.duration}` : ''}
                  </span>
                </button>
              ))}
            </div>

            <BanPickArena
              game={activeGame}
              gameIndex={gameIdx}
              lockedPools={lockedPools}
              keyPrefix="bm"
            />

            <div className="mc-footnote" style={{ marginTop: '12px' }}>
              <CheckCircle2 size={15} color="#34d399" style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>
                <strong style={{ color: '#34d399' }}>Dữ liệu Ban/Pick thật 100%:</strong> Trích xuất
                nguyên bản từng ván đấu từ Liquipedia ({bracket.season}).
              </span>
            </div>
          </div>
        ) : (
          <div className="mc-upcoming-box" style={{ marginTop: '18px', borderStyle: 'solid' }}>
            <Info size={22} color="var(--cyan)" />
            <h3>Dữ liệu Ban/Pick gốc của mùa cũ này chưa có trong kho lưu trữ</h3>
            <p>
              Hệ thống hiện đã đồng bộ <strong>87 trận đấu thật (376 ván đấu thật 100%)</strong> của
              AIC 2026, APL 2026, ĐTDV Đông 2026, RPL Winter 2026, GCS Summer 2026 và APL 2025.
            </p>
            <Link
              to="/ban-pick"
              className="btn-primary"
              style={{ marginTop: '6px', padding: '10px 18px', fontSize: '0.86rem' }}
              onClick={onClose}
            >
              Xem 376 ván Ban/Pick thật 100% <ArrowRight size={15} />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
