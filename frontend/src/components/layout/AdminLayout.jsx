import { NavLink } from 'react-router-dom';
import {
  IconHome,
  IconMovie,
  IconVersions,
  IconBuilding,
  IconCalendarEvent,
  IconTicket,
  IconUsers,
  IconLogout,
  IconBell,
  IconSearch,
} from '@tabler/icons-react';
import { useAuth } from '../../context/AuthContext';
import { getAdminInitials, getAdminName } from '../../utils/format';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Home', icon: IconHome, end: true },
  { to: '/dashboard/movies', label: 'Movies', icon: IconMovie },
  { to: '/dashboard/variants', label: 'Variants', icon: IconVersions },
  { to: '/dashboard/theatres', label: 'Theatres', icon: IconBuilding },
  { to: '/dashboard/showtimes', label: 'Showtimes', icon: IconCalendarEvent },
  { to: '/dashboard/bookings', label: 'Bookings', icon: IconTicket },
  { to: '/dashboard/users', label: 'Users', icon: IconUsers },
];

export default function AdminLayout({ children }) {
  const { account, logout } = useAuth();

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--bg-base)' }}>
      <aside
        style={{
          width: 'var(--sidebar-width)',
          background: 'var(--bg-surface)',
          borderRight: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          flexShrink: 0,
        }}
      >
        <div style={{ padding: '24px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
            <div
              style={{
                width: 36,
                height: 36,
                background: 'var(--accent)',
                color: 'var(--accent-text)',
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: 14,
              }}
            >
              CC
            </div>
            <span style={{ fontWeight: 700, fontSize: 14, letterSpacing: 1 }}>CINEMACITY</span>
          </div>

          {account && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '12px 14px',
                background: 'var(--bg-input)',
                borderRadius: 10,
                marginBottom: 8,
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  background: 'var(--accent)',
                  color: 'var(--accent-text)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: 13,
                  flexShrink: 0,
                }}
              >
                {getAdminInitials(account)}
              </div>
              <div style={{ overflow: 'hidden' }}>
                <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {getAdminName(account)}
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'capitalize' }}>
                  {account.role?.toLowerCase()}
                </div>
              </div>
            </div>
          )}
        </div>

        <nav style={{ flex: 1, padding: '0 12px', display: 'flex', flexDirection: 'column', gap: 4 }}>
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 14px',
                borderRadius: 10,
                fontSize: 14,
                fontWeight: 500,
                color: isActive ? 'var(--accent-text)' : 'var(--text-muted)',
                background: isActive ? 'var(--accent)' : 'transparent',
                transition: 'background 0.15s, color 0.15s',
              })}
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div style={{ padding: '16px 12px 24px' }}>
          <button
            className="btn btn-ghost"
            onClick={logout}
            style={{ width: '100%', justifyContent: 'flex-start', gap: 10 }}
          >
            <IconLogout size={18} />
            Logout
          </button>
        </div>
      </aside>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <header
          style={{
            height: 64,
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 32px',
            gap: 16,
            flexShrink: 0,
            background: 'var(--bg-base)',
          }}
        >
          <div style={{ position: 'relative', flex: 1, maxWidth: 360 }}>
            <IconSearch
              size={16}
              style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
            />
            <input
              type="text"
              placeholder="Search..."
              style={{ paddingLeft: 40, borderRadius: 20, background: 'var(--bg-input)', width: '100%' }}
            />
          </div>
          <div style={{ position: 'relative', marginLeft: 'auto' }}>
            <button className="btn btn-ghost" style={{ padding: 8 }}>
              <IconBell size={20} />
            </button>
            <span
              style={{
                position: 'absolute',
                top: 6,
                right: 6,
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: 'var(--accent)',
              }}
            />
          </div>
        </header>

        <main className="page-content">{children}</main>
      </div>
    </div>
  );
}
