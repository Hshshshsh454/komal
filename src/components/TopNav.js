import React from 'react';
import { useApp } from '../AppContext';

export default function TopNav() {
  const { currentPage, cartCount, navigateTo } = useApp();

  const isHome = currentPage === 'home';

  return (
    <header className="top-nav">
      <div className="top-nav-inner">
        {isHome ? (
          <>
            <button className="nav-icon-btn" onClick={() => navigateTo('profile')}>
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <line x1="3" y1="6" x2="21" y2="6"/>
                <line x1="3" y1="12" x2="21" y2="12"/>
                <line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            </button>
            <span className="top-nav-brand">✦ Lumina AI</span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button className="nav-icon-btn" onClick={() => navigateTo('search')}>
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="8"/>
                  <path d="M21 21l-4.35-4.35"/>
                </svg>
              </button>
              <button className="nav-icon-btn" style={{ position: 'relative' }} onClick={() => navigateTo('cart')}>
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="9" cy="21" r="1"/>
                  <circle cx="20" cy="21" r="1"/>
                  <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 001.97-1.67L23 6H6"/>
                </svg>
                {cartCount > 0 && (
                  <span style={{ position: 'absolute', top: '-4px', right: '-4px', background: '#ef4444', color: 'white', fontSize: '9px', fontWeight: 800, minWidth: '16px', height: '16px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1.5px solid white' }}>
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </>
        ) : (
          <>
            <button className="nav-icon-btn" onClick={() => navigateTo('home')}>
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M19 12H5M12 5l-7 7 7 7"/>
              </svg>
            </button>
            <span className="top-nav-title">
              {currentPage === 'cart' ? 'Your Cart' :
               currentPage === 'profile' ? 'Profile' :
               currentPage === 'search' ? 'Search' :
               currentPage === 'product' ? 'Product' :
               currentPage === 'checkout' ? 'Checkout' : 'Lumina AI'}
            </span>
            <div style={{ width: 36 }} />
          </>
        )}
      </div>
    </header>
  );
}
