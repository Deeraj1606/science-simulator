import { useState, useMemo } from 'react';
import {
  ELEMENTS,
  computeMolarMass,
  balanceEquation,
  REACTION_PRESETS,
  type Element as ElementData,
  type MolarMassResult,
  type BalancedEquation
} from '../engines/chemistry';
import { FlaskConical, Atom, Scale, Search, Sparkles, Zap, Layers, Compass } from 'lucide-react';
import BohrAtom from '../components/BohrAtom';

type ChemTab = 'periodic' | 'molar' | 'reactions';

const CATEGORIES = [
  { id: 'all', label: 'All', color: 'var(--clr-text-secondary)' },
  { id: 'alkali-metal', label: 'Alkali Metals', color: '#c9544a' },
  { id: 'alkaline-earth', label: 'Alkaline Earth', color: '#c97b4a' },
  { id: 'transition-metal', label: 'Transition', color: '#7b8ec9' },
  { id: 'post-transition-metal', label: 'Post-Trans.', color: '#5e9a7e' },
  { id: 'metalloid', label: 'Metalloids', color: '#7ec9a0' },
  { id: 'nonmetal', label: 'Nonmetals', color: '#5bc9c0' },
  { id: 'halogen', label: 'Halogens', color: '#c9b44a' },
  { id: 'noble-gas', label: 'Noble Gases', color: '#9a7ec9' },
  { id: 'lanthanide', label: 'Lanthanoids', color: '#c97bc9' },
  { id: 'actinide', label: 'Actinoids', color: '#c95e8e' },
];

function getElementBlock(el: ElementData): string {
  if (el.number >= 57 && el.number <= 71) return 'f-block';
  if (el.number >= 89 && el.number <= 103) return 'f-block';
  if (el.group === 1 || el.group === 2 || el.number === 2) return 's-block';
  if (el.group && el.group >= 13 && el.group <= 18) return 'p-block';
  return 'd-block';
}

function getElementState(num: number): string {
  const gases = [1, 2, 7, 8, 9, 10, 17, 18, 36, 54, 86];
  const liquids = [35, 80];
  if (gases.includes(num)) return 'Gas at STP';
  if (liquids.includes(num)) return 'Liquid at STP';
  return 'Solid at STP';
}

