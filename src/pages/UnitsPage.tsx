import { useState, useMemo } from 'react';
import {
  CONVERSION_CATEGORIES,
  TEMPERATURE_UNITS,
  convert,
  convertTemperature,
  type UnitDef
} from '../engines/units';
import { ArrowRightLeft, Sparkles, HelpCircle } from 'lucide-react';

export default function UnitsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Length');
  const [fromValue, setFromValue] = useState<string>('1');
  const [fromUnitIndex, setFromUnitIndex] = useState<number>(1); // e.g., km
  const [toUnitIndex, setToUnitIndex] = useState<number>(0);   // e.g., m
  const [tempFrom, setTempFrom] = useState<string>('°C');
  const [tempTo, setTempTo] = useState<string>('°F');

  const isTemperature = selectedCategory === 'Temperature';

  const categoryObj = useMemo(() => {
    return CONVERSION_CATEGORIES.find(c => c.name === selectedCategory);
  }, [selectedCategory]);

  const units: UnitDef[] = useMemo(() => categoryObj?.units || [], [categoryObj]);

  const handleCategoryChange = (catName: string) => {
    setSelectedCategory(catName);
    setFromUnitIndex(0);
    setToUnitIndex(1);
  };

  const handleSwap = () => {
    if (isTemperature) {
      setTempFrom(tempTo);
      setTempTo(tempFrom);
    } else {
      const temp = fromUnitIndex;
      setFromUnitIndex(toUnitIndex);
      setToUnitIndex(temp);
    }
  };

  const conversionResult = useMemo(() => {
    const val = parseFloat(fromValue);
    if (isNaN(val)) return null;

    if (isTemperature) {
      const res = convertTemperature(val, tempFrom, tempTo);
      return isNaN(res) ? null : res;
    }

    if (units.length === 0) return null;
    const uFrom = units[fromUnitIndex] || units[0];
    const uTo = units[toUnitIndex] || units[1] || units[0];
    return convert(val, uFrom, uTo);
  }, [fromValue, isTemperature, tempFrom, tempTo, units, fromUnitIndex, toUnitIndex]);

  const currentFromUnit = isTemperature ? tempFrom : units[fromUnitIndex]?.symbol;
  const currentToUnit = isTemperature ? tempTo : units[toUnitIndex]?.symbol;

  return (
    <div className="flex flex-col gap-6">
      {/* Page hero */}
      <div className="page-hero">
        <div className="flex items-center gap-3">
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: 'linear-gradient(135deg, rgba(91,201,192,0.2), rgba(91,201,192,0.08))',
            border: '1px solid rgba(91,201,192,0.25)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 16px rgba(91,201,192,0.15)',
          }}>
            <ArrowRightLeft size={22} color="#5bc9c0" />
          </div>
          <div>
            <div className="page-hero-title">Unit Converter</div>
            <div className="page-hero-subtitle">Precision conversion across 10 physical dimensions</div>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="tabs" style={{ overflowX: 'auto', flexWrap: 'nowrap' }}>
        {CONVERSION_CATEGORIES.map(c => (
          <button
            key={c.name}
            className={`tab ${selectedCategory === c.name ? 'active' : ''}`}
            onClick={() => handleCategoryChange(c.name)}
          >
            {c.name}
          </button>
        ))}
        <button
          className={`tab ${selectedCategory === 'Temperature' ? 'active' : ''}`}
          onClick={() => handleCategoryChange('Temperature')}
        >
          Temperature
        </button>
      </div>

      <div className="grid-2">
        {/* Converter Card */}
        <div className="card">
          <div className="card-header">
            <div className="card-icon" style={{ background: 'var(--clr-accent-subtle)', color: 'var(--clr-accent)' }}>
              <ArrowRightLeft size={20} />
            </div>
            <div>
              <div className="card-title">{selectedCategory} Conversion</div>
              <div className="card-description">Precision dimensional transformations</div>
            </div>
          </div>

          <div className="flex flex-col gap-4 mt-2">
            <div className="form-group">
              <label className="form-label">Input Value</label>
              <input
                type="number"
                className="form-input text-lg"
                value={fromValue}
                onChange={e => setFromValue(e.target.value)}
                placeholder="Enter value"
              />
            </div>

            <div className="grid-2 items-center">
              <div className="form-group">
                <label className="form-label">From</label>
                {isTemperature ? (
                  <select
                    className="form-input"
                    value={tempFrom}
                    onChange={e => setTempFrom(e.target.value)}
                  >
                    {TEMPERATURE_UNITS.map(u => (
                      <option key={u} value={u}>{u}</option>
                    ))}
                  </select>
                ) : (
                  <select
                    className="form-input"
                    value={fromUnitIndex}
                    onChange={e => setFromUnitIndex(parseInt(e.target.value))}
                  >
                    {units.map((u, i) => (
                      <option key={u.name} value={i}>{u.name} ({u.symbol})</option>
                    ))}
                  </select>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">To</label>
                {isTemperature ? (
                  <select
                    className="form-input"
                    value={tempTo}
                    onChange={e => setTempTo(e.target.value)}
                  >
                    {TEMPERATURE_UNITS.map(u => (
                      <option key={u} value={u}>{u}</option>
                    ))}
                  </select>
                ) : (
                  <select
                    className="form-input"
                    value={toUnitIndex}
                    onChange={e => setToUnitIndex(parseInt(e.target.value))}
                  >
                    {units.map((u, i) => (
                      <option key={u.name} value={i}>{u.name} ({u.symbol})</option>
                    ))}
                  </select>
                )}
              </div>
            </div>

            <div className="flex justify-center my-1">
              <button
                className="btn btn-secondary btn-sm"
                onClick={handleSwap}
                title="Swap units"
              >
                <ArrowRightLeft size={14} /> Swap Units
              </button>
            </div>

            {/* Result Box */}
            <div className="result-panel mt-2">
              <div className="result-label">Calculated Result</div>
              <div className="result-value text-accent" style={{ wordBreak: 'break-all' }}>
                {conversionResult !== null
                  ? `${conversionResult.toLocaleString(undefined, { maximumFractionDigits: 6 })} ${currentToUnit}`
                  : 'Invalid Input'}
              </div>
              <div className="text-secondary text-sm mt-2">
                {fromValue} {currentFromUnit} = {conversionResult !== null ? conversionResult.toLocaleString(undefined, { maximumFractionDigits: 6 }) : '—'} {currentToUnit}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Reference Table for this Category */}
        <div className="card">
          <div className="card-header">
            <div className="card-icon" style={{ background: 'var(--clr-info-subtle)', color: 'var(--clr-info)' }}>
              <Sparkles size={20} />
            </div>
            <div>
              <div className="card-title">Unit Reference</div>
              <div className="card-description">Relative scaling & factors</div>
            </div>
          </div>

          {!isTemperature ? (
            <div style={{ maxHeight: '380px', overflowY: 'auto' }}>
              <table className="table" style={{ width: '100%', fontSize: 'var(--text-sm)' }}>
                <thead>
                  <tr>
                    <th>Unit</th>
                    <th>Symbol</th>
                    <th style={{ textAlign: 'right' }}>Factor to Base</th>
                  </tr>
                </thead>
                <tbody>
                  {units.map((u, i) => (
                    <tr
                      key={u.name}
                      style={{
                        background: i === fromUnitIndex ? 'var(--clr-accent-muted)' : undefined,
                        cursor: 'pointer'
                      }}
                      onClick={() => setFromUnitIndex(i)}
                    >
                      <td><strong>{u.name}</strong></td>
                      <td><code>{u.symbol}</code></td>
                      <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}>
                        {u.toBase >= 1e6 || (u.toBase > 0 && u.toBase <= 1e-4)
                          ? u.toBase.toExponential(4)
                          : u.toBase}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="flex flex-col gap-3 text-sm text-secondary">
              <p>Temperature formulas:</p>
              <div className="card" style={{ background: 'var(--clr-bg-primary)' }}>
                <code>[°F] = [°C] × 9/5 + 32</code><br/>
                <code>[K] = [°C] + 273.15</code><br/>
                <code>[°R] = [K] × 9/5</code>
              </div>
              <div className="flex items-center gap-2 mt-4 text-xs text-muted">
                <HelpCircle size={14} /> Absolute zero = 0 K = -273.15 °C = -459.67 °F
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
