import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Flame,
  GitBranch,
  Home,
  Layers,
  Menu,
  Shield,
  Sparkles,
  Swords,
  Trophy,
  X,
} from 'lucide-react';
import { LeagueLogo } from './LeagueLogo';

const PRIMARY_NAV = [
  { to: '/', label: 'Trang chủ', end: true, icon: Home },
  { to: '/ban-pick', label: 'Ban/Pick', icon: Swords },
  { to: '/bracket', label: 'Bracket', icon: GitBranch },
  { to: '/bang-vang', label: 'Bảng Vàng', icon: Trophy },
  { to: '/doi-tuyen', label: 'Đội tuyển', icon: Shield },
  { to: '/tuong', label: 'Meta Tướng', icon: Sparkles },
  { to: '/giai-dau', label: 'Giải đấu', icon: Layers },
];

const HISTORY_SUB_ITEMS = [
  { to: '/aic-history', label: 'Lịch sử AIC', sub: '9 Nhà Vô Địch (2017–2025)', code: 'AIC' },
  { to: '/apl-history', label: 'Lịch sử APL', sub: '6 Nhà Vô Địch (2020–2026)', code: 'APL' },
  { to: '/awc-history', label: 'Di sản TOG & AWC', sub: '4 Nhà Vô Địch (2017–2021)', code: 'AWC' },
];

const MOBILE_TABS = [
  { to: '/', label: 'Trang chủ', icon: Home, end: true },
  { to: '/ban-pick', label: 'Ban/Pick', icon: Swords },
  { to: '/bracket', label: 'Bracket', icon: GitBranch },
  { to: '/aic-history', label: 'Lịch sử', icon: Flame },
  { to: '/giai-dau', label: 'Giải đấu', icon: Layers },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  const isHistoryActive =
    pathname === '/aic-history' || pathname === '/apl-history' || pathname === '/awc-history';

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setHistoryOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      <header className="navbar">
        <div className="container navbar-inner">
          <Link
            to="/"
            className="brand"
            onClick={() => {
              setOpen(false);
              setHistoryOpen(false);
            }}
          >
            <LeagueLogo
              code="AOV"
              size={38}
              style={{
                borderRadius: '10px',
                border: '1px solid rgba(217, 164, 65, 0.5)',
                boxShadow: '0 0 16px rgba(217, 164, 65, 0.22)',
              }}
            />
            <div style={{ minWidth: 0 }}>
              <div className="brand-title">AOV Esports Hub</div>
              <div className="brand-sub">Liên Quân Mobile · 2016–2026</div>
            </div>
          </Link>

          <nav className="nav-links" aria-label="Điều hướng chính">
            {PRIMARY_NAV.slice(0, 3).map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setHistoryOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}

            <div className="nav-dropdown" ref={dropdownRef}>
              <button
                type="button"
                className={`nav-link nav-dropdown-trigger ${isHistoryActive ? 'active' : ''}`}
                aria-expanded={historyOpen}
                onClick={() => setHistoryOpen((v) => !v)}
              >
                Lịch sử <ChevronDown size={14} className={historyOpen ? 'rotated' : ''} />
              </button>

              {historyOpen && (
                <div className="nav-dropdown-menu" role="menu">
                  {HISTORY_SUB_ITEMS.map((sub) => (
                    <NavLink
                      key={sub.to}
                      to={sub.to}
                      className={({ isActive }) => `nav-dropdown-item ${isActive ? 'active' : ''}`}
                      onClick={() => setHistoryOpen(false)}
                    >
                      <LeagueLogo code={sub.code} size={30} />
                      <div>
                        <div className="nav-dropdown-title">{sub.label}</div>
                        <div className="nav-dropdown-sub">{sub.sub}</div>
                      </div>
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            {PRIMARY_NAV.slice(3).map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setHistoryOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={open ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <div className={`mobile-drawer ${open ? 'open' : ''}`}>
          <div className="mobile-drawer-section-label">Chuyên mục chính</div>
          <div className="mobile-drawer-grid">
            {PRIMARY_NAV.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => `mobile-drawer-tile ${isActive ? 'active' : ''}`}
                  onClick={() => setOpen(false)}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>

          <div className="mobile-drawer-section-label" style={{ marginTop: '10px' }}>
            Bộ sưu tập lịch sử vô địch
          </div>
          <div className="mobile-drawer-history">
            {HISTORY_SUB_ITEMS.map((sub) => (
              <NavLink
                key={sub.to}
                to={sub.to}
                className={({ isActive }) => `nav-dropdown-item ${isActive ? 'active' : ''}`}
                onClick={() => setOpen(false)}
              >
                <LeagueLogo code={sub.code} size={28} />
                <div>
                  <div className="nav-dropdown-title">{sub.label}</div>
                  <div className="nav-dropdown-sub">{sub.sub}</div>
                </div>
              </NavLink>
            ))}
          </div>
        </div>
      </header>

      <nav className="mobile-bottom-nav" aria-label="Điều hướng nhanh điện thoại">
        {MOBILE_TABS.map((tab) => {
          const Icon = tab.icon;
          const activeOverride = tab.to === '/aic-history' && isHistoryActive;
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                `mobile-bottom-item ${isActive || activeOverride ? 'active' : ''}`
              }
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
