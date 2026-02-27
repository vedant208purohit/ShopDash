import { NavLink } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const links = [
  { to: '/dashboard', label: 'Home', icon: '🏠' },
  { to: '/dashboard/products', label: 'Products', icon: '📦' },
  { to: '/dashboard/cart', label: 'Cart', icon: '🛒' },
  { to: '/dashboard/profile', label: 'Profile', icon: '👤' },
];

export default function Sidebar({ open, onClose }) {
  const { logout, sessionRemainingTime } = useAuth();

  const formatTime = (ms) => {
    const totalSeconds = Math.max(0, Math.floor(ms / 1000));
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const isLow = sessionRemainingTime < 60000;

  const linkClasses = ({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition ${
      isActive
        ? 'bg-indigo-600 text-white'
        : 'text-gray-600 hover:bg-indigo-50 hover:text-indigo-600'
    }`;

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 flex h-full w-64 flex-col border-r border-gray-200 bg-white transition-transform duration-300 md:static md:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
          <span className="text-lg font-bold text-indigo-600">ShopDash</span>
          <button
            onClick={onClose}
            className="cursor-pointer rounded p-1 text-gray-400 hover:text-gray-600 md:hidden"
          >
            ✕
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-3 py-4">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/dashboard'}
              className={linkClasses}
              onClick={onClose}
            >
              <span className="text-lg">{link.icon}</span>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Session timer (mobile only) */}
        <div className="border-t border-gray-200 px-4 py-3 sm:hidden">
          <span
            className={`block rounded-full px-3 py-1 text-center text-xs font-semibold ${
              isLow ? 'animate-pulse bg-red-100 text-red-600' : 'bg-indigo-50 text-indigo-600'
            }`}
          >
            Session: {formatTime(sessionRemainingTime)}
          </span>
        </div>

        {/* Logout */}
        <div className="border-t px-3 py-4 border-gray-200">
          <button
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition text-red-600 hover:bg-red-50"
          >
            <span className="text-lg">🚪</span>
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
