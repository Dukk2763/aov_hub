import { useMemo, useState } from 'react';
import {
  Ban,
  Calendar,
  CheckCircle2,
  Clock,
  Crown,
  ExternalLink,
  Lock,
  Swords,
  Unlock,
} from 'lucide-react';
import { ROLE_LABELS } from '../data/matches';
import { ALL_VERIFIED_MATCHES, type RealTournamentKey } from '../utils/realMatches';
import { TeamLogo } from './TeamLogo';
import { HeroPortrait } from './HeroPortrait';

type FilterKey = 'ALL' | RealTournamentKey;

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'ALL', label: `Tất cả (${ALL_VERIFIED_MATCHES.length} trận thật)` },
  { key: 'aic-2026', label: 'AIC 2026 Playoffs' },
  { key: 'aic-2026-swiss', label: 'AIC 2026 Swiss' },
  { key: 'aog-winter-2026', label: 'ĐTDV Đông 2026' },
  { key: 'rpl-winter-2026', label: 'RPL Winter 2026' },
  { key: 'gcs-summer-2026', label: 'GCS Summer 2026' },
  { key: 'apl-2026', label: 'APL 2026' },
  { key: 'aog-winter-2025', label: 'ĐTDV Đông 2025' },
  { key: 'rpl-winter-2025', label: 'RPL Winter 2025' },
  { key: 'apl-2025', label: 'APL 2025' },
  { key: 'apl-2024', label: 'APL 2024' },
  { key: 'apl-2023', label: 'APL 2023' },
  { key: 'apl-2022', label: 'APL 2022' },
];

