import type { BracketMatchNode, TournamentBracket } from '../data/brackets';
import type { SwissBucket, SwissTeamEntry } from '../data/stageOne';
import { AIC_2026_SWISS_MATCHES, type RawSwissMatch } from '../utils/realMatches';
import { LeagueLogo } from './LeagueLogo';
import { TeamLogo } from './TeamLogo';

interface SwissBroadcastTreeProps {
  bracket: TournamentBracket;
  title: string;
  subtitle: string;
  roundsNote: string;
  buckets: SwissBucket[];
  onSelectMatch: (match: BracketMatchNode, roundTitle: string) => void;
}

interface SwissRoundColumnData {
  key: string;
  title: string;
  dateLabel?: string;
  matchCount: number;
  matches?: RawSwissMatch[];
}

function SwissMatchRow({
  match,
  roundTitle,
  onSelectMatch,
}: {
  match?: RawSwissMatch;
  roundTitle: string;
  onSelectMatch: (match: BracketMatchNode, roundTitle: string) => void;
}) {
  if (!match) {
    return (
      <div className="sw-match-row placeholder" aria-hidden="true">
        <div className="sw-team-tile empty" />
        <span className="sw-score-mid font-display">VS</span>
        <div className="sw-team-tile empty" />
      </div>
    );
  }

  const aWon = match.teamA.score > match.teamB.score;
  const bWon = match.teamB.score > match.teamA.score;

  const handleClick = () => {
    onSelectMatch(
      {
        id: match.id,
        label: `${roundTitle} · ${match.date}`,
        teamA: { code: match.teamA.code, name: match.teamA.name, score: match.teamA.score },
        teamB: { code: match.teamB.code, name: match.teamB.name, score: match.teamB.score },
      },
      roundTitle,
    );
  };

  return (
    <button
      type="button"
      className="sw-match-row clickable"
      onClick={handleClick}
      title={`${roundTitle}: ${match.teamA.name} ${match.teamA.score}–${match.teamB.score} ${match.teamB.name} · Nhấn xem Ban/Pick`}
    >
      <div className={`sw-team-tile ${aWon ? 'won' : 'lost'}`}>
        <TeamLogo code={match.teamA.code} size={22} />
        <span className="sw-tile-code font-display">{match.teamA.code}</span>
      </div>

      <span className="sw-score-mid font-display">
        <span className={aWon ? 'win-num' : ''}>{match.teamA.score}</span>
        <span className="dash">-</span>
        <span className={bWon ? 'win-num' : ''}>{match.teamB.score}</span>
      </span>

      <div className={`sw-team-tile ${bWon ? 'won' : 'lost'}`}>
        <TeamLogo code={match.teamB.code} size={22} />
        <span className="sw-tile-code font-display">{match.teamB.code}</span>
      </div>
    </button>
  );
}

function SwissRoundBlock({
  data,
  onSelectMatch,
}: {
  data: SwissRoundColumnData;
  onSelectMatch: (match: BracketMatchNode, roundTitle: string) => void;
}) {
  const slots = data.matches
    ? data.matches
    : Array.from({ length: data.matchCount }, () => undefined);

  return (
    <div className="sw-round-block">
      <div className="sw-round-title font-display">{data.title}</div>
      <div className="sw-match-list">
        {slots.map((m, idx) => (
          <SwissMatchRow
            key={m ? m.id : `${data.key}-empty-${idx}`}
            match={m}
            roundTitle={data.title}
            onSelectMatch={onSelectMatch}
          />
        ))}
      </div>
      {data.dateLabel && <div className="sw-round-date font-display">{data.dateLabel}</div>}
    </div>
  );
}

