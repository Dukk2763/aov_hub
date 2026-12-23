import { useMemo, useState } from 'react';
import { Shield, Swords, Users } from 'lucide-react';
import { ESPORTS_TEAMS, type EsportsTeam } from '../data/tournaments';
import { TEAM_ROSTERS } from '../data/rosters';
import { TeamLogo } from './TeamLogo';

type LeagueFilter = 'ALL' | 'AOG' | 'RPL' | 'GCS' | 'ASL';

function TeamCardWithRoster({ team }: { team: EsportsTeam }) {
  const seasons = TEAM_ROSTERS[team.tag] ?? [];
  const [seasonIdx, setSeasonIdx] = useState(0);
  const currentRoster = seasons[seasonIdx] ?? seasons[0];

  return (
    <article className="team-card">
      <div className="team-head">
        <div className="team-identity">
          <TeamLogo code={team.tag} size={48} />
          <div>
            <h3 style={{ fontSize: '1.08rem', fontWeight: 700 }}>{team.name}</h3>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              {team.league} · {team.region}
            </div>
          </div>
        </div>
      </div>

      <div className="team-titles">
        {team.titles.map((title) => (
          <span key={title} className="team-title-chip">
            {title}
          </span>
        ))}
      </div>

      <div
        style={{
          fontSize: '0.86rem',
          color: 'var(--text-primary)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <Swords size={15} color={team.accent} style={{ flexShrink: 0 }} />
        <span>
          <strong>Phong cách:</strong> {team.playstyle}
        </span>
      </div>

      <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{team.signatureFact}</p>

      {/* Team Roster by Season */}
      {currentRoster && (
        <div className="roster-box">
          <div className="roster-header">
            <span className="roster-title">
              <Users size={13} color={team.accent} /> Đội hình thi đấu
            </span>
            <div className="roster-season-tabs">
              {seasons.map((s, idx) => (
                <button
                  key={s.season}
                  type="button"
                  className={`roster-season-pill ${idx === seasonIdx ? 'active' : ''}`}
                  onClick={() => setSeasonIdx(idx)}
                >
                  {s.season}
                </button>
              ))}
            </div>
          </div>

          {currentRoster.achievement && (
            <div className="roster-achievement">{currentRoster.achievement}</div>
          )}

          <div className="roster-grid">
            {currentRoster.players.map((p) => (
              <div key={`${currentRoster.season}-${p.role}`} className="roster-player">
                <span className="roster-role">{p.role}</span>
                <span className="roster-ign">{p.ign}</span>
              </div>
            ))}
          </div>

          {currentRoster.coach && (
            <div className="roster-coach">
              Huấn luyện viên: <strong>{currentRoster.coach}</strong>
            </div>
          )}
        </div>
      )}
    </article>
  );
}

export function TeamsSection() {
  const [league, setLeague] = useState<LeagueFilter>('ALL');

  const teams = useMemo(() => {
    if (league === 'ALL') return ESPORTS_TEAMS;
    return ESPORTS_TEAMS.filter((t) => t.league === league);
  }, [league]);

  return (
    <section id="doi-tuyen" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-kicker">
              <Shield size={15} /> Các thế lực lớn &amp; Đội hình theo mùa
            </div>
            <h2 className="section-title">Đội Tuyển Tiêu Biểu &amp; Thành Viên Từng Mùa</h2>
            <p className="section-subtitle">
              Khám phá đội hình 5 vị trí qua từng mùa giải (từ 2019 đến 12/2026) của các ông lớn
              tại Đấu Trường Danh Vọng (AOG), RoV Pro League (RPL), GCS và ASL.
            </p>
          </div>

          <div className="filter-bar">
            {(['ALL', 'AOG', 'RPL', 'GCS', 'ASL'] as LeagueFilter[]).map((lg) => (
              <button
                key={lg}
                type="button"
                className={`filter-tab ${league === lg ? 'active' : ''}`}
                onClick={() => setLeague(lg)}
              >
                {lg === 'ALL' ? 'Tất cả khu vực' : lg}
              </button>
            ))}
          </div>
        </div>

        <div className="teams-grid">
          {teams.map((team) => (
            <TeamCardWithRoster key={team.id} team={team} />
          ))}
        </div>
      </div>
    </section>
  );
}
