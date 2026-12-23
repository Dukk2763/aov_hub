import type { BracketMatchNode, BracketRound, TournamentBracket } from '../data/brackets';
import { LeagueLogo } from './LeagueLogo';
import { TeamLogo } from './TeamLogo';

interface PlayoffsBroadcastBracketProps {
  bracket: TournamentBracket;
  onSelectMatch: (match: BracketMatchNode, roundTitle: string) => void;
}

const PLACEHOLDER_CODES = new Set(['TBD', 'M11W', 'M11L', 'M12W', 'M13W', 'W1', 'W2', 'L1', 'L2']);

function isPlaceholderTeam(code: string): boolean {
  const clean = code.trim().toUpperCase();
  return PLACEHOLDER_CODES.has(clean) || /^M\d+[WL]$/.test(clean);
}

function groupMatchesByHeader(round: BracketRound): { header: string; matches: BracketMatchNode[] }[] {
  const hasCustomDates = round.matches.some((m) => Boolean(m.dateHeader));
  if (!hasCustomDates) {
    return [{ header: round.title, matches: round.matches }];
  }
  const groups: { header: string; matches: BracketMatchNode[] }[] = [];
  for (const m of round.matches) {
    const hdr = m.dateHeader || round.title;
    const last = groups[groups.length - 1];
    if (last && last.header === hdr) {
      last.matches.push(m);
    } else {
      groups.push({ header: hdr, matches: [m] });
    }
  }
  return groups;
}

function BroadcastMatchBar({
  match,
  roundTitle,
  onClick,
}: {
  match: BracketMatchNode;
  roundTitle: string;
  onClick: () => void;
}) {
  const numA = typeof match.teamA.score === 'number' ? match.teamA.score : -1;
  const numB = typeof match.teamB.score === 'number' ? match.teamB.score : -1;
  const aWon = !match.upcoming && numA > numB;
  const bWon = !match.upcoming && numB > numA;
  const aLost = !match.upcoming && bWon;
  const bLost = !match.upcoming && aWon;
  const aPlaceholder = isPlaceholderTeam(match.teamA.code);
  const bPlaceholder = isPlaceholderTeam(match.teamB.code);

  const showScores = !match.upcoming && (numA >= 0 || numB >= 0);

  return (
    <button
      type="button"
      className={`pb-match-bar ${match.upcoming ? 'upcoming' : ''}`}
      onClick={onClick}
      title={`${roundTitle}: ${match.teamA.name} vs ${match.teamB.name} — Nhấn xem Ban/Pick`}
    >
      {/* Left Team */}
      <div className={`pb-side left ${aWon ? 'won' : ''} ${aLost ? 'lost' : ''}`}>
        {!aPlaceholder && <TeamLogo code={match.teamA.code} size={16} />}
        <span className="pb-team-code font-display">{match.teamA.code}</span>
        {showScores && <span className="pb-score font-display">{match.teamA.score}</span>}
      </div>

      {/* Center Match Code / Time */}
      <div className="pb-center-meta">
        {match.matchCode ? (
          <>
            <span className="pb-match-code font-display">{match.matchCode}</span>
            {match.time && <span className="pb-match-time">{match.time}</span>}
          </>
        ) : match.label ? (
          <span className="pb-match-time">{match.label}</span>
        ) : (
          <span className="pb-match-code font-display">VS</span>
        )}
      </div>

      {/* Right Team */}
      <div className={`pb-side right ${bWon ? 'won' : ''} ${bLost ? 'lost' : ''}`}>
        {showScores && <span className="pb-score font-display">{match.teamB.score}</span>}
        <span className="pb-team-code font-display">{match.teamB.code}</span>
        {!bPlaceholder && <TeamLogo code={match.teamB.code} size={16} />}
      </div>
    </button>
  );
}

