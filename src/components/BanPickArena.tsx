import { Ban, Clock, Crown, Lock, Unlock } from 'lucide-react';
import { ROLE_LABELS } from '../data/matches';
import type { VerifiedGameRecord } from '../utils/realMatches';
import { HeroPortrait } from './HeroPortrait';
import { TeamLogo } from './TeamLogo';

interface BanPickArenaProps {
  game: VerifiedGameRecord;
  gameIndex: number;
  lockedPools: {
    blue: string[];
    red: string[];
  };
  keyPrefix?: string;
}

export function BanPickArena({
  game,
  gameIndex,
  lockedPools,
  keyPrefix = 'bp',
}: BanPickArenaProps) {
  const blueWon = game.winnerCode === game.blue.teamCode;
  const redWon = game.winnerCode === game.red.teamCode;

  return (
    <div className="bp-arena">
      {/* Compact Broadcast Game Header */}
      <div className="bp-gamebar">
        <div className="bp-gamebar-left">
          <span className="bp-game-badge font-display">VÁN {game.gameNumber}</span>
          {game.isFullUnlock && (
            <span className="bp-unlock-chip">
              <Unlock size={12} /> Mở khóa toàn bộ
            </span>
          )}
        </div>

        <div className="bp-gamebar-meta">
          {game.mvpPlayer && (
            <span className="bp-meta-pill mvp">
              <Crown size={12} />
              <span>MVP: {game.mvpPlayer}</span>
            </span>
          )}
          <span className="bp-meta-pill time">
            <Clock size={12} />
            <span>{game.duration || '—'}</span>
          </span>
        </div>
      </div>

      {/* Unified Blue vs Red Draft Stage */}
      <div className="bp-stage">
        {/* Blue Side */}
        <div className={`bp-side-panel blue ${blueWon ? 'won' : ''}`}>
          <div className="bp-side-top">
            <div className="bp-team-id">
              <TeamLogo code={game.blue.teamCode} size={34} />
              <div className="bp-team-meta">
                <span className="bp-side-label blue">ĐỘI XANH</span>
                <div className="bp-team-code font-display">
                  <span>{game.blue.teamCode}</span>
                  {blueWon && <span className="bp-win-tag">WIN</span>}
                </div>
              </div>
            </div>

            <div className="bp-ban-block">
              <span className="bp-ban-label">
                <Ban size={11} /> CẤM
              </span>
              <div className="bp-ban-strip" aria-label="Tướng cấm đội xanh">
                {game.blue.bans.map((hero, bi) => (
                  <div key={`${keyPrefix}-bb-${hero}-${bi}`} className="bp-ban-slot" title={`Cấm: ${hero}`}>
                    <HeroPortrait name={hero} />
                    <span className="bp-ban-slash" aria-hidden="true" />
                    <span className="bp-ban-badge" aria-hidden="true">
                      <Ban size={9} />
                    </span>
                    <span className="bp-ban-name">{hero}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bp-picks-row blue">
            {game.blue.picks.map((hero, idx) => (
              <div
                key={`${keyPrefix}-bp-${hero}-${idx}`}
                className="bp-hero-card blue"
                title={`${ROLE_LABELS[idx] ?? ''}: ${hero}`}
              >
                <HeroPortrait name={hero} />
                <div className="bp-hero-scrim" />
                <div className="bp-hero-footer">
                  <span className="bp-hero-role blue">{ROLE_LABELS[idx]}</span>
                  <div className="bp-hero-name font-display">{hero}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Center VS Divider */}
        <div className="bp-vs-divider" aria-hidden="true">
          <span className="bp-vs-line" />
          <span className="bp-vs-badge font-display">VS</span>
          <span className="bp-vs-line" />
        </div>

        {/* Red Side */}
        <div className={`bp-side-panel red ${redWon ? 'won' : ''}`}>
          <div className="bp-side-top">
            <div className="bp-team-id">
              <TeamLogo code={game.red.teamCode} size={34} />
              <div className="bp-team-meta">
                <span className="bp-side-label red">ĐỘI ĐỎ</span>
                <div className="bp-team-code font-display">
                  <span>{game.red.teamCode}</span>
                  {redWon && <span className="bp-win-tag">WIN</span>}
                </div>
              </div>
            </div>

            <div className="bp-ban-block">
              <span className="bp-ban-label">
                <Ban size={11} /> CẤM
              </span>
              <div className="bp-ban-strip" aria-label="Tướng cấm đội đỏ">
                {game.red.bans.map((hero, bi) => (
                  <div key={`${keyPrefix}-rb-${hero}-${bi}`} className="bp-ban-slot" title={`Cấm: ${hero}`}>
                    <HeroPortrait name={hero} />
                    <span className="bp-ban-slash" aria-hidden="true" />
                    <span className="bp-ban-badge" aria-hidden="true">
                      <Ban size={9} />
                    </span>
                    <span className="bp-ban-name">{hero}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bp-picks-row red">
            {game.red.picks.map((hero, idx) => (
              <div
                key={`${keyPrefix}-rp-${hero}-${idx}`}
                className="bp-hero-card red"
                title={`${ROLE_LABELS[idx] ?? ''}: ${hero}`}
              >
                <HeroPortrait name={hero} />
                <div className="bp-hero-scrim" />
                <div className="bp-hero-footer">
                  <span className="bp-hero-role red">{ROLE_LABELS[idx]}</span>
                  <div className="bp-hero-name font-display">{hero}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Global Ban-Pick Locked Pool */}
      <div className="bp-gbp-strip">
        {game.isFullUnlock ? (
          <div className="bp-unlock-banner">
            <Unlock size={14} />
            <strong>VÁN 7 ĐỊNH MỆNH — MỞ KHÓA TOÀN BỘ TƯỚNG!</strong>
          </div>
        ) : gameIndex === 0 ? (
          <div className="bp-locked-empty">
            <Unlock size={13} /> Ván 1 mở màn — chưa có tướng bị khóa theo Global Ban-Pick.
          </div>
        ) : (
          <div className="bp-locked-cols">
            <div className="bp-locked-group">
              <span className="bp-locked-title blue">
                <Lock size={12} /> {game.blue.teamCode} đã khóa ({lockedPools.blue.length})
              </span>
              <div className="bp-locked-avatars">
                {lockedPools.blue.map((h, i) => (
                  <span key={`${keyPrefix}-bl-${h}-${i}`} className="bp-locked-chip">
                    <HeroPortrait name={h} className="bp-locked-thumb" />
                    <span>{h}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="bp-locked-group right">
              <span className="bp-locked-title red">
                <Lock size={12} /> {game.red.teamCode} đã khóa ({lockedPools.red.length})
              </span>
              <div className="bp-locked-avatars right">
                {lockedPools.red.map((h, i) => (
                  <span key={`${keyPrefix}-rl-${h}-${i}`} className="bp-locked-chip">
                    <HeroPortrait name={h} className="bp-locked-thumb" />
                    <span>{h}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
