import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { GitBranch, Home, Layers, Menu, Swords, Trophy, X } from 'lucide-react';
import { LeagueLogo } from './LeagueLogo';

const NAV_ITEMS = [
  { to: '/', label: 'Trang chủ', end: true },
  { to: '/ban-pick', label: 'Ban/Pick' },
  { to: '/bracket', label: 'Bracket & Swiss' },
  { to: '/tuong', label: 'Meta Tướng' },
  { to: '/aic-history', label: 'Lịch sử AIC' },
  { to: '/apl-history', label: 'Lịch sử APL' },
  { to: '/awc-history', label: 'Lịch sử AWC' },
  { to: '/bang-vang', label: 'Bảng Vàng' },
  { to: '/doi-tuyen', label: 'Đội tuyển' },
  { to: '/giai-dau', label: 'Giải đấu' },
];

const MOBILE_TABS = [
  { to: '/', label: 'Trang chủ', icon: Home, end: true },
  { to: '/ban-pick', label: 'Ban/Pick', icon: Swords },
  { to: '/bracket', label: 'Bracket', icon: GitBranch },
  { to: '/bang-vang', label: 'Bảng Vàng', icon: Trophy },
  { to: '/giai-dau', label: 'Giải đấu', icon: Layers },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="brand" onClick={() => setOpen(false)}>
            <LeagueLogo
              code="AOV"
              size={40}
              style={{
                borderRadius: '10px',
                border: '1px solid rgba(217, 164, 65, 0.5)',
                boxShadow: '0 0 18px rgba(217, 164, 65, 0.22)',
              }}
            />
            <div>
              <div className="brand-title">AOV Esports Hub</div>
              <div className="brand-sub">Liên Quân Mobile · 2016–2026</div>
            </div>
          </Link>

          <nav className="nav-links" aria-label="Điều hướng chính">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={open ? 'Đóng menu' : 'Mở menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <div className={`mobile-drawer ${open ? 'open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </header>

      <nav className="mobile-bottom-nav" aria-label="Điều hướng nhanh điện thoại">
        {MOBILE_TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) => `mobile-bottom-item ${isActive ? 'active' : ''}`}
              onClick={() => setOpen(false)}
            >
              <Icon size={19} />
              <span>{tab.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </>
  );
}
