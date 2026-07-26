import React from 'react';
import { useApp } from '../AppContext';

export default function Notification() {
  const { notification } = useApp();
  if (!notification) return null;

  return (
    <div className="notification">
      <div style={{
        background: '#0f172a',
        color: 'white',
        padding: '12px 20px',
        borderRadius: '14px',
        fontSize: '13px',
        fontWeight: 600,
        boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
        whiteSpace: 'nowrap',
        fontFamily: 'Manrope, sans-serif',
      }}>
        {notification.message}
      </div>
    </div>
  );
}
