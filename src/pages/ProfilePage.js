import React, { useState } from 'react';
import { useApp } from '../AppContext';

const menuItems = [
  { icon: '📦', label: 'My Orders', badge: '3' },
  { icon: '❤️', label: 'Wishlist', badge: '' },
  { icon: '📍', label: 'Saved Addresses', badge: '' },
  { icon: '💳', label: 'Payment Methods', badge: '' },
  { icon: '🔔', label: 'Notifications', badge: '2' },
  { icon: '🤖', label: 'AI Preferences', badge: '' },
  { icon: '🎁', label: 'Rewards & Points', badge: '' },
  { icon: '❓', label: 'Help & Support', badge: '' },
];

export default function ProfilePage() {
  const { user, logout, wishlist, cart, cartCount } = useApp();
  const [activeOrder] = useState([
    { id: 'LM-84291', status: 'Delivered', date: 'May 28', product: 'Lumina Pro X7', price: 349 },
    { id: 'LM-77105', status: 'In Transit', date: 'Jun 3', product: 'Aero Glide 5', price: 145 },
    { id: 'LM-71220', status: 'Processing', date: 'Jun 6', product: 'Zen Flow Pods', price: 129 },
  ]);

  const statusColors = {
    'Delivered': { bg: '#ecfdf5', color: '#059669' },
    'In Transit': { bg: '#eff6ff', color: '#2A4FD7' },
    'Processing': { bg: '#fef3c7', color: '#d97706' },
  };

  return (
    <div style={{ background: '#EEF2FF', minHeight: '100vh', paddingBottom: '32px' }}>

      {/* Profile Header */}
      <div style={{ background: 'linear-gradient(135deg, #2A4FD7, #7C3AED)', padding: '32px 20px 28px', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(255,255,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', fontWeight: 800, color: 'white', border: '2.5px solid rgba(255,255,255,0.4)' }}>
            {user.avatar}
          </div>
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: 800, color: 'white', margin: '0 0 3px' }}>{user.name}</h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px', margin: '0 0 6px' }}>{user.email}</p>
            <span style={{ background: 'rgba(255,255,255,0.2)', color: 'white', fontSize: '11px', fontWeight: 700, padding: '3px 10px', borderRadius: '10px' }}>✨ AI Premium Member</span>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
          {[
            ['Orders', activeOrder.length.toString()],
            ['Wishlist', wishlist.length.toString()],
            ['Points', '2,840'],
          ].map(([label, val]) => (
            <div key={label} style={{ background: 'rgba(255,255,255,0.15)', borderRadius: '12px', padding: '12px 8px', textAlign: 'center' }}>
              <p style={{ fontSize: '22px', fontWeight: 800, color: 'white', margin: '0 0 2px' }}>{val}</p>
              <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.7)', margin: 0, fontWeight: 600 }}>{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '0 20px' }}>

        {/* Recent Orders */}
        <div style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a', margin: 0 }}>Recent Orders</h3>
            <button style={{ background: 'none', border: 'none', color: '#2A4FD7', fontSize: '13px', fontWeight: 700, cursor: 'pointer', fontFamily: 'Manrope, sans-serif' }}>See All</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {activeOrder.map(order => (
              <div key={order.id} style={{ background: 'white', borderRadius: '14px', padding: '14px', display: 'flex', alignItems: 'center', gap: '12px', boxShadow: '0 2px 10px rgba(42,79,215,0.05)' }}>
                <div style={{ width: '42px', height: '42px', background: '#f0f4ff', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>📦</div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '13px', fontWeight: 800, margin: '0 0 2px', color: '#0f172a' }}>{order.product}</p>
                  <p style={{ fontSize: '11px', color: '#94a3b8', margin: 0 }}>#{order.id} · {order.date}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a', margin: '0 0 4px' }}>${order.price}</p>
                  <span style={{ ...statusColors[order.status], fontSize: '10px', fontWeight: 800, padding: '3px 8px', borderRadius: '8px' }}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        <div style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', marginBottom: '20px', boxShadow: '0 4px 16px rgba(42,79,215,0.06)' }}>
          {menuItems.map((item, i) => (
            <button key={item.label} style={{ width: '100%', background: 'none', border: 'none', borderBottom: i < menuItems.length - 1 ? '1px solid #f1f5f9' : 'none', padding: '14px 18px', display: 'flex', alignItems: 'center', gap: '14px', cursor: 'pointer', transition: 'background 0.15s', fontFamily: 'Manrope, sans-serif' }}
              onMouseOver={e => e.currentTarget.style.background = '#f8faff'}
              onMouseOut={e => e.currentTarget.style.background = 'none'}
            >
              <span style={{ fontSize: '20px' }}>{item.icon}</span>
              <span style={{ flex: 1, textAlign: 'left', fontSize: '14px', fontWeight: 600, color: '#0f172a' }}>{item.label}</span>
              {item.badge && (
                <span style={{ background: '#2A4FD7', color: 'white', fontSize: '10px', fontWeight: 800, padding: '2px 7px', borderRadius: '10px' }}>{item.badge}</span>
              )}
              <svg width="14" height="14" fill="none" stroke="#94a3b8" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M9 18l6-6-6-6"/>
              </svg>
            </button>
          ))}
        </div>

        {/* Logout */}
        <button
          onClick={logout}
          style={{ width: '100%', padding: '14px', background: 'white', border: '1.5px solid #fee2e2', borderRadius: '14px', color: '#ef4444', fontWeight: 800, fontSize: '14px', cursor: 'pointer', fontFamily: 'Manrope, sans-serif', transition: 'all 0.2s' }}
          onMouseOver={e => e.currentTarget.style.background = '#fef2f2'}
          onMouseOut={e => e.currentTarget.style.background = 'white'}
        >
          🚪 Sign Out
        </button>
      </div>
    </div>
  );
}
