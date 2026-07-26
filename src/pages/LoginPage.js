import React, { useState } from 'react';
import { useApp } from '../AppContext';

export default function LoginPage() {
  const { login, isLoading } = useApp();
  const [email, setEmail] = useState('alex@lumina.ai');
  const [password, setPassword] = useState('password123');
  const [showPass, setShowPass] = useState(false);
  const [tab, setTab] = useState('login');

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg, #e8eeff 0%, #f0f4ff 40%, #ede9ff 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '32px 20px 40px',
      fontFamily: 'Manrope, sans-serif',
    }}>
      {/* Session Banner */}
      <div style={{
        width: '100%', maxWidth: '420px',
        background: 'rgba(42,79,215,0.07)',
        borderRadius: '14px',
        padding: '13px 16px',
        marginBottom: '28px',
        border: '1px solid rgba(42,79,215,0.12)',
        textAlign: 'center',
        color: '#2A4FD7',
        fontSize: '13px',
        fontWeight: 600,
      }}>
        ✨ AI-powered shopping. Personalized for you. Starting your session...
      </div>

      {/* Logo */}
      <div style={{ textAlign: 'center', marginBottom: '28px' }}>
        <div style={{
          width: 72, height: 72,
          background: 'white',
          borderRadius: '20px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 14px',
          boxShadow: '0 8px 24px rgba(42,79,215,0.18)',
          fontSize: '30px',
        }}>✨</div>
        <h1 style={{ fontSize: '30px', fontWeight: 800, color: '#2A4FD7', margin: 0 }}>Lumina AI</h1>
        <p style={{ color: '#6b7280', marginTop: '5px', fontWeight: 500, fontSize: '14px' }}>Experience Intelligent Commerce</p>
      </div>

      {/* Main Card */}
      <div style={{
        background: 'white',
        borderRadius: '24px',
        padding: '28px 24px',
        width: '100%',
        maxWidth: '420px',
        boxShadow: '0 20px 60px rgba(42,79,215,0.1)',
      }}>
        {/* Email */}
        <div style={{ marginBottom: '18px' }}>
          <label style={{ fontSize: '11px', fontWeight: 800, color: '#374151', letterSpacing: '0.08em', display: 'block', marginBottom: '7px' }}>
            EMAIL ADDRESS
          </label>
          <div style={{ position: 'relative' }}>
            <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px', opacity: 0.6 }}>✉️</span>
            <input
              className="input-lumina"
              style={{ paddingLeft: '42px' }}
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="your@email.com"
              type="email"
            />
          </div>
        </div>

        {/* Password */}
        <div style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '7px' }}>
            <label style={{ fontSize: '11px', fontWeight: 800, color: '#374151', letterSpacing: '0.08em' }}>
              PASSWORD
            </label>
            <button style={{ background: 'none', border: 'none', color: '#2A4FD7', fontWeight: 700, cursor: 'pointer', fontSize: '13px', fontFamily: 'Manrope, sans-serif' }}>
              Forgot Password?
            </button>
          </div>
          <div style={{ position: 'relative' }}>
            <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px', opacity: 0.6 }}>🔒</span>
            <input
              className="input-lumina"
              style={{ paddingLeft: '42px', paddingRight: '44px' }}
              value={password}
              onChange={e => setPassword(e.target.value)}
              type={showPass ? 'text' : 'password'}
              placeholder="Your password"
            />
            <button
              onClick={() => setShowPass(!showPass)}
              style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', opacity: 0.6 }}
            >
              {showPass ? '🙈' : '👁️'}
            </button>
          </div>
        </div>

        {/* Login Button */}
        <button
          className="btn-primary"
          onClick={() => login(email, password)}
          disabled={isLoading}
          style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '16px' }}
        >
          {isLoading ? (
            <><span style={{ display: 'inline-block', animation: 'spin 0.8s linear infinite' }}>⏳</span> Authenticating...</>
          ) : (
            <>Log In →</>
          )}
        </button>

        {/* Divider */}
        <div style={{ display: 'flex', alignItems: 'center', margin: '22px 0', gap: '12px' }}>
          <div style={{ flex: 1, height: '1px', background: '#e5e7eb' }} />
          <span style={{ color: '#9ca3af', fontSize: '13px', fontWeight: 500 }}>Or continue with</span>
          <div style={{ flex: 1, height: '1px', background: '#e5e7eb' }} />
        </div>

        {/* Social Buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          {[
            { name: 'Google', icon: '🔍' },
            { name: 'GitHub', icon: '🐙' },
          ].map(provider => (
            <button
              key={provider.name}
              onClick={() => login(email, 'social')}
              style={{
                padding: '12px',
                border: '1.5px solid #e5e7eb',
                borderRadius: '12px',
                background: 'white',
                cursor: 'pointer',
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 600,
                fontSize: '14px',
                color: '#374151',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'border-color 0.2s',
              }}
              onMouseOver={e => e.currentTarget.style.borderColor = '#2A4FD7'}
              onMouseOut={e => e.currentTarget.style.borderColor = '#e5e7eb'}
            >
              {provider.icon} {provider.name}
            </button>
          ))}
        </div>
      </div>

      {/* Footer Links */}
      <p style={{ marginTop: '22px', color: '#6b7280', fontSize: '14px' }}>
        New to Lumina?{' '}
        <button
          onClick={() => login(email, 'demo')}
          style={{ background: 'none', border: 'none', color: '#2A4FD7', fontWeight: 800, cursor: 'pointer', fontFamily: 'Manrope, sans-serif', fontSize: '14px' }}
        >
          Create account
        </button>
      </p>

      <div style={{ display: 'flex', gap: '24px', marginTop: '14px' }}>
        {['Privacy Policy', 'Terms of Service'].map(link => (
          <button key={link} style={{ background: 'none', border: 'none', color: '#9ca3af', fontFamily: 'Manrope, sans-serif', fontSize: '12px', cursor: 'pointer' }}>
            {link}
          </button>
        ))}
      </div>
    </div>
  );
}
