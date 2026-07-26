import React, { useState } from 'react';
import { useApp } from '../AppContext';

export function StarRating({ rating, size = 14 }) {
  return (
    <span style={{ display: 'inline-flex', gap: '1px', alignItems: 'center' }}>
      {[1,2,3,4,5].map(star => (
        <span key={star} style={{ fontSize: size, color: star <= Math.round(rating) ? '#fbbf24' : '#e5e7eb' }}>★</span>
      ))}
    </span>
  );
}

export default function ProductCard({ product, size = 'normal' }) {
  const { addToCart, toggleWishlist, wishlist, navigateTo } = useApp();
  const [adding, setAdding] = useState(false);
  const isWishlisted = wishlist.includes(product.id);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    setAdding(true);
    addToCart(product);
    setTimeout(() => setAdding(false), 900);
  };

  if (size === 'small') {
    return (
      <div
        onClick={() => navigateTo('product', product)}
        className="product-card"
        style={{
          background: 'white',
          borderRadius: '16px',
          overflow: 'hidden',
          cursor: 'pointer',
          minWidth: '150px',
          maxWidth: '160px',
          boxShadow: '0 4px 16px rgba(42,79,215,0.07)',
          border: '1px solid rgba(42,79,215,0.06)',
          transition: 'all 0.25s',
          flexShrink: 0,
        }}
      >
        <div style={{ height: '130px', position: 'relative', background: `${product.color}18`, overflow: 'hidden' }}>
          <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={e => { e.target.style.display = 'none'; }} />
          <button
            onClick={e => { e.stopPropagation(); toggleWishlist(product.id); }}
            style={{ position: 'absolute', top: '8px', right: '8px', background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '50%', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '13px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
          >
            {isWishlisted ? '❤️' : '🤍'}
          </button>
        </div>
        <div style={{ padding: '10px 12px' }}>
          <p style={{ fontSize: '12px', fontWeight: 800, margin: '0 0 2px', color: '#0f172a', lineHeight: 1.3 }}>{product.name}</p>
          <p style={{ fontSize: '11px', color: '#94a3b8', margin: '0 0 8px' }}>{product.subtitle}</p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '14px', fontWeight: 800, color: '#2A4FD7' }}>${product.price}</span>
            <button
              onClick={handleAddToCart}
              style={{ background: adding ? '#10b981' : '#2A4FD7', color: 'white', border: 'none', borderRadius: '8px', padding: '5px 10px', fontSize: '11px', fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'Manrope, sans-serif' }}
            >
              {adding ? '✓' : '+'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <div
      onClick={() => navigateTo('product', product)}
      className="product-card"
      style={{
        background: 'white',
        borderRadius: '20px',
        overflow: 'hidden',
        cursor: 'pointer',
        boxShadow: '0 4px 20px rgba(42,79,215,0.08)',
        border: '1px solid rgba(42,79,215,0.06)',
        transition: 'all 0.25s',
      }}
    >
      <div style={{ height: '190px', position: 'relative', background: `${product.color}15`, overflow: 'hidden' }}>
        <img src={product.image} alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          onError={e => { e.target.style.display = 'none'; e.target.parentElement.innerHTML += `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:64px;">${product.emoji}</div>`; }}
        />
        {product.badge && (
          <span style={{ position: 'absolute', top: '10px', left: '10px', background: product.badgeColor, color: 'white', fontSize: '9px', fontWeight: 800, padding: '3px 8px', borderRadius: '6px', letterSpacing: '0.05em' }}>
            {product.badge}
          </span>
        )}
        <button
          onClick={e => { e.stopPropagation(); toggleWishlist(product.id); }}
          style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(255,255,255,0.95)', border: 'none', borderRadius: '50%', width: '34px', height: '34px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '15px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', transition: 'transform 0.2s' }}
          onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'}
          onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          {isWishlisted ? '❤️' : '🤍'}
        </button>
        {discount && (
          <span style={{ position: 'absolute', bottom: '10px', right: '10px', background: '#ef4444', color: 'white', fontSize: '10px', fontWeight: 800, padding: '3px 7px', borderRadius: '6px' }}>
            -{discount}%
          </span>
        )}
      </div>

      <div style={{ padding: '14px' }}>
        <p style={{ fontSize: '10px', fontWeight: 800, color: '#2A4FD7', margin: '0 0 3px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          {product.subtitle}
        </p>
        <h3 style={{ fontSize: '15px', fontWeight: 800, margin: '0 0 8px', color: '#0f172a' }}>{product.name}</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '10px' }}>
          <StarRating rating={product.rating} size={11} />
          <span style={{ fontSize: '11px', color: '#64748b', fontWeight: 600 }}>
            {product.rating} ({product.reviews.toLocaleString()})
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <span style={{ fontSize: '18px', fontWeight: 800, color: '#2A4FD7' }}>${product.price}</span>
            {product.originalPrice && (
              <span style={{ fontSize: '12px', color: '#94a3b8', textDecoration: 'line-through', marginLeft: '5px' }}>${product.originalPrice}</span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            style={{
              background: adding ? '#10b981' : 'linear-gradient(135deg, #2A4FD7, #4A6FEF)',
              color: 'white', border: 'none', borderRadius: '10px',
              padding: '9px 16px', fontSize: '12px', fontWeight: 700,
              cursor: 'pointer', transition: 'all 0.25s',
              transform: adding ? 'scale(0.95)' : 'scale(1)',
              fontFamily: 'Manrope, sans-serif',
            }}
          >
            {adding ? '✓ Added!' : '+ Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}
