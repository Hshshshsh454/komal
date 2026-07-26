import React, { useState } from 'react';
import { useApp } from '../AppContext';
import ProductCard, { StarRating } from '../components/ProductCard';

export default function ProductPage() {
  const { selectedProduct: product, addToCart, toggleWishlist, wishlist, navigateTo, products } = useApp();
  const [activeTab, setActiveTab] = useState('specs');
  const [selectedImg, setSelectedImg] = useState(0);
  const [buying, setBuying] = useState(false);

  if (!product) {
    navigateTo('home');
    return null;
  }

  const isWishlisted = wishlist.includes(product.id);
  const similar = products.filter(p => p.id !== product.id && p.category === product.category).slice(0, 3);
  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : null;

  const handleBuyNow = () => {
    setBuying(true);
    addToCart(product);
    setTimeout(() => { setBuying(false); navigateTo('cart'); }, 700);
  };

  const tabs = ['SPECIFICATIONS', 'REVIEWS', 'AI RECOMMENDS'];

  return (
    <div style={{ background: '#EEF2FF', minHeight: '100vh', paddingBottom: '100px' }}>

      {/* Image Gallery */}
      <div style={{ background: 'white' }}>
        <div style={{ height: '280px', background: `linear-gradient(135deg, ${product.color}15, ${product.color}35)`, position: 'relative', overflow: 'hidden' }}>
          <img
            src={(product.images || [product.image])[selectedImg]}
            alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={e => { e.target.style.display = 'none'; e.target.parentElement.innerHTML += `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:96px;">${product.emoji}</div>`; }}
          />
          <button
            onClick={() => toggleWishlist(product.id)}
            style={{ position: 'absolute', top: '14px', right: '14px', background: 'rgba(255,255,255,0.95)', border: 'none', borderRadius: '50%', width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '18px', boxShadow: '0 4px 12px rgba(0,0,0,0.12)', transition: 'transform 0.2s' }}
            onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'}
            onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            {isWishlisted ? '❤️' : '🤍'}
          </button>
          {discount && (
            <span style={{ position: 'absolute', bottom: '14px', left: '14px', background: '#ef4444', color: 'white', fontSize: '11px', fontWeight: 800, padding: '4px 10px', borderRadius: '8px' }}>
              -{discount}% OFF
            </span>
          )}
        </div>

        {/* Thumbnails */}
        {product.images && product.images.length > 1 && (
          <div style={{ display: 'flex', gap: '10px', padding: '12px 20px', overflowX: 'auto', scrollbarWidth: 'none' }}>
            {product.images.map((img, i) => (
              <div key={i} onClick={() => setSelectedImg(i)} style={{ width: '62px', height: '62px', borderRadius: '12px', overflow: 'hidden', border: i === selectedImg ? '2.5px solid #2A4FD7' : '2px solid #e5e7eb', cursor: 'pointer', flexShrink: 0, background: `${product.color}18` }}>
                <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.target.style.display = 'none'} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Product Info */}
      <div style={{ padding: '20px', background: 'white', marginTop: '8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
          <span style={{ fontSize: '10px', fontWeight: 800, color: '#7C3AED', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            {product.subtitle}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: '#f8faff', padding: '4px 10px', borderRadius: '20px' }}>
            <span style={{ color: '#fbbf24', fontSize: '13px' }}>★</span>
            <span style={{ fontSize: '13px', fontWeight: 700, color: '#374151' }}>{product.rating}</span>
          </div>
        </div>
        <h1 style={{ fontSize: '26px', fontWeight: 800, color: '#0f172a', margin: '4px 0 6px', letterSpacing: '-0.5px' }}>{product.name}</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <p style={{ fontSize: '28px', fontWeight: 800, color: '#2A4FD7', margin: 0 }}>${product.price}</p>
          {product.originalPrice && <p style={{ fontSize: '16px', color: '#94a3b8', textDecoration: 'line-through', margin: 0 }}>${product.originalPrice}</p>}
        </div>
      </div>

      {/* AI Summary */}
      <div style={{ margin: '8px 20px', background: 'linear-gradient(135deg, #f0f4ff, #ede9ff)', borderRadius: '16px', padding: '18px', border: '1px solid rgba(42,79,215,0.1)' }}>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '10px' }}>
          <span style={{ fontSize: '20px' }}>✨</span>
          <span style={{ fontWeight: 800, fontSize: '15px', color: '#0f172a' }}>AI Summary</span>
        </div>
        <p style={{ fontSize: '13px', color: '#374151', margin: '0 0 12px', lineHeight: 1.7 }}>
          {product.aiSummary.split('deep bass').length > 1 ? (
            <>
              Based on your preference for{' '}
              <span style={{ color: '#2A4FD7', fontWeight: 700, textDecoration: 'underline dotted' }}>deep bass</span>
              {' '}and{' '}
              <span style={{ color: '#7C3AED', fontWeight: 700, textDecoration: 'underline dotted' }}>commuter-grade noise isolation</span>
              , the {product.name} is your ideal match. Our algorithms predict a 98% satisfaction rate for your eclectic vinyl collection.
            </>
          ) : product.aiSummary}
        </p>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {product.tags.map(tag => (
            <span key={tag} style={{ background: 'rgba(42,79,215,0.1)', color: '#2A4FD7', fontSize: '11px', fontWeight: 700, padding: '4px 12px', borderRadius: '20px' }}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ padding: '0 20px', marginTop: '16px' }}>
        <div style={{ display: 'flex', borderBottom: '2px solid #e5e7eb', marginBottom: '16px', overflowX: 'auto', scrollbarWidth: 'none' }}>
          {tabs.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab.toLowerCase().replace(' ', ''))} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              padding: '10px 14px', fontSize: '11px', fontWeight: 800, letterSpacing: '0.05em',
              color: activeTab === tab.toLowerCase().replace(' ', '') ? '#2A4FD7' : '#94a3b8',
              borderBottom: activeTab === tab.toLowerCase().replace(' ', '') ? '2px solid #2A4FD7' : '2px solid transparent',
              marginBottom: '-2px', whiteSpace: 'nowrap', fontFamily: 'Manrope, sans-serif', transition: 'all 0.2s',
            }}>
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'specifications' && product.specs && (
          <div style={{ background: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 2px 12px rgba(42,79,215,0.06)' }}>
            {Object.entries(product.specs).map(([key, val], i) => (
              <div key={key} style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 16px', borderBottom: i < Object.entries(product.specs).length - 1 ? '1px solid #f1f5f9' : 'none', alignItems: 'center' }}>
                <span style={{ fontSize: '13px', color: '#64748b', fontWeight: 600 }}>{key}</span>
                <span style={{ fontSize: '13px', fontWeight: 800, color: '#0f172a', textAlign: 'right', maxWidth: '55%' }}>{val}</span>
              </div>
            ))}
          </div>
        )}

        {(activeTab === 'reviews' || activeTab === 'airecommends') && (
          <div style={{ background: 'white', borderRadius: '16px', padding: '20px', boxShadow: '0 2px 12px rgba(42,79,215,0.06)', textAlign: 'center' }}>
            <span style={{ fontSize: '40px' }}>{activeTab === 'reviews' ? '⭐' : '🤖'}</span>
            <p style={{ fontWeight: 800, color: '#0f172a', marginTop: '8px' }}>{activeTab === 'reviews' ? `${product.reviews.toLocaleString()} Customer Reviews` : 'AI Recommendations'}</p>
            <div style={{ display: 'flex', gap: '2px', justifyContent: 'center', marginTop: '8px' }}>
              {[1,2,3,4,5].map(s => <span key={s} style={{ fontSize: '20px', color: s <= Math.round(product.rating) ? '#fbbf24' : '#e5e7eb' }}>★</span>)}
            </div>
            <p style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: '8px 0 4px' }}>{product.rating} / 5.0</p>
            {activeTab === 'airecommends' && (
              <p style={{ fontSize: '13px', color: '#64748b', marginTop: '8px' }}>Based on your browsing history, this product has a 98% compatibility score with your preferences.</p>
            )}
          </div>
        )}
      </div>

      {/* Similar Items */}
      {similar.length > 0 && (
        <div style={{ padding: '20px 20px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <h2 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', margin: 0 }}>Similar Items</h2>
            <button onClick={() => navigateTo('search')} style={{ background: 'none', border: 'none', color: '#2A4FD7', fontWeight: 700, fontSize: '13px', cursor: 'pointer', fontFamily: 'Manrope, sans-serif' }}>View All</button>
          </div>
          <div style={{ display: 'flex', gap: '14px', overflowX: 'auto', paddingBottom: '8px', scrollbarWidth: 'none' }}>
            {similar.map(p => (
              <ProductCard key={p.id} product={p} size="small" />
            ))}
          </div>
        </div>
      )}

      {/* Sticky Bottom CTA */}
      <div style={{ position: 'fixed', bottom: 80, left: '50%', transform: 'translateX(-50%)', width: '393px', padding: '12px 20px', background: 'rgba(238,242,255,0.98)', backdropFilter: 'blur(10px)', borderTop: '1px solid rgba(42,79,215,0.08)', display: 'flex', gap: '10px', zIndex: 50 }}>
        <button
          onClick={() => addToCart(product)}
          style={{ flex: 1, padding: '14px', background: 'white', border: '2px solid #2A4FD7', borderRadius: '14px', color: '#2A4FD7', fontWeight: 800, fontSize: '14px', cursor: 'pointer', fontFamily: 'Manrope, sans-serif', transition: 'all 0.2s' }}
        >
          Add to Cart
        </button>
        <button
          onClick={handleBuyNow}
          disabled={buying}
          style={{ flex: 1.5, padding: '14px', background: buying ? '#10b981' : 'linear-gradient(135deg, #2A4FD7, #7C3AED)', border: 'none', borderRadius: '14px', color: 'white', fontWeight: 800, fontSize: '14px', cursor: 'pointer', fontFamily: 'Manrope, sans-serif', transition: 'all 0.3s', boxShadow: '0 4px 16px rgba(42,79,215,0.3)' }}
        >
          {buying ? '✓ Added to Cart!' : 'Buy Now'}
        </button>
      </div>

      <style>{`@media (max-width: 440px) { .sticky-cta { width: 100% !important; left: 0 !important; transform: none !important; } }`}</style>
    </div>
  );
}