export function PlayoffsBroadcastBracket({
  bracket,
  onSelectMatch,
}: PlayoffsBroadcastBracketProps) {
  const hasLower = Boolean(bracket.lowerRounds && bracket.lowerRounds.length > 0);
  const maxCols = Math.max(bracket.upperRounds.length, bracket.lowerRounds?.length ?? 0);
  const boardMinWidth = Math.max(920, maxCols * 204 + 250);

  const gf = bracket.grandFinal;
  const gfNumA = typeof gf.teamA.score === 'number' ? gf.teamA.score : -1;
  const gfNumB = typeof gf.teamB.score === 'number' ? gf.teamB.score : -1;
  const gfAWon = !gf.upcoming && gfNumA > gfNumB;
  const gfBWon = !gf.upcoming && gfNumB > gfNumA;
  const gfAPlaceholder = isPlaceholderTeam(gf.teamA.code);
  const gfBPlaceholder = isPlaceholderTeam(gf.teamB.code);

  return (
    <div className="pb-stage-wrapper">
      <div className="pb-mobile-hint">Vuốt ngang để xem đầy đủ sơ đồ nhánh Playoffs →</div>

      <div className="pb-scroll-x">
        <div className="pb-broadcast-board" style={{ minWidth: `${boardMinWidth}px` }}>
          {/* Top Broadcast Header */}
          <div className="pb-top-banner">
            <div className="pb-brand-left">
              <LeagueLogo code={bracket.league} size={32} />
              <div className="pb-brand-text">
                <span className="pb-season-tag font-display">{bracket.season}</span>
                <span className="pb-season-sub">{bracket.formatLabel}</span>
              </div>
            </div>

            <div className="pb-stage-title font-display" aria-label="Playoffs Stage">
              <span className="accent">PLAYOFFS</span>
              <span className="white">STAGE</span>
            </div>
          </div>

          {/* Main Grid: Left (Winner + Loser Brackets) | Right (Full-Height Grand Final) */}
          <div className="pb-main-grid">
            <div className="pb-brackets-stack">
              {/* WINNER BRACKET */}
              <div className="pb-band winner">
                <div className="pb-rail font-display" aria-hidden="true">
                  {hasLower ? (
                    <>
                      <span>WINNER</span>
                      <span>BRACKET</span>
                    </>
                  ) : (
                    <>
                      <span>PLAYOFFS</span>
                      <span>BRACKET</span>
                    </>
                  )}
                </div>

                <div
                  className="pb-rounds-grid"
                  style={{ gridTemplateColumns: `repeat(${maxCols}, minmax(190px, 1fr))` }}
                >
                  {bracket.upperRounds.map((round) => {
                    const groups = groupMatchesByHeader(round);
                    return (
                      <div key={`ub-${round.title}`} className="pb-round-col">
                        {groups.map((grp, gIdx) => (
                          <div key={`ubg-${round.title}-${gIdx}`} className="pb-day-group">
                            <div className="pb-day-header font-display">{grp.header}</div>
                            <div className="pb-day-matches">
                              {grp.matches.map((m) => (
                                <BroadcastMatchBar
                                  key={m.id}
                                  match={m}
                                  roundTitle={round.title}
                                  onClick={() => onSelectMatch(m, round.title)}
                                />
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* LOSER BRACKET */}
              {hasLower && bracket.lowerRounds && (
                <div className="pb-band loser">
                  <div className="pb-rail font-display" aria-hidden="true">
                    <span>LOSER</span>
                    <span>BRACKET</span>
                  </div>

                  <div
                    className="pb-rounds-grid"
                    style={{ gridTemplateColumns: `repeat(${maxCols}, minmax(190px, 1fr))` }}
                  >
                    {bracket.lowerRounds.map((round) => {
                      const groups = groupMatchesByHeader(round);
                      return (
                        <div key={`lb-${round.title}`} className="pb-round-col">
                          {groups.map((grp, gIdx) => (
                            <div key={`lbg-${round.title}-${gIdx}`} className="pb-day-group">
                              <div className="pb-day-header font-display">{grp.header}</div>
                              <div className="pb-day-matches">
                                {grp.matches.map((m) => (
                                  <BroadcastMatchBar
                                    key={m.id}
                                    match={m}
                                    roundTitle={round.title}
                                    onClick={() => onSelectMatch(m, round.title)}
                                  />
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT SPOTLIGHT: GRAND FINAL */}
            <div className="pb-gf-column">
              <div className="pb-day-header gf font-display">
                {gf.dateHeader || gf.label || 'BO7 · CHUNG KẾT TỔNG'}
              </div>

              <button
                type="button"
                className="pb-gf-showcase"
                onClick={() => onSelectMatch(gf, 'Chung Kết Tổng')}
                title="Nhấn xem chi tiết Chung Kết Tổng & Ban/Pick"
              >
                {gf.time && <div className="pb-gf-time font-display">{gf.time}</div>}

                <div className="pb-gf-title font-display">
                  <span>GRAND</span>
                  <span>FINAL</span>
                </div>

                {/* Finalist A */}
                <div className={`pb-gf-team ${gfAWon ? 'champion' : gfBWon ? 'runner' : ''}`}>
                  {!gfAPlaceholder && <TeamLogo code={gf.teamA.code} size={40} />}
                  <span className="pb-gf-code font-display">{gf.teamA.code}</span>
                  {!gf.upcoming && gfNumA >= 0 && (
                    <span className="pb-gf-score font-display">{gf.teamA.score}</span>
                  )}
                </div>

                {/* Central Emblem */}
                <div className="pb-gf-crest" aria-hidden="true">
                  <LeagueLogo code={bracket.league} size={38} />
                </div>

                {/* Finalist B */}
                <div className={`pb-gf-team ${gfBWon ? 'champion' : gfAWon ? 'runner' : ''}`}>
                  {!gfBPlaceholder && <TeamLogo code={gf.teamB.code} size={40} />}
                  <span className="pb-gf-code font-display">{gf.teamB.code}</span>
                  {!gf.upcoming && gfNumB >= 0 && (
                    <span className="pb-gf-score font-display">{gf.teamB.score}</span>
                  )}
                </div>

                <span className="pb-gf-cta">Xem Ban/Pick →</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
