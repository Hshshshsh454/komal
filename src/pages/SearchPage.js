import React, { useState } from 'react';
import { useApp } from '../AppContext';
import ProductCard from '../components/ProductCard';

const FILTERS = ['All', 'Electronics', 'Fashion', 'Home'];

export default function SearchPage() {
  const { products, searchQuery, setSearchQuery } = useApp();
  const [query, setQuery] = useState(searchQuery || '');
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = products.filter(p => {
    const matchFilter = activeFilter === 'All' || p.category === activeFilter;
    const matchQuery = !query ||
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase());
    return matchFilter && matchQuery;
  });

  const handleQueryChange = (val) => {
    setQuery(val);
    setSearchQuery(val);
  };

  return (
    <div style={{ background: '#EEF2FF', minHeight: '100vh', paddingBottom: '32px' }}>
      <div style={{ padding: '20px 20px 0' }}>
        <h1 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', marginBottom: '14px' }}>Browse Products</h1>

        {/* Search Bar */}
        <div style={{ background: 'white', borderRadius: '16px', padding: '4px', display: 'flex', alignItems: 'center', gap: '10px', border: '1.5px solid rgba(42,79,215,0.12)', boxShadow: '0 2px 10px rgba(42,79,215,0.07)', marginBottom: '14px' }}>
          <div style={{ padding: '10px 14px', display: 'flex', alignItems: 'center', gap: '10px', flex: 1 }}>
            <svg width="16" height="16" fill="none" stroke="#94a3b8" strokeWidth="2" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
              <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
            </svg>
            <input
              value={query}
              onChange={e => handleQueryChange(e.target.value)}
              placeholder="Search products..."
              style={{ flex: 1, border: 'none', outline: 'none', fontFamily: 'Manrope, sans-serif', fontSize: '14px', color: '#374151', background: 'transparent' }}
            />
          </div>
          {query && (
            <button onClick={() => handleQueryChange('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', padding: '10px 14px', fontSize: '16px' }}>✕</button>
          )}
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', scrollbarWidth: 'none', marginBottom: '16px', paddingBottom: '4px' }}>
          {FILTERS.map(f => (
            <button key={f} onClick={() => setActiveFilter(f)} style={{
              padding: '7px 16px', borderRadius: '20px',
              fontSize: '12px', fontWeight: 700,
              whiteSpace: 'nowrap', flexShrink: 0,
              border: 'none', cursor: 'pointer',
              fontFamily: 'Manrope, sans-serif',
              transition: 'all 0.2s',
              background: activeFilter === f ? '#2A4FD7' : 'white',
              color: activeFilter === f ? 'white' : '#64748b',
              boxShadow: activeFilter === f ? '0 4px 12px rgba(42,79,215,0.25)' : '0 2px 6px rgba(0,0,0,0.06)',
            }}>
              {f}
            </button>
          ))}
        </div>

        {/* Results count */}
        <p style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '14px', fontWeight: 600 }}>
          {filtered.length} product{filtered.length !== 1 ? 's' : ''} found
        </p>
      </div>

      {/* Results Grid */}
      <div style={{ padding: '0 20px' }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', paddingTop: '60px' }}>
            <div style={{ width: '64px', height: '64px', background: 'white', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', boxShadow: '0 4px 12px rgba(0,0,0,0.06)', fontSize: '28px' }}>✨</div>
            <p style={{ fontWeight: 800, color: '#374151', marginBottom: '6px' }}>No products found</p>
            <p style={{ fontSize: '13px', color: '#94a3b8' }}>Try a different search term or filter</p>
            <button className="btn-primary" style={{ marginTop: '20px' }} onClick={() => { setQuery(''); setSearchQuery(''); setActiveFilter('All'); }}>
              Clear Filters
            </button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {filtered.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
