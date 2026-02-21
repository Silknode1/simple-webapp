import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CompanyNode from './CompanyNode';
import CompanyDetail from './CompanyDetail';
import { beverageCompanies, categories } from '../data/beverageData';

export default function ExplorerGrid() {
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('market');

  const filterOptions = [
    { key: 'all', label: 'All Companies' },
    { key: 'public', label: 'Public' },
    { key: 'private', label: 'Private' },
    { key: 'energy', label: 'Energy Drinks' },
    { key: 'soda', label: 'Soda' },
    { key: 'water', label: 'Water' },
    { key: 'functional', label: 'Functional' },
  ];

  const filteredCompanies = useMemo(() => {
    let result = [...beverageCompanies];

    // Apply filter
    if (filter === 'public') result = result.filter(c => c.isPublic);
    if (filter === 'private') result = result.filter(c => !c.isPublic);
    if (filter === 'energy') result = result.filter(c => c.brands.some(b => b.category.includes('Energy')));
    if (filter === 'soda') result = result.filter(c => c.brands.some(b => b.category === 'Soda' || b.category === 'Functional Soda'));
    if (filter === 'water') result = result.filter(c => c.brands.some(b => b.category.includes('Water')));
    if (filter === 'functional') result = result.filter(c => c.brands.some(b => b.category.includes('Functional')));

    // Apply search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(c =>
        c.name.toLowerCase().includes(q) ||
        c.brands.some(b => b.name.toLowerCase().includes(q))
      );
    }

    // Apply sort
    if (sortBy === 'market') result.sort((a, b) => b.marketSharePercent - a.marketSharePercent);
    if (sortBy === 'brands') result.sort((a, b) => b.brands.length - a.brands.length);
    if (sortBy === 'founded') result.sort((a, b) => a.founded - b.founded);
    if (sortBy === 'name') result.sort((a, b) => a.name.localeCompare(b.name));

    return result;
  }, [filter, searchQuery, sortBy]);

  return (
    <section
      id="explorer"
      style={{
        position: 'relative',
        zIndex: 1,
        padding: '4rem 2rem',
        maxWidth: '1400px',
        margin: '0 auto',
      }}
    >
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        style={{ textAlign: 'center', marginBottom: '3rem' }}
      >
        <span style={{
          fontSize: '0.75rem',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.12em',
          color: 'var(--neon-cyan)',
          display: 'block',
          marginBottom: '12px',
        }}>
          Ownership Map
        </span>
        <h2 style={{
          fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)',
          fontWeight: 800,
          letterSpacing: '-0.03em',
          marginBottom: '12px',
        }}>
          Explore the Corporations
        </h2>
        <p style={{
          fontSize: '1rem',
          color: 'var(--text-secondary)',
          maxWidth: '500px',
          margin: '0 auto',
        }}>
          Click any company card to reveal its brand portfolio, financials, and full analytics
        </p>
      </motion.div>

      {/* Controls bar */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '2rem',
          padding: '16px 20px',
          borderRadius: 'var(--radius-lg)',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        {/* Search */}
        <div style={{ position: 'relative', flex: '1 1 240px', maxWidth: '320px' }}>
          <span style={{
            position: 'absolute',
            left: '14px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-muted)',
            fontSize: '0.9rem',
            pointerEvents: 'none',
          }}>⌕</span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search companies or brands..."
            style={{
              width: '100%',
              padding: '10px 14px 10px 38px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-subtle)',
              background: 'rgba(255, 255, 255, 0.03)',
              color: 'var(--text-primary)',
              fontSize: '0.85rem',
              fontFamily: 'inherit',
              outline: 'none',
              transition: 'border-color 0.3s ease',
            }}
            onFocus={(e) => e.target.style.borderColor = 'var(--neon-cyan)'}
            onBlur={(e) => e.target.style.borderColor = 'var(--border-subtle)'}
          />
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {filterOptions.map((opt) => (
            <button
              key={opt.key}
              onClick={() => setFilter(opt.key)}
              style={{
                padding: '7px 14px',
                borderRadius: '100px',
                border: `1px solid ${filter === opt.key ? 'var(--neon-cyan)' : 'var(--border-subtle)'}`,
                background: filter === opt.key ? 'rgba(0, 240, 255, 0.08)' : 'transparent',
                color: filter === opt.key ? 'var(--neon-cyan)' : 'var(--text-secondary)',
                fontSize: '0.78rem',
                fontWeight: 500,
                cursor: 'pointer',
                fontFamily: 'inherit',
                transition: 'all 0.2s ease',
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Sort */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={{
            padding: '8px 14px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-subtle)',
            background: 'var(--bg-card)',
            color: 'var(--text-secondary)',
            fontSize: '0.8rem',
            fontFamily: 'inherit',
            cursor: 'pointer',
            outline: 'none',
          }}
        >
          <option value="market">Sort: Market Share</option>
          <option value="brands">Sort: Brand Count</option>
          <option value="founded">Sort: Founded</option>
          <option value="name">Sort: Name</option>
        </select>
      </motion.div>

      {/* Results count */}
      <div style={{
        fontSize: '0.8rem',
        color: 'var(--text-muted)',
        marginBottom: '16px',
        paddingLeft: '4px',
      }}>
        Showing {filteredCompanies.length} of {beverageCompanies.length} companies
      </div>

      {/* Grid */}
      <motion.div
        layout
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '16px',
        }}
      >
        <AnimatePresence mode="popLayout">
          {filteredCompanies.map((company, index) => (
            <CompanyNode
              key={company.id}
              company={company}
              index={index}
              isSelected={selectedCompany?.id === company.id}
              onClick={() => setSelectedCompany(company)}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty state */}
      {filteredCompanies.length === 0 && (
        <div style={{
          textAlign: 'center',
          padding: '4rem 2rem',
          color: 'var(--text-muted)',
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '12px' }}>∅</div>
          <p>No companies match your search criteria</p>
        </div>
      )}

      {/* Detail modal */}
      <AnimatePresence>
        {selectedCompany && (
          <CompanyDetail
            company={selectedCompany}
            onClose={() => setSelectedCompany(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
