import { Fragment, useMemo, useState } from 'react';
import {
  Award,
  Calendar,
  CheckCircle2,
  GitBranch,
  History,
  Layers,
  MapPin,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  HISTORICAL_ARCHIVE,
  TOURNAMENT_BRACKETS,
  type BracketLeague,
  type BracketMatchNode,
} from '../data/brackets';
import { STAGE_ONE_BY_BRACKET } from '../data/stageOne';
import { BracketMatchModal } from './BracketMatchModal';
import { LeagueLogo } from './LeagueLogo';
import { TeamLogo } from './TeamLogo';

const LEAGUES: { key: BracketLeague; label: string; sub: string }[] = [
  { key: 'AIC', label: 'AIC', sub: 'Quốc tế (2017–2026)' },
  { key: 'APL', label: 'APL', sub: 'Quốc tế (2020–2026)' },
  { key: 'AWC', label: 'AWC / TOG', sub: 'Quốc tế (2017–2021)' },
  { key: 'AOG', label: 'AOG (ĐTDV)', sub: 'Việt Nam (2016–2026)' },
  { key: 'RPL', label: 'RPL', sub: 'Thái Lan (2018–2026)' },
  { key: 'GCS', label: 'GCS', sub: 'Đài Bắc TH (2017–2026)' },
  { key: 'ASL', label: 'ASL', sub: 'Indonesia (2018–2026)' },
];

