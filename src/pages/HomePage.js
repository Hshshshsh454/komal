import React, { useState, useEffect } from 'react';
import { useApp } from '../AppContext';
import ProductCard from '../components/ProductCard';
import { testimonials, categories } from '../data/products';

function CountdownTimer() {
  const [time, setTime] = useState({ h: 5, m: 47, s: 23 });
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prev => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 23; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '14px' }}>
      {[['H', time.h], ['M', time.m], ['S', time.s]].map(([label, val]) => (
        <div key={label} style={{ textAlign: 'center' }}>
          <div style={{ background: 'rgba(255,255,255,0.22)', borderRadius: '10px', padding: '8px 14px', fontSize: '24px', fontWeight: 800, color: 'white', minWidth: '54px' }}>
            {String(val).padStart(2, '0')}
          </div>
          <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.7)', marginTop: '4px', fontWeight: 700, letterSpacing: '0.08em' }}>{label}</div>
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  const { products, navigateTo, addToCart, setSearchQuery } = useApp();
  const [query, setQuery] = useState('');
  const suggestions = ['Summer minimal', 'Tech office setup', 'Studio headphones'];

  const handleSearch = (q) => {
    setSearchQuery(q || query);
    navigateTo('search');
  };

  const featured = products.slice(0, 4);
  const pickedForYou = products.slice(2, 5);
  const trending = [products[6], products[7]].filter(Boolean);

  return (
    <div style={{ background: '#EEF2FF', minHeight: '100vh', paddingBottom: '24px' }}>

      {/* Hero */}
      <div style={{ padding: '20px 20px 0' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px', lineHeight: 1.2, letterSpacing: '-0.5px' }}>
          Shop with<br />Intelligence
        </h1>
        <p style={{ color: '#64748b', fontSize: '14px', margin: '0 0 16px', fontWeight: 500 }}>
          Discover products curated by your personal AI shopper.
        </p>
      </div>

      {/* AI Search Bar */}
      <div style={{ padding: '0 20px 20px' }}>
        <div style={{ background: 'white', borderRadius: '16px', padding: '4px', boxShadow: '0 4px 20px rgba(42,79,215,0.1)', border: '1.5px solid rgba(42,79,215,0.12)' }}>
          <div style={{ display: 'flex', alignItems: 'center', padding: '10px 14px', gap: '10px' }}>
            <span style={{ fontSize: '18px' }}>✨</span>
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
              placeholder="Ask Lumina to find your style..."
              style={{ flex: 1, border: 'none', outline: 'none', fontFamily: 'Manrope, sans-serif', fontSize: '14px', color: '#374151', background: 'transparent' }}
            />
            {query && (
              <button onClick={() => handleSearch()} style={{ background: '#2A4FD7', color: 'white', border: 'none', borderRadius: '10px', padding: '6px 14px', cursor: 'pointer', fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '12px' }}>
                Go
              </button>
            )}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px', marginTop: '10px', flexWrap: 'wrap' }}>
          {suggestions.map(s => (
            <button key={s} onClick={() => handleSearch(s)} style={{ background: 'rgba(42,79,215,0.07)', border: '1px solid rgba(42,79,215,0.14)', borderRadius: '20px', padding: '5px 12px', fontSize: '12px', fontWeight: 600, color: '#2A4FD7', cursor: 'pointer', fontFamily: 'Manrope, sans-serif', transition: 'all 0.2s' }}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div style={{ padding: '0 20px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
          {categories.map(cat => (
            <button key={cat.id} onClick={() => navigateTo('search')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '7px', background: cat.featured ? '#2A4FD7' : 'white', borderRadius: '14px', padding: '12px 6px', border: 'none', cursor: 'pointer', boxShadow: '0 2px 10px rgba(42,79,215,0.07)', transition: 'all 0.2s' }}>
              <span style={{ fontSize: '20px' }}>{cat.icon}</span>
              <span style={{ fontSize: '10px', fontWeight: 700, color: cat.featured ? 'white' : '#374151', fontFamily: 'Manrope, sans-serif', textAlign: 'center' }}>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Premium Features */}
      <div style={{ padding: '0 20px 28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: 0 }}>Premium Features</h2>
          <button onClick={() => navigateTo('search')} style={{ background: 'none', border: 'none', color: '#2A4FD7', fontWeight: 700, fontSize: '13px', cursor: 'pointer', fontFamily: 'Manrope, sans-serif' }}>See All</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          {featured.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>

      {/* Picked for You */}
      <div style={{ padding: '0 0 28px' }}>
        <div style={{ padding: '0 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: 0 }}>✨ Picked for You</h2>
        </div>
        <div style={{ display: 'flex', gap: '14px', overflowX: 'auto', padding: '4px 20px 8px', scrollbarWidth: 'none' }}>
          {pickedForYou.map(p => (
            <div key={p.id}>
              <div
                onClick={() => navigateTo('product', p)}
                style={{ width: '140px', height: '130px', borderRadius: '16px', overflow: 'hidden', cursor: 'pointer', marginBottom: '10px', background: `${p.color}15`, flexShrink: 0 }}
              >
                <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={e => { e.target.style.display = 'none'; }}
                />
              </div>
              <p style={{ fontSize: '13px', fontWeight: 800, margin: '0 0 2px', color: '#0f172a', width: '140px' }}>{p.name}</p>
              <p style={{ fontSize: '11px', color: '#64748b', margin: '0 0 8px', width: '140px' }}>
                {p.id === 3 ? 'Matches your run history' : `Trending in your area`}
              </p>
              <button
                onClick={() => addToCart(p)}
                style={{ background: '#2A4FD7', color: 'white', border: 'none', borderRadius: '10px', padding: '8px 14px', fontSize: '12px', fontWeight: 700, cursor: 'pointer', fontFamily: 'Manrope, sans-serif', width: '140px' }}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Flash Sale Banner */}
      <div style={{ margin: '0 20px 28px' }}>
        <div style={{ background: 'linear-gradient(135deg, #2A4FD7, #7C3AED)', borderRadius: '20px', padding: '20px', textAlign: 'center' }}>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '12px', fontWeight: 700, letterSpacing: '0.1em', margin: '0 0 4px' }}>⚡ FLASH SALE</p>
          <p style={{ color: 'white', fontSize: '20px', fontWeight: 800, margin: '0 0 2px' }}>Up to 40% Off</p>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '13px', margin: 0 }}>On premium electronics today only</p>
          <CountdownTimer />
          <button onClick={() => navigateTo('search')} style={{ marginTop: '16px', background: 'white', color: '#2A4FD7', border: 'none', borderRadius: '12px', padding: '10px 24px', fontWeight: 800, fontSize: '14px', cursor: 'pointer', fontFamily: 'Manrope, sans-serif' }}>
            Shop Sale →
          </button>
        </div>
      </div>

      {/* Trending Now */}
      <div style={{ padding: '0 20px 28px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '0 0 14px' }}>Trending Now</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {trending.map(p => (
            <div key={p.id} onClick={() => navigateTo('product', p)} style={{ background: 'white', borderRadius: '16px', padding: '14px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', boxShadow: '0 2px 10px rgba(42,79,215,0.06)', border: '1px solid rgba(42,79,215,0.05)', transition: 'all 0.2s' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '12px', overflow: 'hidden', background: `${p.color}20`, flexShrink: 0 }}>
                <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={e => { e.target.style.display = 'none'; }}
                />
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '14px', fontWeight: 800, margin: '0 0 2px', color: '#0f172a' }}>{p.name}</p>
                <p style={{ fontSize: '12px', color: '#64748b', margin: 0 }}>{p.subtitle}</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a' }}>${p.price}</span>
                <button onClick={e => { e.stopPropagation(); addToCart(p); }} style={{ background: 'none', border: '1.5px solid #2A4FD7', borderRadius: '50%', width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#2A4FD7', fontSize: '18px', fontWeight: 300 }}>+</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews */}
      <div style={{ padding: '0 20px 28px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', margin: '0 0 14px' }}>Customer Reviews</h2>
        <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '8px', scrollbarWidth: 'none' }}>
          {testimonials.map(t => (
            <div key={t.id} style={{ background: 'white', borderRadius: '18px', padding: '18px', minWidth: '240px', maxWidth: '260px', flexShrink: 0, boxShadow: '0 4px 16px rgba(42,79,215,0.07)', border: '1px solid rgba(42,79,215,0.06)' }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '12px' }}>
                <img src={t.avatar} alt={t.name} style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover' }} onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${t.name}&background=2A4FD7&color=fff&size=38`; }} />
                <div>
                  <p style={{ fontSize: '13px', fontWeight: 800, margin: '0 0 1px', color: '#0f172a' }}>{t.name}</p>
                  <div style={{ display: 'flex', gap: '1px' }}>
                    {[1,2,3,4,5].map(s => <span key={s} style={{ fontSize: '11px', color: s <= t.rating ? '#fbbf24' : '#e5e7eb' }}>★</span>)}
                  </div>
                </div>
                {t.verified && <span style={{ marginLeft: 'auto', background: '#ecfdf5', color: '#059669', fontSize: '9px', fontWeight: 800, padding: '3px 7px', borderRadius: '6px' }}>✓ VERIFIED</span>}
              </div>
              <p style={{ fontSize: '13px', color: '#374151', lineHeight: 1.6, margin: '0 0 10px' }}>{t.text}</p>
              <p style={{ fontSize: '11px', color: '#94a3b8', margin: 0, fontWeight: 600 }}>on {t.product}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <div style={{ margin: '0 20px 28px' }}>
        <div style={{ background: 'white', borderRadius: '20px', padding: '24px', textAlign: 'center', boxShadow: '0 4px 20px rgba(42,79,215,0.08)' }}>
          <p style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', margin: '0 0 6px' }}>Stay in the Loop</p>
          <p style={{ fontSize: '13px', color: '#64748b', margin: '0 0 16px' }}>Get AI-curated deals delivered to your inbox</p>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input placeholder="your@email.com" className="input-lumina" style={{ flex: 1 }} />
            <button className="btn-primary" style={{ padding: '12px 18px', flexShrink: 0 }}>→</button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ padding: '0 20px', textAlign: 'center', borderTop: '1px solid rgba(42,79,215,0.08)', paddingTop: '24px' }}>
        <p style={{ fontSize: '18px', fontWeight: 800, color: '#2A4FD7', margin: '0 0 16px' }}>Lumina AI</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '14px' }}>
          {['@', '⬡', '?'].map((icon, i) => (
            <button key={i} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px', color: '#94a3b8' }}>{icon}</button>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '12px', flexWrap: 'wrap' }}>
          {['PRIVACY', 'TERMS', 'RETURNS', 'CONTACT'].map(l => (
            <button key={l} style={{ background: 'none', border: 'none', color: '#94a3b8', fontSize: '10px', fontWeight: 700, cursor: 'pointer', fontFamily: 'Manrope, sans-serif', letterSpacing: '0.06em' }}>{l}</button>
          ))}
        </div>
        <p style={{ fontSize: '11px', color: '#cbd5e1' }}>© 2024 Lumina AI Commerce. All rights reserved.</p>
      </div>
    </div>
  );
}