export default function ChemistryPage() {
  const [tab, setTab] = useState<ChemTab>('periodic');

  // --- Periodic Table state ---
  const [elemSearch, setElemSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedElement, setSelectedElement] = useState<ElementData>(
    ELEMENTS.find(e => e.number === 34) || ELEMENTS[0] // Selenium or Hydrogen default
  );

  const searchMatchingNumbers = useMemo(() => {
    const q = elemSearch.toLowerCase().trim();
    if (!q) return null;
    const matches = new Set<number>();
    ELEMENTS.forEach(e => {
      if (
        e.name.toLowerCase().includes(q) ||
        e.symbol.toLowerCase().includes(q) ||
        e.number.toString() === q ||
        e.category.toLowerCase().includes(q)
      ) {
        matches.add(e.number);
      }
    });
    return matches;
  }, [elemSearch]);

  // Break electron config into individual chips
  const configChips = useMemo(() => {
    return selectedElement.electronConfig.split(' ').filter(Boolean);
  }, [selectedElement.electronConfig]);

  // --- Molar Mass state ---
  const [formulaInput, setFormulaInput] = useState('Ca(OH)2');
  const molarResult: MolarMassResult = useMemo(() => {
    return computeMolarMass(formulaInput.trim());
  }, [formulaInput]);

  // --- Reaction Balancer state ---
  const [reactionInput, setReactionInput] = useState('Fe + O2 -> Fe2O3');
  const balancedResult: BalancedEquation = useMemo(() => {
    return balanceEquation(reactionInput.trim());
  }, [reactionInput]);

  return (
    <div className="flex flex-col gap-6">
      {/* Subnav Tabs */}
      <div className="tabs">
        <button
          className={`tab ${tab === 'periodic' ? 'active' : ''}`}
          onClick={() => setTab('periodic')}
        >
          <Atom size={16} /> Periodic Table
        </button>
        <button
          className={`tab ${tab === 'molar' ? 'active' : ''}`}
          onClick={() => setTab('molar')}
        >
          <Scale size={16} /> Molar Mass & Stoichiometry
        </button>
        <button
          className={`tab ${tab === 'reactions' ? 'active' : ''}`}
          onClick={() => setTab('reactions')}
        >
          <FlaskConical size={16} /> Reaction Balancer
        </button>
      </div>

      {/* TAB 1: AUTHENTIC PERIODIC TABLE & SIDE INSPECTOR */}
      {tab === 'periodic' && (
        <div className="periodic-layout-wrapper">
          {/* Main Area: Controls + Scaled Periodic Table */}
          <div className="periodic-main-area">
            {/* Header Controls: Search + Category Filters */}
            <div className="card" style={{ padding: 'var(--sp-3) var(--sp-4)' }}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="badge" style={{ background: 'rgba(216, 125, 146, 0.15)', color: 'var(--clr-accent)', fontWeight: 700 }}>
                    18-Column IUPAC
                  </span>
                  <span className="text-secondary text-xs">Standard Table of 118 Elements</span>
                </div>

                <div className="search-input-wrapper" style={{ width: '220px' }}>
                  <Search size={14} />
                  <input
                    type="text"
                    placeholder="Search name, symbol, #..."
                    value={elemSearch}
                    onChange={e => setElemSearch(e.target.value)}
                    style={{ height: '32px', fontSize: 'var(--text-xs)' }}
                  />
                </div>
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-1 mt-2 pt-2 border-t" style={{ borderColor: 'var(--clr-border-subtle)' }}>
                {CATEGORIES.map(cat => {
                  const isActive = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        fontSize: '11px',
                        padding: '3px 8px',
                        borderRadius: 'var(--radius-sm)',
                        border: `1px solid ${isActive ? cat.color : 'rgba(255, 255, 255, 0.08)'}`,
                        background: isActive ? `${cat.color}25` : 'rgba(0, 0, 0, 0.25)',
                        color: isActive ? '#ffffff' : 'var(--clr-text-secondary)',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      {cat.id !== 'all' && (
                        <span
                          style={{
                            width: '6px',
                            height: '6px',
                            borderRadius: '50%',
                            background: cat.color,
                            display: 'inline-block',
                          }}
                        />
                      )}
                      <span>{cat.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Compact Scaled 18-Column Periodic Table Grid */}
            <div className="card" style={{ padding: 'var(--sp-3)', background: '#190e17', border: '1px solid rgba(226, 141, 157, 0.2)' }}>
              {/* Mobile swipe indicator */}
              <div className="periodic-scroll-hint">
                <span>↔ Swipe horizontally to view all 18 groups & 118 elements</span>
              </div>
              <div className="periodic-table-container">
                <div className="periodic-table-grid">
                  {/* Top-Left Header */}
                  <div className="periodic-grid-header" style={{ gridColumn: 1, gridRow: 1, color: '#e28d9d' }}>
                    #
                  </div>

                  {/* Column Headers: Groups 1 to 18 */}
                  {Array.from({ length: 18 }, (_, i) => i + 1).map(col => (
                    <div
                      key={`col-${col}`}
                      className="periodic-grid-header"
                      style={{ gridColumn: col + 1, gridRow: 1, color: '#dfb2c0' }}
                    >
                      {col}
                    </div>
                  ))}

                  {/* Row Headers: Periods 1 to 7 */}
                  {Array.from({ length: 7 }, (_, i) => i + 1).map(period => (
                    <div
                      key={`period-${period}`}
                      className="periodic-grid-header"
                      style={{ gridColumn: 1, gridRow: period + 1, color: '#dfb2c0' }}
                    >
                      {period}
                    </div>
                  ))}

                  {/* Render All 118 Elements into exact grid coordinates */}
                  {ELEMENTS.map(el => {
                    const isSelected = selectedElement.number === el.number;
                    const matchesSearch = searchMatchingNumbers === null || searchMatchingNumbers.has(el.number);
                    const matchesCategory = selectedCategory === 'all' || el.category === selectedCategory;
                    const isDimmed = !matchesSearch || !matchesCategory;

                    const gridRow = el.row <= 7 ? el.row + 1 : el.row + 1;
                    const gridCol = el.col + 1;

                    return (
                      <button
                        key={el.number}
                        className={`element-cell ${isSelected ? 'selected' : ''} ${isDimmed ? 'dimmed' : ''}`}
                        style={{
                          gridColumn: gridCol,
                          gridRow: gridRow,
                          '--elem-color': el.color,
                          borderColor: isSelected ? el.color : isDimmed ? 'rgba(255,255,255,0.03)' : `${el.color}66`,
                        } as React.CSSProperties}
                        onClick={() => setSelectedElement(el)}
                        title={`${el.number} - ${el.name} (${el.category})`}
                      >
                        <span className="atomic-num">{el.number}</span>
                        <strong className="symbol" style={{ color: isSelected ? '#ffffff' : el.color }}>
                          {el.symbol}
                        </strong>
                        <span className="mass">{el.mass >= 100 ? el.mass.toFixed(1) : el.mass.toFixed(2)}</span>
                      </button>
                    );
                  })}

                  {/* Lanthanide Placeholder in Main Table (Row 6, Col 3) */}
                  <div
                    className="element-placeholder"
                    style={{ gridColumn: 4, gridRow: 7, borderColor: '#c97bc966' }}
                    title="Lanthanoids 57-71"
                  >
                    <span style={{ fontSize: '7px', color: '#c97bc9' }}>57–71</span>
                    <span style={{ fontWeight: 700, fontSize: '9px', color: '#c97bc9' }}>La-Lu</span>
                  </div>

                  {/* Actinide Placeholder in Main Table (Row 7, Col 3) */}
                  <div
                    className="element-placeholder"
                    style={{ gridColumn: 4, gridRow: 8, borderColor: '#c95e8e66' }}
                    title="Actinoids 89-103"
                  >
                    <span style={{ fontSize: '7px', color: '#c95e8e' }}>89–103</span>
                    <span style={{ fontWeight: 700, fontSize: '9px', color: '#c95e8e' }}>Ac-Lr</span>
                  </div>

                  {/* Lanthanides Label */}
                  <div
                    className="periodic-f-block-label"
                    style={{ gridColumn: '1 / span 3', gridRow: 10, color: '#c97bc9' }}
                  >
                    * Lanthanoids
                  </div>

                  {/* Actinides Label */}
                  <div
                    className="periodic-f-block-label"
                    style={{ gridColumn: '1 / span 3', gridRow: 11, color: '#c95e8e' }}
                  >
                    ** Actinoids
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-muted pt-2 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                <span className="flex items-center gap-1">
                  <Compass size={12} /> Horizontal swipe enabled on phone screens.
                </span>
                <span className="flex items-center gap-1">
                  <Sparkles size={12} style={{ color: 'var(--clr-accent)' }} /> Select element to inspect properties on the right.
                </span>
              </div>
            </div>
          </div>

          {/* Side Inspector: Creative Burgundy Specimen Dossier */}
          <div className="periodic-sidebar-inspector">
            <div
              className="specimen-card"
              style={{
                '--elem-color': selectedElement.color,
                borderColor: `${selectedElement.color}77`,
                padding: 'var(--sp-4)',
              } as React.CSSProperties}
            >
              {/* Header Dossier Bar */}
              <div className="flex items-center justify-between mb-3">
                <span
                  style={{
                    fontSize: '10px',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: 'var(--clr-text-tertiary)',
                  }}
                >
                  Element Dossier
                </span>
                <span
                  className="badge"
                  style={{
                    background: `${selectedElement.color}25`,
                    color: selectedElement.color,
                    border: `1px solid ${selectedElement.color}66`,
                    fontSize: '10px',
                    padding: '2px 8px',
                    borderRadius: 'var(--radius-full)',
                    textTransform: 'capitalize',
                  }}
                >
                  {selectedElement.category.replace('-', ' ')}
                </span>
              </div>

              {/* Specimen Card Body (Responsive Grid for Tablet) */}
              <div className="specimen-card-body">
                {/* Specimen Hero Tile */}
                <div className="specimen-hero-tile mb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <span
                        style={{
                          fontSize: '11px',
                          fontFamily: 'var(--font-mono)',
                          color: 'var(--clr-accent)',
                          fontWeight: 700,
                        }}
                      >
                        Z = {selectedElement.number}
                      </span>
                      <h3
                        style={{
                          fontSize: '22px',
                          fontWeight: 800,
                          color: '#ffffff',
                          margin: '2px 0 0',
                          letterSpacing: '-0.02em',
                        }}
                      >
                        {selectedElement.name}
                      </h3>
                    </div>

                    {/* Big Glowing Element Badge */}
                    <div
                      style={{
                        width: '58px',
                        height: '58px',
                        background: 'linear-gradient(135deg, rgba(65, 26, 45, 0.95), rgba(30, 10, 22, 0.98))',
                        borderRadius: 'var(--radius-md)',
                        border: `1.5px solid ${selectedElement.color}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: `0 0 16px ${selectedElement.color}55`,
                      }}
                    >
                      <span
                        style={{
                          fontSize: '26px',
                          fontWeight: 900,
                          color: selectedElement.color,
                          lineHeight: 1,
                          textShadow: `0 0 10px ${selectedElement.color}88`,
                        }}
                      >
                        {selectedElement.symbol}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 mt-2 border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                    <span className="text-xs text-muted">Atomic Weight</span>
                    <span className="font-mono text-sm font-bold" style={{ color: '#ffffff' }}>
                      {selectedElement.mass.toFixed(4)} u
                    </span>
                  </div>
                </div>

                {/* Bohr Atomic Model Shell Diagram */}
                <div
                  className="card mb-3 specimen-bohr-card"
                  style={{
                    background: 'rgba(20, 9, 17, 0.7)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    padding: 'var(--sp-3)',
                  }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-secondary font-medium flex items-center gap-1">
                      <Atom size={13} style={{ color: selectedElement.color }} /> Bohr Electron Shells
                    </span>
                    <span className="text-xs text-muted font-mono">{getElementBlock(selectedElement)}</span>
                  </div>

                  <BohrAtom
                    atomicNumber={selectedElement.number}
                    symbol={selectedElement.symbol}
                    color={selectedElement.color}
                    electronConfig={selectedElement.electronConfig}
                  />
                </div>

                {/* Details Column for Tablet/Desktop */}
                <div className="specimen-details-col">
                  {/* Pauling Electronegativity Gauge */}
                  <div
                    className="card mb-3"
                    style={{
                      background: 'rgba(20, 9, 17, 0.7)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      padding: 'var(--sp-3)',
                    }}
                  >
                    <div className="flex justify-between items-center mb-1 text-xs">
                      <span className="text-secondary flex items-center gap-1">
                        <Zap size={12} style={{ color: 'var(--clr-warning)' }} /> Electronegativity (Pauling)
                      </span>
                      <span className="font-mono font-bold" style={{ color: selectedElement.electronegativity ? 'var(--clr-accent)' : 'var(--clr-text-muted)' }}>
                        {selectedElement.electronegativity ? `${selectedElement.electronegativity.toFixed(2)} / 4.00` : 'None'}
                      </span>
                    </div>
                    <div className="electronegativity-gauge">
                      <div
                        className="electronegativity-fill"
                        style={{
                          width: selectedElement.electronegativity
                            ? `${Math.min(100, (selectedElement.electronegativity / 4.0) * 100)}%`
                            : '0%',
                        }}
                      />
                    </div>
                  </div>

                  {/* Core Physical Metrics Grid */}
                  <div className="grid-2 gap-2 mb-3">
                    <div
                      className="p-2 rounded"
                      style={{ background: 'rgba(20, 9, 17, 0.7)', border: '1px solid rgba(255, 255, 255, 0.06)' }}
                    >
                      <div className="text-muted" style={{ fontSize: '10px' }}>Location</div>
                      <div className="font-mono text-xs font-semibold text-primary">
                        P{selectedElement.period} • G{selectedElement.group ?? 'f'}
                      </div>
                    </div>

                    <div
                      className="p-2 rounded"
                      style={{ background: 'rgba(20, 9, 17, 0.7)', border: '1px solid rgba(255, 255, 255, 0.06)' }}
                    >
                      <div className="text-muted" style={{ fontSize: '10px' }}>State at STP</div>
                      <div className="font-mono text-xs font-semibold text-primary">
                        {getElementState(selectedElement.number)}
                      </div>
                    </div>

                    <div
                      className="p-2 rounded"
                      style={{ background: 'rgba(20, 9, 17, 0.7)', border: '1px solid rgba(255, 255, 255, 0.06)' }}
                    >
                      <div className="text-muted" style={{ fontSize: '10px' }}>Classroom Approx</div>
                      <div className="font-mono text-xs font-semibold text-primary">
                        {selectedElement.massApprox} u
                      </div>
                    </div>

                    <div
                      className="p-2 rounded"
                      style={{ background: 'rgba(20, 9, 17, 0.7)', border: '1px solid rgba(255, 255, 255, 0.06)' }}
                    >
                      <div className="text-muted" style={{ fontSize: '10px' }}>Block</div>
                      <div className="font-mono text-xs font-semibold" style={{ color: selectedElement.color }}>
                        {getElementBlock(selectedElement)}
                      </div>
                    </div>
                  </div>

                  {/* Electron Configuration Subshell Chips */}
                  <div
                    className="p-3 rounded-lg mb-3"
                    style={{ background: 'rgba(20, 9, 17, 0.7)', border: '1px solid rgba(255, 255, 255, 0.06)' }}
                  >
                    <div className="text-muted text-xs mb-2 flex items-center gap-1">
                      <Layers size={12} /> Quantum Electron Subshells
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {configChips.map((chip, i) => (
                        <span key={i} className="electron-chip">
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Button */}
                  <button
                    className="btn btn-primary btn-sm w-full"
                    style={{
                      background: `linear-gradient(135deg, ${selectedElement.color}, #7b324f)`,
                      boxShadow: `0 4px 14px ${selectedElement.color}44`,
                      border: 'none',
                      fontWeight: 600,
                      height: '34px',
                    }}
                    onClick={() => {
                      setFormulaInput(selectedElement.symbol + '2O');
                      setTab('molar');
                    }}
                  >
                    <Scale size={14} /> Calculate Molar Mass with {selectedElement.symbol}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MOLAR MASS CALCULATOR */}
      {tab === 'molar' && (
        <div className="grid-2">
          {/* Input & Presets */}
          <div className="card">
            <div className="card-header">
              <div className="card-icon" style={{ background: 'var(--clr-accent-subtle)', color: 'var(--clr-accent)' }}>
                <Scale size={20} />
              </div>
              <div>
                <div className="card-title">Molar Mass & Formula Parser</div>
                <div className="card-description">Supports parentheses like Ca(OH)2, Fe2(SO4)3</div>
              </div>
            </div>

            <div className="flex flex-col gap-4 mt-2">
              <div className="form-group">
                <label className="form-label">Chemical Formula</label>
                <input
                  type="text"
                  className="form-input text-lg"
                  value={formulaInput}
                  onChange={e => setFormulaInput(e.target.value)}
                  placeholder="e.g. H2SO4, C6H12O6, CuSO4"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {['H2O', 'CO2', 'NaCl', 'H2SO4', 'C6H12O6', 'Ca(OH)2', 'Fe2(SO4)3', 'KMnO4'].map(p => (
                  <button
                    key={p}
                    className="btn btn-secondary btn-sm"
                    onClick={() => setFormulaInput(p)}
                  >
                    {p}
                  </button>
                ))}
              </div>

              {molarResult.error ? (
                <div className="card" style={{ borderColor: 'var(--clr-error)', background: 'var(--clr-error-subtle)', color: 'var(--clr-error)' }}>
                  {molarResult.error}
                </div>
              ) : (
                <div className="result-panel mt-2">
                  <div className="result-label">Total Molar Mass</div>
                  <div className="result-value text-accent">{molarResult.molarMass.toFixed(4)} g/mol</div>
                  <div className="text-secondary text-xs mt-1">
                    Approximate integer mass: {molarResult.molarMassApprox} g/mol
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Elemental Breakdown */}
          <div className="card">
            <div className="card-title text-base mb-3">Elemental Composition Breakdown</div>

            {!molarResult.error && molarResult.breakdown.length > 0 ? (
              <div className="flex flex-col gap-4">
                <div className="table-responsive">
                  <table className="table" style={{ width: '100%', fontSize: 'var(--text-sm)' }}>
                    <thead>
                      <tr>
                        <th>Element</th>
                        <th>Atoms</th>
                        <th>Atomic Mass</th>
                        <th style={{ textAlign: 'right' }}>Mass %</th>
                      </tr>
                    </thead>
                    <tbody>
                      {molarResult.breakdown.map(b => {
                        const pct = molarResult.molarMass > 0 ? (b.contribution / molarResult.molarMass) * 100 : 0;
                        return (
                          <tr key={b.symbol}>
                            <td><strong>{b.symbol}</strong></td>
                            <td>{b.count}</td>
                            <td>{b.mass.toFixed(3)} u</td>
                            <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}>
                              {pct.toFixed(2)}%
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Percentage composition bars */}
                <div className="flex flex-col gap-2 mt-2">
                  {molarResult.breakdown.map((b, idx) => {
                    const pct = molarResult.molarMass > 0 ? (b.contribution / molarResult.molarMass) * 100 : 0;
                    const colors = ['var(--clr-accent)', 'var(--clr-info)', 'var(--clr-warning)', 'var(--clr-success)', '#b589d6'];
                    const color = colors[idx % colors.length];
                    return (
                      <div key={b.symbol}>
                        <div className="flex justify-between text-xs mb-1">
                          <span style={{ color }}>{b.symbol} ({b.count}×)</span>
                          <span className="font-mono text-muted">{pct.toFixed(1)}%</span>
                        </div>
                        <div style={{ height: '6px', background: 'var(--clr-bg-primary)', borderRadius: '3px', overflow: 'hidden' }}>
                          <div style={{ width: `${pct}%`, height: '100%', background: color }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="text-secondary text-sm">Enter a valid chemical formula to see the element breakdown.</div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: REACTION BALANCER */}
      {tab === 'reactions' && (
        <div className="grid-2">
          {/* Reaction Input */}
          <div className="card">
            <div className="card-header">
              <div className="card-icon" style={{ background: 'var(--clr-accent-subtle)', color: 'var(--clr-accent)' }}>
                <FlaskConical size={20} />
              </div>
              <div>
                <div className="card-title">Chemical Equation Balancer</div>
                <div className="card-description">Linear algebra null-space stoichiometric balancing</div>
              </div>
            </div>

            <div className="flex flex-col gap-4 mt-2">
              <div className="form-group">
                <label className="form-label">Unbalanced Equation</label>
                <input
                  type="text"
                  className="form-input text-lg font-mono"
                  value={reactionInput}
                  onChange={e => setReactionInput(e.target.value)}
                  placeholder="e.g. H2 + O2 -> H2O"
                />
              </div>

              <div>
                <label className="form-label mb-2">Preset Classic Reactions</label>
                <div className="flex flex-wrap gap-2">
                  {REACTION_PRESETS.map(p => (
                    <button
                      key={p.label}
                      className="btn btn-secondary btn-sm"
                      onClick={() => setReactionInput(p.equation)}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {balancedResult.error ? (
                <div className="card" style={{ borderColor: 'var(--clr-error)', background: 'var(--clr-error-subtle)', color: 'var(--clr-error)' }}>
                  {balancedResult.error}
                </div>
              ) : (
                <div className="result-panel mt-2">
                  <div className="result-label">Balanced Chemical Equation</div>
                  <div className="result-value text-accent font-mono text-xl" style={{ wordBreak: 'break-all' }}>
                    {balancedResult.balanced}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Stoichiometric Information */}
          <div className="card">
            <div className="card-title text-base mb-3">Reaction Stoichiometry</div>

            {!balancedResult.error && balancedResult.coefficients.length > 0 ? (
              <div className="flex flex-col gap-4">
                <div className="grid-2">
                  <div className="result-panel">
                    <div className="result-label">Reactants</div>
                    <ul className="text-sm font-mono mt-1" style={{ listStyle: 'disc inside' }}>
                      {balancedResult.reactants.map((r, i) => (
                        <li key={i}>{balancedResult.coefficients[i]} {r}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="result-panel">
                    <div className="result-label">Products</div>
                    <ul className="text-sm font-mono mt-1" style={{ listStyle: 'disc inside' }}>
                      {balancedResult.products.map((p, i) => (
                        <li key={i}>{balancedResult.coefficients[balancedResult.reactants.length + i]} {p}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-muted mt-2">
                  <span className="badge" style={{ background: 'var(--clr-accent-subtle)', color: 'var(--clr-accent)' }}>Verified</span>
                  <span>Conservation of mass is verified for all atomic species across the reaction barrier.</span>
                </div>
              </div>
            ) : (
              <div className="text-secondary text-sm">Provide a reaction with Reactants -&gt; Products to inspect stoichiometric ratios.</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