function BracketConnector({
  fromCount,
  toCount,
  accent = 'rgba(217, 164, 65, 0.55)',
}: {
  fromCount: number;
  toCount: number;
  accent?: string;
}) {
  // Draw crisp orthogonal elbow connectors between adjacent rounds
  const paths: string[] = [];

  if (fromCount === toCount * 2) {
    for (let i = 0; i < toCount; i++) {
      const y1 = ((2 * i + 0.5) / fromCount) * 100;
      const y2 = ((2 * i + 1.5) / fromCount) * 100;
      const ym = ((i + 0.5) / toCount) * 100;
      paths.push(`M 0 ${y1} H 20 V ${y2} H 0`);
      paths.push(`M 20 ${ym} H 40`);
    }
  } else if (fromCount === toCount) {
    for (let i = 0; i < toCount; i++) {
      const y = ((i + 0.5) / toCount) * 100;
      paths.push(`M 0 ${y} H 40`);
    }
  } else {
    for (let i = 0; i < fromCount; i++) {
      const y1 = ((i + 0.5) / fromCount) * 100;
      const targetIdx = Math.min(toCount - 1, Math.floor((i * toCount) / fromCount));
      const y2 = ((targetIdx + 0.5) / toCount) * 100;
      paths.push(`M 0 ${y1} H 20 V ${y2} H 40`);
    }
  }

  return (
    <div className="bk-connector" aria-hidden="true">
      <svg viewBox="0 0 40 100" preserveAspectRatio="none" className="bk-connector-svg">
        {paths.map((d, idx) => (
          <path
            key={idx}
            d={d}
            fill="none"
            stroke={accent}
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
    </div>
  );
}

function BracketMatchBox({
  match,
  highlightFinal,
  onClick,
}: {
  match: BracketMatchNode;
  highlightFinal?: boolean;
  onClick: () => void;
}) {
  const numA = typeof match.teamA.score === 'number' ? match.teamA.score : -1;
  const numB = typeof match.teamB.score === 'number' ? match.teamB.score : -1;
  const aWon = !match.upcoming && numA > numB;
  const bWon = !match.upcoming && numB > numA;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`bk-match clickable ${highlightFinal ? 'final' : ''} ${match.upcoming ? 'upcoming' : ''}`}
      title="Nhấn để xem Ban/Pick từng ván & đội hình 2 đội"
    >
      {match.label && <div className="bk-match-label">{match.label}</div>}
      <div className={`bk-slot ${aWon ? 'won' : ''}`}>
        <div className="bk-slot-team">
          <TeamLogo code={match.teamA.code} size={24} />
          <span className="bk-slot-name">{match.teamA.name}</span>
        </div>
        <span className="bk-slot-score font-display">{match.teamA.score}</span>
      </div>
      <div className={`bk-slot ${bWon ? 'won' : ''}`}>
        <div className="bk-slot-team">
          <TeamLogo code={match.teamB.code} size={24} />
          <span className="bk-slot-name">{match.teamB.name}</span>
        </div>
        <span className="bk-slot-score font-display">{match.teamB.score}</span>
      </div>
      <div className="bk-match-cta">Xem Ban/Pick &amp; Đội hình →</div>
    </button>
  );
}

export function BracketExplorer() {
  const [league, setLeague] = useState<BracketLeague>('AIC');
  const [selectedBracketId, setSelectedBracketId] = useState<string>('aic-2026');
  const [stageView, setStageView] = useState<'playoffs' | 'stage1'>('playoffs');
  const [inspectedMatch, setInspectedMatch] = useState<{
    match: BracketMatchNode;
    roundTitle: string;
  } | null>(null);

  const leagueBrackets = useMemo(
    () => TOURNAMENT_BRACKETS.filter((b) => b.league === league),
    [league],
  );

  const activeBracket = useMemo(() => {
    const found = leagueBrackets.find((b) => b.id === selectedBracketId);
    return found ?? leagueBrackets[0];
  }, [leagueBrackets, selectedBracketId]);

  const stageOne = activeBracket ? STAGE_ONE_BY_BRACKET[activeBracket.id] : undefined;

  const historyRows = useMemo(
    () => HISTORICAL_ARCHIVE.filter((r) => r.league === league),
    [league],
  );

  const handleSwitchLeague = (nextLeague: BracketLeague) => {
    setLeague(nextLeague);
    setStageView('playoffs');
    const first = TOURNAMENT_BRACKETS.find((b) => b.league === nextLeague);
    if (first) setSelectedBracketId(first.id);
  };

  return (
    <section id="lich-su-bracket" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-kicker">
              <GitBranch size={15} /> Lịch sử, Swiss Stage (2024+), Vòng Bảng &amp; Full Bracket
            </div>
            <h2 className="section-title">Sơ Đồ Nhánh Đấu &amp; Toàn Bộ Lịch Sử (2016 – 12/2026)</h2>
            <p className="section-subtitle">
              Xem sơ đồ nhánh Playoffs có đường nối trực quan, chuyển đổi sang{' '}
              <strong>Swiss Stage (thể thức mới từ 2024)</strong> hoặc{' '}
              <strong>Vòng Bảng truyền thống (trước 2024 &amp; giải quốc nội)</strong> cho mọi mùa
              giải.
            </p>
          </div>
        </div>

        {/* League Selector Bar */}
        <div className="bk-league-tabs" role="tablist" aria-label="Chọn giải đấu">
          {LEAGUES.map((lg) => (
            <button
              key={lg.key}
              type="button"
              role="tab"
              aria-selected={league === lg.key}
              className={`bk-league-tab ${league === lg.key ? 'active' : ''}`}
              onClick={() => handleSwitchLeague(lg.key)}
            >
              <div className="bk-league-tab-inner">
                <LeagueLogo code={lg.key} size={28} />
                <div>
                  <span className="font-display bk-league-code">{lg.label}</span>
                  <span className="bk-league-sub">{lg.sub}</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Season Bracket & Stage 1 Board */}
        {activeBracket && (
          <div className="bk-board">
            <div className="bk-board-header">
              <div>
                <div className="bk-season-pills">
                  {leagueBrackets.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      className={`filter-tab ${activeBracket.id === b.id ? 'active' : ''}`}
                      onClick={() => {
                        setSelectedBracketId(b.id);
                        if (!STAGE_ONE_BY_BRACKET[b.id]) setStageView('playoffs');
                      }}
                    >
                      {b.season}
                    </button>
                  ))}
                </div>
                <div className="bk-meta-row">
                  <span>
                    <Calendar size={13} /> {activeBracket.dates}
                  </span>
                  <span>
                    <MapPin size={13} /> {activeBracket.location}
                  </span>
                  <span style={{ color: 'var(--gold-bright)', fontWeight: 700 }}>
                    <Trophy size={13} /> {activeBracket.prizePool}
                  </span>
                  <span>{activeBracket.formatLabel}</span>
                </div>
              </div>

              <div className="bk-champ-pill">
                <TeamLogo code={activeBracket.champion.code} size={38} />
                <div>
                  <div className="bk-champ-kicker">
                    {activeBracket.champion.code === 'TBD' ? 'ĐANG THI ĐẤU' : 'NHÀ VÔ ĐỊCH'}
                  </div>
                  <div className="bk-champ-name">{activeBracket.champion.name}</div>
                  {activeBracket.fmvp && (
                    <div className="bk-champ-fmvp">FMVP: {activeBracket.fmvp}</div>
                  )}
                </div>
              </div>
            </div>

            {/* Stage Switcher: Playoffs Bracket vs Swiss Stage (2024+) / Group Stage (<2024) */}
            {stageOne && (
              <div className="bk-stage-switch">
                <button
                  type="button"
                  className={`bk-stage-btn ${stageView === 'playoffs' ? 'active' : ''}`}
                  onClick={() => setStageView('playoffs')}
                >
                  <GitBranch size={14} /> Nhánh Playoffs (Full Bracket)
                </button>
                <button
                  type="button"
                  className={`bk-stage-btn ${stageView === 'stage1' ? 'active' : ''}`}
                  onClick={() => setStageView('stage1')}
                >
                  <Layers size={14} />
                  {stageOne.type === 'swiss'
                    ? 'Vòng Swiss Stage (Thể thức từ 2024)'
                    : 'Vòng Bảng (Group Stage)'}
                </button>
              </div>
            )}

            {stageView === 'stage1' && stageOne ? (
              stageOne.type === 'swiss' ? (
                <div className="swiss-wrap">
                  <div className="swiss-head">
                    <h4>{stageOne.title}</h4>
                    <p>{stageOne.subtitle}</p>
                  </div>

                  <div className="swiss-grid">
                    {stageOne.buckets.map((bucket) => (
                      <div key={bucket.record} className={`swiss-bucket ${bucket.status}`}>
                        <div className="swiss-bucket-head">
                          <span className="font-display swiss-record">{bucket.record}</span>
                          <span className={`swiss-status-pill ${bucket.status}`}>
                            {bucket.status === 'qualified' ? (
                              <>
                                <CheckCircle2 size={12} /> Vào Playoffs
                              </>
                            ) : (
                              <>
                                <XCircle size={12} /> Bị loại
                              </>
                            )}
                          </span>
                        </div>
                        <div className="swiss-team-list">
                          {bucket.teams.map((t) => (
                            <div key={`${bucket.record}-${t.code}`} className="swiss-team-row">
                              <div className="bk-slot-team">
                                <TeamLogo code={t.code} size={26} />
                                <div>
                                  <div className="swiss-team-name">{t.name}</div>
                                  <div className="swiss-team-region">{t.region}</div>
                                </div>
                              </div>
                              <span className="font-display swiss-diff">{t.gameDiff}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="swiss-note">{stageOne.roundsNote}</div>
                </div>
              ) : (
                <div className="groups-wrap">
                  <div className="swiss-head">
                    <h4>{stageOne.title}</h4>
                    <p>{stageOne.subtitle}</p>
                  </div>
                  <div className="groups-grid">
                    {stageOne.groups.map((grp) => (
                      <div key={grp.name} className="group-card">
                        <div className="group-card-title font-display">{grp.name}</div>
                        <div className="group-table">
                          {grp.standings.map((row) => (
                            <div
                              key={`${grp.name}-${row.code}`}
                              className={`group-row ${row.qualified ? 'qualified' : ''}`}
                            >
                              <span className="group-rank font-display">#{row.rank}</span>
                              <div className="bk-slot-team" style={{ flex: 1 }}>
                                <TeamLogo code={row.code} size={26} />
                                <div>
                                  <div className="swiss-team-name">{row.name}</div>
                                  {row.region && (
                                    <div className="swiss-team-region">{row.region}</div>
                                  )}
                                </div>
                              </div>
                              <span className="group-wl font-display">
                                {row.wins}W – {row.losses}L
                              </span>
                              <span
                                className={`swiss-status-pill ${
                                  row.qualified ? 'qualified' : 'eliminated'
                                }`}
                              >
                                {row.qualified ? 'Playoffs' : 'Loại'}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            ) : (
              /* Visual Playoffs Bracket with SVG Connector Lines */
              <div className="bk-scroll-area">
                <div className="bk-section-label">
                  {activeBracket.lowerRounds
                    ? 'NHÁNH THẮNG (UPPER BRACKET) & CHUNG KẾT TỔNG'
                    : 'NHÁNH ĐẤU PLAYOFFS'}
                </div>
                <div className="bk-tree">
                  {activeBracket.upperRounds.map((round, rIdx) => {
                    const nextRound = activeBracket.upperRounds[rIdx + 1];
                    const nextCount = nextRound ? nextRound.matches.length : 1;
                    return (
                      <Fragment key={round.title}>
                        <div className="bk-round">
                          <div className="bk-round-title">{round.title}</div>
                          <div className="bk-round-matches">
                            {round.matches.map((m) => (
                              <BracketMatchBox
                                key={m.id}
                                match={m}
                                onClick={() => setInspectedMatch({ match: m, roundTitle: round.title })}
                              />
                            ))}
                          </div>
                        </div>
                        <BracketConnector
                          fromCount={round.matches.length}
                          toCount={nextCount}
                          accent="rgba(56, 189, 248, 0.55)"
                        />
                      </Fragment>
                    );
                  })}

                  {/* Grand Final Column */}
                  <div className="bk-round">
                    <div className="bk-round-title final">
                      <Trophy size={13} /> Chung Kết Tổng
                    </div>
                    <div className="bk-round-matches">
                      <BracketMatchBox
                        match={activeBracket.grandFinal}
                        highlightFinal
                        onClick={() =>
                          setInspectedMatch({
                            match: activeBracket.grandFinal,
                            roundTitle: 'Chung Kết Tổng',
                          })
                        }
                      />
                    </div>
                  </div>
                </div>

                {activeBracket.lowerRounds && activeBracket.lowerRounds.length > 0 && (
                  <>
                    <div className="bk-section-label lower">NHÁNH THUA (LOWER BRACKET)</div>
                    <div className="bk-tree">
                      {activeBracket.lowerRounds.map((round, rIdx) => {
                        const nextRound = activeBracket.lowerRounds?.[rIdx + 1];
                        return (
                          <Fragment key={round.title}>
                            <div className="bk-round">
                              <div className="bk-round-title">{round.title}</div>
                              <div className="bk-round-matches">
                                {round.matches.map((m) => (
                                  <BracketMatchBox
                                    key={m.id}
                                    match={m}
                                    onClick={() =>
                                      setInspectedMatch({ match: m, roundTitle: round.title })
                                    }
                                  />
                                ))}
                              </div>
                            </div>
                            {nextRound && (
                              <BracketConnector
                                fromCount={round.matches.length}
                                toCount={nextRound.matches.length}
                                accent="rgba(251, 146, 60, 0.55)"
                              />
                            )}
                          </Fragment>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        )}

        {/* Complete Chronological History Table (2017 - 2026) */}
        <div style={{ marginTop: '36px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              marginBottom: '16px',
            }}
          >
            <h3
              className="font-display"
              style={{
                fontSize: '1.25rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <History size={18} color="var(--gold)" />
              Toàn Bộ Lịch Sử {league} Từ Khởi Nguồn Đến 2026 ({historyRows.length} mùa giải)
            </h3>
          </div>

          <div className="hof-table-wrap">
            <table className="hof-table">
              <thead>
                <tr>
                  <th>Năm</th>
                  <th>Mùa giải</th>
                  <th>Vô địch</th>
                  <th>Á quân</th>
                  <th>Chung kết</th>
                  <th>Tiền thưởng</th>
                  <th>Ghi chú / Bracket</th>
                </tr>
              </thead>
              <tbody>
                {historyRows.map((row) => (
                  <tr key={`${row.league}-${row.season}`}>
                    <td className="font-display" style={{ fontWeight: 700 }}>
                      {row.year}
                    </td>
                    <td style={{ fontWeight: 600 }}>{row.season}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <TeamLogo code={row.championCode} size={28} />
                        <span
                          style={{
                            fontWeight: 700,
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                          }}
                        >
                          <Award size={13} color="var(--gold)" />
                          {row.champion}
                        </span>
                      </div>
                    </td>
                    <td>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        <TeamLogo code={row.runnerUpCode} size={24} />
                        <span>{row.runnerUp}</span>
                      </div>
                    </td>
                    <td>
                      <span className="score-pill">{row.score}</span>
                    </td>
                    <td style={{ color: 'var(--gold-bright)', fontWeight: 600 }}>
                      {row.prizePool}
                    </td>
                    <td>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          flexWrap: 'wrap',
                        }}
                      >
                        {row.bracketId && (
                          <button
                            type="button"
                            className="bk-jump-btn"
                            onClick={() => {
                              setSelectedBracketId(row.bracketId!);
                              setStageView('playoffs');
                              document
                                .getElementById('lich-su-bracket')
                                ?.scrollIntoView({ behavior: 'smooth' });
                            }}
                          >
                            <GitBranch size={12} /> Xem Bracket
                          </button>
                        )}
                        {row.note && (
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            {row.note}
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {activeBracket && (
        <BracketMatchModal
          bracket={activeBracket}
          roundTitle={inspectedMatch?.roundTitle ?? ''}
          match={inspectedMatch?.match ?? null}
          onClose={() => setInspectedMatch(null)}
        />
      )}
    </section>
  );
}
