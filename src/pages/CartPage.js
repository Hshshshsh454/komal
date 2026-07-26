import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { accessories } from '../data/products';

export default function CartPage() {
  const { cart, removeFromCart, updateCartQty, clearCart, cartTotal, addToCart, navigateTo } = useApp();
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [checkingOut, setCheckingOut] = useState(false);

  const tax = cartTotal * 0.08;
  const discount = promoApplied ? cartTotal * 0.1 : 0;
  const total = cartTotal - discount + tax;

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'LUMINA10' || promoCode.length > 3) {
      setPromoApplied(true);
    }
  };

  const handleCheckout = () => {
    setCheckingOut(true);
    setTimeout(() => { setCheckingOut(false); navigateTo('checkout'); }, 700);
  };

  if (cart.length === 0) {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', textAlign: 'center', background: '#EEF2FF' }}>
        <span style={{ fontSize: '72px', marginBottom: '16px' }}>🛒</span>
        <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 8px' }}>Your cart is empty</h2>
        <p style={{ color: '#64748b', marginBottom: '24px', fontSize: '14px' }}>Discover AI-curated products just for you</p>
        <button className="btn-primary" onClick={() => navigateTo('home')}>Start Shopping →</button>
      </div>
    );
  }

  return (
    <div style={{ background: '#EEF2FF', minHeight: '100vh', paddingBottom: '120px' }}>
      <div style={{ padding: '20px' }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
          <h1 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: 0 }}>
            Your Cart <span style={{ color: '#64748b', fontWeight: 600 }}>({cart.length})</span>
          </h1>
          <button onClick={clearCart} style={{ background: 'none', border: 'none', color: '#2A4FD7', fontWeight: 700, cursor: 'pointer', fontFamily: 'Manrope, sans-serif', fontSize: '12px', letterSpacing: '0.05em' }}>
            CLEAR ALL
          </button>
        </div>

        {/* Cart Items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '18px' }}>
          {cart.map(item => (
            <div key={item.id} style={{ background: 'white', borderRadius: '16px', padding: '14px', display: 'flex', gap: '12px', alignItems: 'center', boxShadow: '0 2px 10px rgba(42,79,215,0.06)' }}>
              <div style={{ width: '72px', height: '72px', borderRadius: '12px', overflow: 'hidden', background: `${item.color}20`, flexShrink: 0 }}>
                <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={e => { e.target.style.display = 'none'; e.target.parentElement.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:28px;">${item.emoji}</div>`; }}
                />
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '14px', fontWeight: 800, margin: '0 0 2px', color: '#0f172a' }}>{item.name}</p>
                <p style={{ fontSize: '11px', color: '#64748b', margin: '0 0 8px' }}>{item.subtitle}</p>
                <p style={{ fontSize: '16px', fontWeight: 800, color: '#2A4FD7', margin: 0 }}>${item.price}.00</p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '10px' }}>
                <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', fontSize: '18px', padding: '2px' }}>
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <polyline points="3,6 5,6 21,6"/><path d="M19,6v14a2,2,0,0,1-2,2H7a2,2,0,0,1-2-2V6m3,0V4a2,2,0,0,1,2-2h4a2,2,0,0,1,2,2v2"/>
                  </svg>
                </button>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#f8faff', borderRadius: '10px', padding: '4px 10px', border: '1.5px solid #e2e8f0' }}>
                  <button onClick={() => updateCartQty(item.id, item.qty - 1)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', color: '#374151', fontWeight: 700, lineHeight: 1 }}>−</button>
                  <span style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a', minWidth: '18px', textAlign: 'center' }}>{item.qty}</span>
                  <button onClick={() => updateCartQty(item.id, item.qty + 1)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', color: '#374151', fontWeight: 700, lineHeight: 1 }}>+</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Promo Code */}
        <div style={{ background: '#f8faff', borderRadius: '14px', padding: '16px', marginBottom: '18px', border: '1px solid rgba(42,79,215,0.08)' }}>
          <p style={{ fontSize: '11px', fontWeight: 800, color: '#374151', letterSpacing: '0.08em', margin: '0 0 10px' }}>PROMO CODE</p>
          <div style={{ display: 'flex', gap: '10px' }}>
            <div style={{ flex: 1, position: 'relative' }}>
              <input
                className="input-lumina"
                value={promoCode}
                onChange={e => setPromoCode(e.target.value)}
                placeholder="Enter code"
                style={{ paddingRight: '36px' }}
                disabled={promoApplied}
              />
              {!promoApplied && (
                <span style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px' }}>✨</span>
              )}
              {promoApplied && (
                <span style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', fontSize: '14px', color: '#059669', fontWeight: 800 }}>✓</span>
              )}
            </div>
            <button
              onClick={promoApplied ? null : handleApplyPromo}
              style={{ background: promoApplied ? '#10b981' : '#7C3AED', color: 'white', border: 'none', borderRadius: '12px', padding: '12px 18px', fontWeight: 800, fontSize: '14px', cursor: promoApplied ? 'default' : 'pointer', fontFamily: 'Manrope, sans-serif', whiteSpace: 'nowrap' }}
            >
              {promoApplied ? '✓ Applied!' : 'Apply'}
            </button>
          </div>
        </div>

        {/* Frequently Bought Together */}
        <div style={{ marginBottom: '18px' }}>
          <h2 style={{ fontSize: '17px', fontWeight: 800, color: '#0f172a', margin: '0 0 14px' }}>Frequently Bought Together</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {accessories.map(acc => (
              <div key={acc.id} style={{ background: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 2px 10px rgba(42,79,215,0.06)' }}>
                <div style={{ height: '110px', overflow: 'hidden', background: '#f1f5f9' }}>
                  <img src={acc.image} alt={acc.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={e => { e.target.style.display = 'none'; e.target.parentElement.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:36px;">${acc.emoji}</div>`; }}
                  />
                </div>
                <div style={{ padding: '10px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <p style={{ fontSize: '12px', fontWeight: 700, margin: '0 0 2px', color: '#0f172a' }}>{acc.name}</p>
                    <p style={{ fontSize: '14px', fontWeight: 800, color: '#2A4FD7', margin: 0 }}>${acc.price}</p>
                  </div>
                  <button
                    onClick={() => addToCart(acc)}
                    style={{ background: '#2A4FD7', color: 'white', border: 'none', borderRadius: '50%', width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '18px', fontWeight: 300 }}
                  >+</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div style={{ background: 'white', borderRadius: '20px', padding: '20px', boxShadow: '0 4px 16px rgba(42,79,215,0.07)', marginBottom: '16px' }}>
          {[
            ['Subtotal', `$${cartTotal.toFixed(2)}`],
            ...(promoApplied ? [['Promo (10%)', `-$${discount.toFixed(2)}`]] : []),
            ['Shipping', 'Calculated at checkout'],
            ['Taxes (Estimated)', `$${tax.toFixed(2)}`],
          ].map(([label, val]) => (
            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span style={{ fontSize: '14px', color: '#64748b' }}>{label}</span>
              <span style={{ fontSize: '14px', fontWeight: 600, color: label === 'Shipping' ? '#7C3AED' : label.startsWith('Promo') ? '#059669' : '#374151' }}>{val}</span>
            </div>
          ))}
          <div style={{ borderTop: '1.5px solid #e2e8f0', marginTop: '14px', paddingTop: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>Total</span>
            <span style={{ fontSize: '22px', fontWeight: 800, color: '#2A4FD7' }}>${total.toFixed(2)}</span>
          </div>
        </div>

        {/* Trust badges */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '16px' }}>
          {['🔒 Secure', '🚚 Fast Ship', '↩️ Easy Return'].map(badge => (
            <span key={badge} style={{ fontSize: '11px', fontWeight: 700, color: '#64748b' }}>{badge}</span>
          ))}
        </div>

      </div>

      {/* Sticky Checkout Button */}
      <div style={{ position: 'fixed', bottom: 78, left: '50%', transform: 'translateX(-50%)', width: '393px', padding: '12px 20px', background: 'rgba(238,242,255,0.98)', backdropFilter: 'blur(10px)', borderTop: '1px solid rgba(42,79,215,0.08)', zIndex: 50 }}>
        <button
          className="btn-primary"
          onClick={handleCheckout}
          disabled={checkingOut}
          style={{ width: '100%', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
        >
          {checkingOut ? (
            <><span style={{ display: 'inline-block', animation: 'spin 0.8s linear infinite' }}>⏳</span> Processing...</>
          ) : (
            <>Proceed to Checkout →</>
          )}
        </button>
      </div>
    </div>
  );
}