export function MatchCenter() {
  const [filter, setFilter] = useState<FilterKey>('aic-2026');
  const [selectedMatchId, setSelectedMatchId] = useState<string>(ALL_VERIFIED_MATCHES[0].id);
  const [selectedGameIndex, setSelectedGameIndex] = useState<number>(0);

  const filteredMatches = useMemo(() => {
    if (filter === 'ALL') return ALL_VERIFIED_MATCHES;
    return ALL_VERIFIED_MATCHES.filter((m) => m.tournamentKey === filter);
  }, [filter]);

  const activeMatch = useMemo(() => {
    return (
      filteredMatches.find((m) => m.id === selectedMatchId) ??
      filteredMatches[0] ??
      ALL_VERIFIED_MATCHES[0]
    );
  }, [filteredMatches, selectedMatchId]);

  const activeGame = activeMatch.games[selectedGameIndex] ?? activeMatch.games[0];

  const totalRealGames = useMemo(
    () => ALL_VERIFIED_MATCHES.reduce((acc, m) => acc + m.games.length, 0),
    [],
  );

  const lockedPools = useMemo(() => {
    if (!activeGame || activeGame.isFullUnlock) {
      return { blue: [] as string[], red: [] as string[] };
    }
    const blueLocked: string[] = [];
    const redLocked: string[] = [];
    for (let i = 0; i < selectedGameIndex; i++) {
      const prev = activeMatch.games[i];
      if (!prev) continue;
      if (prev.blue.teamCode === activeGame.blue.teamCode) blueLocked.push(...prev.blue.picks);
      if (prev.red.teamCode === activeGame.blue.teamCode) blueLocked.push(...prev.red.picks);
      if (prev.blue.teamCode === activeGame.red.teamCode) redLocked.push(...prev.blue.picks);
      if (prev.red.teamCode === activeGame.red.teamCode) redLocked.push(...prev.red.picks);
    }
    return { blue: blueLocked, red: redLocked };
  }, [activeMatch, activeGame, selectedGameIndex]);

  return (
    <section id="tran-dau" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-kicker">
              <Swords size={15} /> Match Center · {ALL_VERIFIED_MATCHES.length} trận ·{' '}
              {totalRealGames} ván đấu thật 100%
            </div>
            <h2 className="section-title">Kho Dữ Liệu Trận Đấu &amp; Ban/Pick Chuẩn Liquipedia</h2>
            <p className="section-subtitle">
              Tổng hợp <strong>{ALL_VERIFIED_MATCHES.length} trận đấu ({totalRealGames} ván)</strong>{' '}
              từ <strong>AIC 2026</strong>, <strong>APL 2026</strong>, <strong>ĐTDV Đông 2026</strong>,{' '}
              <strong>RPL Winter 2026</strong>, <strong>GCS Summer 2026</strong> và{' '}
              <strong>APL 2025</strong> — đúng 100% Đội Xanh/Đỏ, 4 Cấm, 5 Chọn, thời lượng &amp; MVP
              từng ván.
            </p>
          </div>
        </div>

        <div className="filter-bar" style={{ marginBottom: '24px' }}>
          {FILTERS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              className={`filter-tab ${filter === tab.key ? 'active' : ''}`}
              onClick={() => {
                setFilter(tab.key);
                setSelectedGameIndex(0);
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mc-layout">
          <div className="mc-list" role="listbox" aria-label="Danh sách trận đấu thật">
            {filteredMatches.map((match) => {
              const isSelected = match.id === activeMatch.id;
              const aWon = match.teamA.score > match.teamB.score;
              const bWon = match.teamB.score > match.teamA.score;

              return (
                <button
                  key={match.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={`mc-card ${isSelected ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedMatchId(match.id);
                    setSelectedGameIndex(0);
                  }}
                >
                  <div className="mc-card-meta">
                    <span className="mc-tour-tag">{match.tournamentLabel}</span>
                    <span className="mc-date">
                      {match.format} · {match.date}
                    </span>
                  </div>

                  <div className="mc-card-teams">
                    <div className={`mc-team-row ${aWon ? 'winner' : ''}`}>
                      <div className="mc-team-left">
                        <TeamLogo code={match.teamA.code} size={30} />
                        <div>
                          <div className="mc-team-name">{match.teamA.name}</div>
                          <div className="mc-team-region">{match.teamA.code}</div>
                        </div>
                      </div>
                      <span className="mc-score font-display">{match.teamA.score}</span>
                    </div>

                    <div className={`mc-team-row ${bWon ? 'winner' : ''}`}>
                      <div className="mc-team-left">
                        <TeamLogo code={match.teamB.code} size={30} />
                        <div>
                          <div className="mc-team-name">{match.teamB.name}</div>
                          <div className="mc-team-region">{match.teamB.code}</div>
                        </div>
                      </div>
                      <span className="mc-score font-display">{match.teamB.score}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mc-detail">
            <div className="mc-scoreboard">
              <div className="mc-scoreboard-top">
                <span className="mc-tour-tag">{activeMatch.tournamentLabel}</span>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  {activeMatch.stage} · {activeMatch.format}
                </span>
                <span
                  style={{
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                  }}
                >
                  <Calendar size={13} /> {activeMatch.date}
                </span>
                {activeMatch.vod && (
                  <a
                    href={activeMatch.vod}
                    target="_blank"
                    rel="noreferrer"
                    className="bk-jump-btn"
                    style={{ marginLeft: 'auto' }}
                  >
                    Xem VOD YouTube <ExternalLink size={12} />
                  </a>
                )}
              </div>

              <div className="mc-versus-row">
                <div className="mc-versus-team">
                  <TeamLogo code={activeMatch.teamA.code} size={52} />
                  <div>
                    <div className="mc-versus-name">{activeMatch.teamA.name}</div>
                    <div className="mc-team-region">{activeMatch.teamA.code}</div>
                  </div>
                </div>

                <div className="mc-versus-score font-display">
                  <span
                    style={{
                      color:
                        activeMatch.teamA.score > activeMatch.teamB.score
                          ? 'var(--gold-bright)'
                          : 'var(--text-secondary)',
                    }}
                  >
                    {activeMatch.teamA.score}
                  </span>
                  <span style={{ color: 'var(--text-muted)', margin: '0 8px' }}>:</span>
                  <span
                    style={{
                      color:
                        activeMatch.teamB.score > activeMatch.teamA.score
                          ? 'var(--gold-bright)'
                          : 'var(--text-secondary)',
                    }}
                  >
                    {activeMatch.teamB.score}
                  </span>
                </div>

                <div className="mc-versus-team right">
                  <div style={{ textAlign: 'right' }}>
                    <div className="mc-versus-name">{activeMatch.teamB.name}</div>
                    <div className="mc-team-region">{activeMatch.teamB.code}</div>
                  </div>
                  <TeamLogo code={activeMatch.teamB.code} size={52} />
                </div>
              </div>
            </div>

            <div className="mc-game-tabs" role="tablist" aria-label="Chọn ván đấu">
              {activeMatch.games.map((g, idx) => (
                <button
                  key={g.gameNumber}
                  type="button"
                  role="tab"
                  aria-selected={idx === selectedGameIndex}
                  className={`mc-game-tab ${idx === selectedGameIndex ? 'active' : ''}`}
                  onClick={() => setSelectedGameIndex(idx)}
                >
                  <span className="font-display">Ván {g.gameNumber}</span>
                  <span className="mc-game-winner-mini">
                    {g.winnerCode} thắng {g.duration ? `· ${g.duration}` : ''}
                  </span>
                </button>
              ))}
            </div>

            {activeGame && (
              <div className="bp-arena">
                <div className="bp-topbar">
                  <div className="bp-team-header blue">
                    <div className="bp-team-id">
                      <TeamLogo code={activeGame.blue.teamCode} size={36} />
                      <div>
                        <div className="bp-side-label blue">ĐỘI XANH</div>
                        <div className="bp-team-code font-display">
                          {activeGame.blue.teamCode}
                          {activeGame.winnerCode === activeGame.blue.teamCode && (
                            <span className="bp-win-tag">WIN</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="bp-ban-strip" aria-label="Tướng cấm đội xanh">
                      {activeGame.blue.bans.map((hero, bi) => (
                        <div key={`bb-${hero}-${bi}`} className="bp-ban-slot" title={`Cấm: ${hero}`}>
                          <HeroPortrait name={hero} />
                          <span className="bp-ban-overlay">
                            <Ban size={15} />
                          </span>
                          <span className="bp-ban-name">{hero}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bp-center-hud">
                    <div className="bp-hud-game font-display">VÁN {activeGame.gameNumber}</div>
                    {activeGame.mvpPlayer && (
                      <div
                        style={{
                          fontSize: '0.72rem',
                          color: 'var(--gold-bright)',
                          fontWeight: 700,
                          margin: '3px 0',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <Crown size={12} /> {activeGame.mvpPlayer}
                      </div>
                    )}
                    <div className="bp-hud-time">
                      <Clock size={12} /> {activeGame.duration || '—'}
                    </div>
                  </div>

                  <div className="bp-team-header red">
                    <div className="bp-team-id right">
                      <div style={{ textAlign: 'right' }}>
                        <div className="bp-side-label red">ĐỘI ĐỎ</div>
                        <div className="bp-team-code font-display">
                          {activeGame.winnerCode === activeGame.red.teamCode && (
                            <span className="bp-win-tag">WIN</span>
                          )}
                          {activeGame.red.teamCode}
                        </div>
                      </div>
                      <TeamLogo code={activeGame.red.teamCode} size={36} />
                    </div>

                    <div className="bp-ban-strip right" aria-label="Tướng cấm đội đỏ">
                      {activeGame.red.bans.map((hero, bi) => (
                        <div key={`rb-${hero}-${bi}`} className="bp-ban-slot" title={`Cấm: ${hero}`}>
                          <HeroPortrait name={hero} />
                          <span className="bp-ban-overlay">
                            <Ban size={15} />
                          </span>
                          <span className="bp-ban-name">{hero}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bp-stage">
                  <div className="bp-picks-row blue">
                    {activeGame.blue.picks.map((hero, idx) => (
                      <div key={`bp-${hero}-${idx}`} className="bp-hero-card blue">
                        <HeroPortrait name={hero} />
                        <div className="bp-hero-scrim" />
                        <span className="bp-hero-role">{ROLE_LABELS[idx]}</span>
                        <div className="bp-hero-footer">
                          <div className="bp-hero-name font-display">{hero}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="bp-vs-divider">
                    <span className="font-display">VS</span>
                  </div>

                  <div className="bp-picks-row red">
                    {activeGame.red.picks.map((hero, idx) => (
                      <div key={`rp-${hero}-${idx}`} className="bp-hero-card red">
                        <HeroPortrait name={hero} />
                        <div className="bp-hero-scrim" />
                        <span className="bp-hero-role">{ROLE_LABELS[idx]}</span>
                        <div className="bp-hero-footer">
                          <div className="bp-hero-name font-display">{hero}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bp-gbp-strip">
                  {activeGame.isFullUnlock ? (
                    <div className="bp-unlock-banner">
                      <Unlock size={14} />
                      <strong>VÁN 7 ĐỊNH MỆNH — MỞ KHÓA TOÀN BỘ TƯỚNG!</strong>
                    </div>
                  ) : selectedGameIndex === 0 ? (
                    <div className="bp-locked-empty">
                      <Unlock size={13} /> Ván 1 mở màn — chưa có tướng bị khóa theo Global Ban-Pick.
                    </div>
                  ) : (
                    <div className="bp-locked-cols">
                      <div className="bp-locked-group">
                        <span className="bp-locked-title blue">
                          <Lock size={12} /> {activeGame.blue.teamCode} đã khóa ({lockedPools.blue.length})
                        </span>
                        <div className="bp-locked-avatars">
                          {lockedPools.blue.map((h, i) => (
                            <span key={`bl-${h}-${i}`} className="bp-locked-chip">
                              {h}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="bp-locked-group right">
                        <span className="bp-locked-title red">
                          <Lock size={12} /> {activeGame.red.teamCode} đã khóa ({lockedPools.red.length})
                        </span>
                        <div className="bp-locked-avatars right">
                          {lockedPools.red.map((h, i) => (
                            <span key={`rl-${h}-${i}`} className="bp-locked-chip">
                              {h}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="mc-footnote" style={{ marginTop: '14px' }}>
              <CheckCircle2 size={15} color="#34d399" style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>
                <strong style={{ color: '#34d399' }}>Dữ liệu thật 100% (Verified):</strong> Toàn bộ{' '}
                {ALL_VERIFIED_MATCHES.length} trận ({totalRealGames} ván) đều trích xuất nguyên bản
                từ Liquipedia Arena of Valor.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
