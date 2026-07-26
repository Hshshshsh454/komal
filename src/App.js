import React from 'react';
import { AppProvider, useApp } from './AppContext';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import ProfilePage from './pages/ProfilePage';
import SearchPage from './pages/SearchPage';
import TopNav from './components/TopNav';
import BottomNav from './components/BottomNav';
import Notification from './components/Notification';
import './index.css';

function AppInner() {
  const { currentPage, isLoggedIn, cartCount, notification } = useApp();
  const showNav = isLoggedIn && currentPage !== 'login';

  return (
    <div className="app-shell">
      <div className="mobile-frame">
        {showNav && <TopNav />}
        {notification && <Notification />}

        <main className={`page-content ${showNav ? 'with-nav' : ''}`}>
          {currentPage === 'login' && <LoginPage />}
          {currentPage === 'home' && <HomePage />}
          {currentPage === 'product' && <ProductPage />}
          {currentPage === 'cart' && <CartPage />}
          {currentPage === 'profile' && <ProfilePage />}
          {currentPage === 'search' && <SearchPage />}
          {currentPage === 'checkout' && <CheckoutPage />}
        </main>

        {showNav && <BottomNav />}
      </div>
    </div>
  );
}

// Lazy inline checkout page
function CheckoutPage() {
  const { navigateTo, cartTotal, clearCart } = useApp();
  const [step, setStep] = React.useState(0);
  const [placed, setPlaced] = React.useState(false);
  const [form, setForm] = React.useState({ name: 'Alex Johnson', email: 'alex@lumina.ai', address: '123 Innovation Drive', city: 'San Francisco', zip: '94102', card: '4242 4242 4242 4242', expiry: '12/27', cvv: '123' });

  const steps = ['Shipping', 'Payment', 'Review'];
  const tax = cartTotal * 0.08;

  if (placed) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', textAlign: 'center', background: '#EEF2FF' }}>
        <div style={{ fontSize: '80px', marginBottom: '16px' }}>🎉</div>
        <h2 style={{ fontSize: '26px', fontWeight: 800, color: '#0f172a', margin: '0 0 8px' }}>Order Confirmed!</h2>
        <p style={{ color: '#64748b', marginBottom: '6px' }}>Order #LM-{Math.floor(Math.random() * 90000 + 10000)}</p>
        <p style={{ color: '#94a3b8', fontSize: '13px', marginBottom: '32px' }}>A confirmation email has been sent to you.</p>
        <button className="btn-primary" onClick={() => { clearCart(); navigateTo('home'); }}>Continue Shopping →</button>
      </div>
    );
  }

  return (
    <div style={{ background: '#EEF2FF', minHeight: '100vh', paddingBottom: '40px', paddingTop: '20px' }}>
      <div style={{ padding: '0 20px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
          <button onClick={() => step > 0 ? setStep(s => s - 1) : navigateTo('cart')} style={{ background: 'white', border: 'none', borderRadius: '10px', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>←</button>
          <h1 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a' }}>Checkout</h1>
        </div>

        {/* Progress */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '28px' }}>
          {steps.map((s, i) => (
            <React.Fragment key={s}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '26px', height: '26px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 800, background: i <= step ? '#2A4FD7' : '#e2e8f0', color: i <= step ? 'white' : '#94a3b8' }}>{i < step ? '✓' : i + 1}</div>
                <span style={{ fontSize: '12px', fontWeight: 600, color: i <= step ? '#2A4FD7' : '#94a3b8' }}>{s}</span>
              </div>
              {i < 2 && <div style={{ flex: 1, height: '2px', background: i < step ? '#2A4FD7' : '#e2e8f0', borderRadius: '2px' }} />}
            </React.Fragment>
          ))}
        </div>

        {step === 0 && (
          <div style={{ background: 'white', borderRadius: '20px', padding: '24px', boxShadow: '0 4px 16px rgba(42,79,215,0.06)' }}>
            <h2 style={{ fontSize: '16px', fontWeight: 800, marginBottom: '16px', color: '#0f172a' }}>Shipping Details</h2>
            {[['Full Name', 'name', 'text'], ['Email', 'email', 'email'], ['Address', 'address', 'text'], ['City', 'city', 'text'], ['ZIP Code', 'zip', 'text']].map(([label, key, type]) => (
              <div key={key} style={{ marginBottom: '14px' }}>
                <label style={{ fontSize: '11px', fontWeight: 800, color: '#374151', letterSpacing: '0.06em', display: 'block', marginBottom: '6px' }}>{label.toUpperCase()}</label>
                <input className="input-lumina" type={type} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
              </div>
            ))}
          </div>
        )}

        {step === 1 && (
          <div style={{ background: 'white', borderRadius: '20px', padding: '24px', boxShadow: '0 4px 16px rgba(42,79,215,0.06)' }}>
            <h2 style={{ fontSize: '16px', fontWeight: 800, marginBottom: '16px', color: '#0f172a' }}>Payment Details</h2>
            {[['Card Number', 'card', 'text'], ['Expiry Date', 'expiry', 'text'], ['CVV', 'cvv', 'text']].map(([label, key, type]) => (
              <div key={key} style={{ marginBottom: '14px' }}>
                <label style={{ fontSize: '11px', fontWeight: 800, color: '#374151', letterSpacing: '0.06em', display: 'block', marginBottom: '6px' }}>{label.toUpperCase()}</label>
                <input className="input-lumina" type={type} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
              </div>
            ))}
            <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
              {['🔒 SSL Secured', '💳 PCI Compliant', '✅ Encrypted'].map(t => (
                <span key={t} style={{ fontSize: '10px', fontWeight: 700, color: '#059669', background: '#f0fdf4', padding: '4px 8px', borderRadius: '6px' }}>{t}</span>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div style={{ background: 'white', borderRadius: '20px', padding: '24px', boxShadow: '0 4px 16px rgba(42,79,215,0.06)' }}>
            <h2 style={{ fontSize: '16px', fontWeight: 800, marginBottom: '16px', color: '#0f172a' }}>Order Summary</h2>
            <div style={{ padding: '14px', background: '#f8faff', borderRadius: '12px', marginBottom: '16px' }}>
              <p style={{ fontSize: '13px', color: '#374151', margin: '0 0 4px', fontWeight: 600 }}>Shipping to: {form.address}, {form.city} {form.zip}</p>
              <p style={{ fontSize: '13px', color: '#374151', margin: 0, fontWeight: 600 }}>Card ending in {form.card.slice(-4)}</p>
            </div>
            <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: '#64748b', fontSize: '14px' }}>Subtotal</span>
                <span style={{ fontWeight: 700 }}>${cartTotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: '#64748b', fontSize: '14px' }}>Shipping</span>
                <span style={{ fontWeight: 700, color: '#059669' }}>Free</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ color: '#64748b', fontSize: '14px' }}>Tax</span>
                <span style={{ fontWeight: 700 }}>${tax.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #e2e8f0', paddingTop: '12px' }}>
                <span style={{ fontWeight: 800, fontSize: '16px' }}>Total</span>
                <span style={{ fontWeight: 800, fontSize: '18px', color: '#2A4FD7' }}>${(cartTotal + tax).toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}

        <button className="btn-primary" style={{ width: '100%', marginTop: '20px' }}
          onClick={() => step < 2 ? setStep(s => s + 1) : setPlaced(true)}>
          {step === 0 ? 'Continue to Payment →' : step === 1 ? 'Review Order →' : 'Place Order 🎉'}
        </button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  );
}
