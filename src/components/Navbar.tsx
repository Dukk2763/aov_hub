import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Trophy, X } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Trang chủ', end: true },
  { to: '/ban-pick', label: 'Ban/Pick' },
  { to: '/bracket', label: 'Bracket & Swiss' },
  { to: '/tuong', label: 'Meta Tướng' },
  { to: '/aic-history', label: '9 Nhà Vô Địch' },
  { to: '/doi-tuyen', label: 'Đội tuyển' },
  { to: '/giai-dau', label: 'Giải đấu' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <div className="brand-mark" aria-hidden="true">
            <Trophy size={20} />
          </div>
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
  );
}
