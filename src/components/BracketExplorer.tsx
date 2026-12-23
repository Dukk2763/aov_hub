import { useMemo, useState } from 'react';
import {
  Award,
  Calendar,
  GitBranch,
  History,
  Layers,
  MapPin,
  Trophy,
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
import { PlayoffsBroadcastBracket } from './PlayoffsBroadcastBracket';
import { SwissBroadcastTree } from './SwissBroadcastTree';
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
                <SwissBroadcastTree
                  bracket={activeBracket}
                  title={stageOne.title}
                  subtitle={stageOne.subtitle}
                  roundsNote={stageOne.roundsNote}
                  buckets={stageOne.buckets}
                  onSelectMatch={(match, roundTitle) => setInspectedMatch({ match, roundTitle })}
                />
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
              /* Broadcast Playoffs Stage Graphic */
              <PlayoffsBroadcastBracket
                bracket={activeBracket}
                onSelectMatch={(match, roundTitle) => setInspectedMatch({ match, roundTitle })}
              />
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