function SwissOutcomeBox({
  status,
  record,
  teams,
}: {
  status: 'qualified' | 'eliminated';
  record: string;
  teams: SwissTeamEntry[];
}) {
  return (
    <div className={`sw-outcome-box ${status}`}>
      <div className={`sw-outcome-ribbon font-display ${status}`}>
        <span>{status === 'qualified' ? 'QUALIFIED' : 'ELIMINATED'}</span>
        <span className="sw-outcome-rec">{record}</span>
      </div>
      <div className="sw-outcome-slots">
        {teams.map((t) => (
          <div
            key={`${record}-${t.code}`}
            className={`sw-outcome-tile ${status}`}
            title={`${t.name} (${t.region}) · Hiệu số ván: ${t.gameDiff}`}
          >
            <TeamLogo code={t.code} size={26} />
            <span className="sw-outcome-code font-display">{t.code}</span>
            <span className="sw-outcome-diff">{t.gameDiff}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SwissBroadcastTree({
  bracket,
  title,
  subtitle,
  roundsNote,
  buckets,
  onSelectMatch,
}: SwissBroadcastTreeProps) {
  const hasRealSwiss = bracket.id === 'aic-2026';
  const sm = hasRealSwiss ? AIC_2026_SWISS_MATCHES : null;

  const byRecord = (rec: SwissBucket['record']) =>
    buckets.find((b) => b.record === rec)?.teams ?? [];

  const r00: SwissRoundColumnData = {
    key: '0-0',
    title: 'ROUND 0-0 (BO3)',
    dateLabel: hasRealSwiss ? 'DEC 3–4' : 'VÒNG 1',
    matchCount: 8,
    matches: sm ? sm.slice(0, 8) : undefined,
  };
  const r10: SwissRoundColumnData = {
    key: '1-0',
    title: 'ROUND 1-0 (BO3)',
    dateLabel: hasRealSwiss ? 'DEC 5' : 'VÒNG 2 · THẮNG',
    matchCount: 4,
    matches: sm ? sm.slice(8, 12) : undefined,
  };
  const r01: SwissRoundColumnData = {
    key: '0-1',
    title: 'ROUND 0-1 (BO3)',
    dateLabel: hasRealSwiss ? 'DEC 6' : 'VÒNG 2 · THUA',
    matchCount: 4,
    matches: sm ? sm.slice(12, 16) : undefined,
  };
  const r20: SwissRoundColumnData = {
    key: '2-0',
    title: 'ROUND 2-0 (BO5)',
    dateLabel: hasRealSwiss ? 'DEC 7' : 'VÒNG 3 · THĂNG HẠNG',
    matchCount: 2,
    matches: sm ? sm.slice(16, 18) : undefined,
  };
  const r11: SwissRoundColumnData = {
    key: '1-1',
    title: 'ROUND 1-1 (BO3)',
    dateLabel: hasRealSwiss ? 'DEC 7–8' : 'VÒNG 3 · TRUNG BÌNH',
    matchCount: 4,
    matches: sm ? sm.slice(18, 22) : undefined,
  };
  const r02: SwissRoundColumnData = {
    key: '0-2',
    title: 'ROUND 0-2 (BO5)',
    dateLabel: hasRealSwiss ? 'DEC 8' : 'VÒNG 3 · SINH TỬ',
    matchCount: 2,
    matches: sm ? sm.slice(22, 24) : undefined,
  };
  const r21: SwissRoundColumnData = {
    key: '2-1',
    title: 'ROUND 2-1 (BO5)',
    dateLabel: hasRealSwiss ? 'DEC 10' : 'VÒNG 4 · THĂNG HẠNG',
    matchCount: 3,
    matches: sm ? sm.slice(24, 27) : undefined,
  };
  const r12: SwissRoundColumnData = {
    key: '1-2',
    title: 'ROUND 1-2 (BO5)',
    dateLabel: hasRealSwiss ? 'DEC 11' : 'VÒNG 4 · SINH TỬ',
    matchCount: 3,
    matches: sm ? sm.slice(27, 30) : undefined,
  };
  const r22: SwissRoundColumnData = {
    key: '2-2',
    title: 'ROUND 2-2 (BO5)',
    dateLabel: hasRealSwiss ? 'DEC 12–13' : 'VÒNG 5 · QUYẾT ĐỊNH',
    matchCount: 3,
    matches: sm ? sm.slice(30, 33) : undefined,
  };

  return (
    <div className="sw-stage-wrapper">
      <div className="swiss-head" style={{ marginBottom: '12px' }}>
        <h4>{title}</h4>
        <p>{subtitle}</p>
      </div>

      <div className="pb-mobile-hint">
        Vuốt ngang để xem toàn bộ sơ đồ 5 vòng Swiss Stage →
        {hasRealSwiss ? ' (Nhấn từng trận xem Ban/Pick)' : ''}
      </div>

      <div className="sw-scroll-x">
        <div className="sw-broadcast-board">
          {/* Top-left Branding */}
          <div className="sw-top-bar">
            <div className="pb-brand-left">
              <LeagueLogo code={bracket.league} size={30} />
              <div className="pb-brand-text">
                <span className="pb-season-tag font-display">{bracket.season}</span>
                <span className="pb-season-sub">
                  {hasRealSwiss
                    ? '33 trận thật · Nhấn từng trận xem Ban/Pick'
                    : 'Sơ đồ tiến trình 5 vòng · 16 đội → Top 8 Playoffs'}
                </span>
              </div>
            </div>
            <div className="sw-legend">
              <span className="sw-legend-item qual">● 3 Thắng: Vào Playoffs</span>
              <span className="sw-legend-item elim">● 3 Thua: Bị loại</span>
            </div>
          </div>

          {/* 6-Column Progression Tree with Orthogonal Connectors */}
          <div className="sw-tree-grid">
            {/* Column 1: Round 0-0 */}
            <div className="sw-col col-1">
              <SwissRoundBlock data={r00} onSelectMatch={onSelectMatch} />
            </div>

            {/* Connector 1 -> 2 */}
            <div className="sw-conn" aria-hidden="true">
              <svg viewBox="0 0 28 100" preserveAspectRatio="none">
                <path
                  d="M 0 50 H 14 V 25 H 28 M 14 50 V 75 H 28"
                  fill="none"
                  stroke="rgba(255,255,255,0.45)"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>

            {/* Column 2: Round 1-0 & 0-1 */}
            <div className="sw-col col-2">
              <SwissRoundBlock data={r10} onSelectMatch={onSelectMatch} />
              <SwissRoundBlock data={r01} onSelectMatch={onSelectMatch} />
            </div>

            {/* Connector 2 -> 3 */}
            <div className="sw-conn" aria-hidden="true">
              <svg viewBox="0 0 28 100" preserveAspectRatio="none">
                <path
                  d="M 0 25 H 14 V 14 H 28 M 14 25 V 46 H 28 M 0 75 H 14 V 54 H 28 M 14 75 V 86 H 28"
                  fill="none"
                  stroke="rgba(255,255,255,0.45)"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>

            {/* Column 3: Round 2-0, 1-1, 0-2 */}
            <div className="sw-col col-3">
              <SwissRoundBlock data={r20} onSelectMatch={onSelectMatch} />
              <SwissRoundBlock data={r11} onSelectMatch={onSelectMatch} />
              <SwissRoundBlock data={r02} onSelectMatch={onSelectMatch} />
            </div>

            {/* Connector 3 -> 4 */}
            <div className="sw-conn" aria-hidden="true">
              <svg viewBox="0 0 28 100" preserveAspectRatio="none">
                <path
                  d="M 0 14 H 14 V 7 H 28 M 14 14 V 33 H 28 M 0 50 H 10 V 37 H 28 M 10 50 V 63 H 28 M 0 86 H 14 V 67 H 28 M 14 86 V 93 H 28"
                  fill="none"
                  stroke="rgba(255,255,255,0.45)"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>

            {/* Column 4: QUALIFIED (3-0), Round 2-1, Round 1-2, ELIMINATED (0-3) */}
            <div className="sw-col col-4">
              <SwissOutcomeBox status="qualified" record="3–0" teams={byRecord('3–0')} />
              <SwissRoundBlock data={r21} onSelectMatch={onSelectMatch} />
              <SwissRoundBlock data={r12} onSelectMatch={onSelectMatch} />
              <SwissOutcomeBox status="eliminated" record="0–3" teams={byRecord('0–3')} />
            </div>

            {/* Connector 4 -> 5 */}
            <div className="sw-conn" aria-hidden="true">
              <svg viewBox="0 0 28 100" preserveAspectRatio="none">
                <path
                  d="M 0 35 H 14 V 18 H 28 M 14 35 V 48 H 28 M 0 65 H 14 V 52 H 28 M 14 65 V 82 H 28"
                  fill="none"
                  stroke="rgba(255,255,255,0.45)"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>

            {/* Column 5: QUALIFIED (3-1), Round 2-2, ELIMINATED (1-3) */}
            <div className="sw-col col-5">
              <SwissOutcomeBox status="qualified" record="3–1" teams={byRecord('3–1')} />
              <SwissRoundBlock data={r22} onSelectMatch={onSelectMatch} />
              <SwissOutcomeBox status="eliminated" record="1–3" teams={byRecord('1–3')} />
            </div>

            {/* Connector 5 -> 6 */}
            <div className="sw-conn" aria-hidden="true">
              <svg viewBox="0 0 28 100" preserveAspectRatio="none">
                <path
                  d="M 0 50 H 14 V 26 H 28 M 14 50 V 72 H 28"
                  fill="none"
                  stroke="rgba(255,255,255,0.45)"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>

            {/* Column 6: QUALIFIED (3-2), Emblem, ELIMINATED (2-3) */}
            <div className="sw-col col-6">
              <SwissOutcomeBox status="qualified" record="3–2" teams={byRecord('3–2')} />
              <div className="sw-center-crest" aria-hidden="true">
                <LeagueLogo code={bracket.league} size={46} />
              </div>
              <SwissOutcomeBox status="eliminated" record="2–3" teams={byRecord('2–3')} />
            </div>
          </div>

          {/* Bottom Broadcast Title Banner */}
          <div className="sw-bottom-bar">
            <span className="sw-note-inline">{roundsNote}</span>
            <div className="sw-big-title font-display" aria-label="Swiss Stage">
              <span className="gold">SWISS</span>
              <span className="spark" aria-hidden="true">
                ✦
              </span>
              <span className="white">STAGE</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
