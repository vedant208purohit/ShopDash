import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import useAuth from '../hooks/useAuth';
import useCart from '../hooks/useCart';

export default function Navbar({ onToggleSidebar }) {
  const { user, logout, sessionRemainingTime } = useAuth();
  const { cartCount } = useCart();
  const location = useLocation();

  const formatTime = (ms) => {
    const totalSeconds = Math.max(0, Math.floor(ms / 1000));
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const isLow = sessionRemainingTime < 60000;

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3 shadow-sm md:px-6">
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="cursor-pointer rounded-lg p-2 text-gray-600 hover:bg-gray-100 md:hidden"
          aria-label="Toggle sidebar"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <Link to="/dashboard" className="text-lg font-bold text-indigo-600">
          ShopDash
        </Link>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        {/* Session Timer */}
        <span
          className={`hidden rounded-full px-3 py-1 text-xs font-semibold sm:inline-block ${
            isLow ? 'animate-pulse bg-red-100 text-red-600' : 'bg-indigo-50 text-indigo-600'
          }`}
        >
          ⏱ {formatTime(sessionRemainingTime)}
        </span>


        {/* Cart */}
        <Link
          to="/dashboard/cart"
          className={`relative rounded-lg p-2 transition hover:bg-gray-100 ${
            location.pathname === '/dashboard/cart' ? 'bg-indigo-50' : ''
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
          </svg>
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white">
              {cartCount}
            </span>
          )}
        </Link>

        {/* User greeting */}
        <span className="hidden text-sm text-gray-600 lg:inline">
          Hi, <strong>{user?.name}</strong>
        </span>

        {/* Logout */}
        <button
          onClick={logout}
          className="cursor-pointer rounded-lg bg-red-50 px-3 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-100"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
