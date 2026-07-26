import React from 'react';
import { useApp } from '../AppContext';

const navItems = [
  {
    id: 'home',
    label: 'Home',
    icon: (active) => (
      <svg width="22" height="22" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
        <polyline points="9,22 9,12 15,12 15,22"/>
      </svg>
    )
  },
  {
    id: 'search',
    label: 'Search',
    icon: () => (
      <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <circle cx="11" cy="11" r="8"/>
        <path d="M21 21l-4.35-4.35"/>
      </svg>
    )
  },
  {
    id: 'cart',
    label: 'Cart',
    icon: (active) => (
      <svg width="22" height="22" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <circle cx="9" cy="21" r="1"/>
        <circle cx="20" cy="21" r="1"/>
        <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 001.97-1.67L23 6H6"/>
      </svg>
    )
  },
  {
    id: 'profile',
    label: 'Profile',
    icon: (active) => (
      <svg width="22" height="22" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    )
  }
];

export default function BottomNav() {
  const { currentPage, navigateTo, cartCount } = useApp();

  return (
    <nav className="bottom-nav">
      {navItems.map(item => {
        const active = currentPage === item.id;
        return (
          <button
            key={item.id}
            className={`bottom-nav-item ${active ? 'active' : ''}`}
            onClick={() => navigateTo(item.id)}
          >
            <div className={`bottom-nav-icon-wrap ${active ? 'active' : ''}`}>
              {item.icon(active)}
              {item.id === 'cart' && cartCount > 0 && (
                <span className="cart-badge">{cartCount}</span>
              )}
            </div>
            <span style={{ fontSize: '10px', fontWeight: active ? 700 : 600 }}>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
