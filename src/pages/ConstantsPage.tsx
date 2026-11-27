import { useState, useMemo } from 'react';
import { SCIENTIFIC_CONSTANTS, type SciConstant } from '../engines/units';
import { Search, Copy, Check, BookOpen } from 'lucide-react';

export default function ConstantsPage() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [copiedSymbol, setCopiedSymbol] = useState<string | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>();
    SCIENTIFIC_CONSTANTS.forEach(c => set.add(c.category));
    return ['All', ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return SCIENTIFIC_CONSTANTS.filter(c => {
      const matchCat = selectedCategory === 'All' || c.category === selectedCategory;
      const matchSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.symbol.toLowerCase().includes(q) ||
        c.unit.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [search, selectedCategory]);

  const copyValue = (c: SciConstant) => {
    navigator.clipboard.writeText(c.numericValue.toString());
    setCopiedSymbol(c.symbol);
    setTimeout(() => setCopiedSymbol(null), 1800);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Page hero */}
      <div className="page-hero">
        <div className="flex items-center gap-3">
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: 'linear-gradient(135deg, rgba(201,123,139,0.25), rgba(201,123,139,0.1))',
            border: '1px solid rgba(201,123,139,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 16px rgba(201,123,139,0.2)',
          }}>
            <BookOpen size={22} color="var(--clr-accent-hover)" />
          </div>
          <div>
            <div className="page-hero-title">Physical Constants</div>
            <div className="page-hero-subtitle">CODATA recommended values &amp; fundamental limits</div>
          </div>
        </div>
      </div>

      {/* Top search & category controls */}
      <div className="card">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="search-input-wrapper" style={{ width: '280px' }}>
            <Search size={16} />
            <input
              type="text"
              placeholder="Search constants..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              aria-label="Search constants"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="tabs mt-4" style={{ overflowX: 'auto', flexWrap: 'nowrap' }}>
          {categories.map(cat => (
            <button
              key={cat}
              className={`tab ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Constants Grid */}
      <div className="constants-grid">
        {filtered.map(c => {
          const isCopied = copiedSymbol === c.symbol;
          return (
            <div key={c.symbol + c.name} className="card card-hover flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div style={{ fontWeight: 600, color: 'var(--clr-text-primary)', fontSize: 'var(--text-base)' }}>
                    {c.name}
                  </div>
                  <span
                    className="badge"
                    style={{
                      background: 'var(--clr-accent-muted)',
                      color: 'var(--clr-accent)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 'var(--text-xs)',
                      padding: '2px 8px',
                      borderRadius: 'var(--radius-sm)'
                    }}
                  >
                    {c.symbol}
                  </span>
                </div>
                <div className="text-secondary text-xs mb-3">
                  Category: <strong>{c.category}</strong>
                </div>
              </div>

              <div className="pt-3 border-t" style={{ borderColor: 'var(--clr-border)' }}>
                <div className="flex items-baseline justify-between mb-1">
                  <span className="text-xs text-muted">Value:</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-base)', color: 'var(--clr-text-primary)' }}>
                    {c.value}
                  </span>
                </div>
                <div className="flex items-baseline justify-between mb-3">
                  <span className="text-xs text-muted">Units:</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--clr-text-secondary)' }}>
                    {c.unit}
                  </span>
                </div>

                <div className="flex justify-end">
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => copyValue(c)}
                    title="Copy numeric value"
                  >
                    {isCopied ? (
                      <>
                        <Check size={14} style={{ color: 'var(--clr-success)' }} />
                        <span style={{ color: 'var(--clr-success)' }}>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        <span>Copy Value</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="card text-center p-8 text-secondary">
          No constants found matching "{search}" in category "{selectedCategory}".
        </div>
      )}
    </div>
  );
}
