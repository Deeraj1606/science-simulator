import { useState, useCallback, useEffect } from 'react';
import { evaluate, type CalcResult, type AngleMode } from '../engines/calculator';
import { Delete, RotateCcw, Clock } from 'lucide-react';

const KEYPAD_LAYOUT = [
  // Row 1: Functions
  [
    { label: 'sin', value: 'sin(', type: 'fn' },
    { label: 'cos', value: 'cos(', type: 'fn' },
    { label: 'tan', value: 'tan(', type: 'fn' },
    { label: 'π', value: 'pi', type: 'fn' },
    { label: 'e', value: 'e', type: 'fn' },
  ],
  // Row 2: More functions
  [
    { label: 'sin⁻¹', value: 'asin(', type: 'fn' },
    { label: 'cos⁻¹', value: 'acos(', type: 'fn' },
    { label: 'tan⁻¹', value: 'atan(', type: 'fn' },
    { label: 'ln', value: 'log(', type: 'fn' },
    { label: 'log₁₀', value: 'log10(', type: 'fn' },
  ],
  // Row 3: Powers/roots
  [
    { label: 'x²', value: '^2', type: 'fn' },
    { label: 'x³', value: '^3', type: 'fn' },
    { label: 'xʸ', value: '^', type: 'op' },
    { label: '√', value: 'sqrt(', type: 'fn' },
    { label: 'n!', value: '!', type: 'fn' },
  ],
  // Row 4: ( ) % / C
  [
    { label: '(', value: '(', type: 'op' },
    { label: ')', value: ')', type: 'op' },
    { label: '%', value: '%', type: 'op' },
    { label: '÷', value: '/', type: 'op' },
    { label: 'C', value: 'clear', type: 'fn' },
  ],
  // Row 5-7: Number pad
  [
    { label: '7', value: '7', type: 'num' },
    { label: '8', value: '8', type: 'num' },
    { label: '9', value: '9', type: 'num' },
    { label: '×', value: '*', type: 'op' },
    { label: '⌫', value: 'backspace', type: 'fn' },
  ],
  [
    { label: '4', value: '4', type: 'num' },
    { label: '5', value: '5', type: 'num' },
    { label: '6', value: '6', type: 'num' },
    { label: '−', value: '-', type: 'op' },
    { label: 'Ans', value: 'ans', type: 'fn' },
  ],
  [
    { label: '1', value: '1', type: 'num' },
    { label: '2', value: '2', type: 'num' },
    { label: '3', value: '3', type: 'num' },
    { label: '+', value: '+', type: 'op' },
    { label: '=', value: 'equals', type: 'action' },
  ],
  [
    { label: '0', value: '0', type: 'num', wide: true },
    { label: '.', value: '.', type: 'num' },
    { label: '±', value: 'negate', type: 'fn' },
    { label: 'EXP', value: 'e', type: 'fn' },
  ],
];

export default function CalculatorPage() {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState<CalcResult | null>(null);
  const [angleMode, setAngleMode] = useState<AngleMode>('deg');
  const [history, setHistory] = useState<CalcResult[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [lastAnswer, setLastAnswer] = useState<string>('0');

  const handleKey = useCallback((value: string) => {
    switch (value) {
      case 'clear':
        setExpression('');
        setResult(null);
        break;
      case 'backspace':
        setExpression(prev => prev.slice(0, -1));
        break;
      case 'equals': {
        if (!expression.trim()) return;
        const res = evaluate(expression, angleMode);
        setResult(res);
        if (!res.error && res.result) {
          setLastAnswer(res.result);
          setHistory(prev => [res, ...prev].slice(0, 50));
        }
        break;
      }
      case 'ans':
        setExpression(prev => prev + lastAnswer);
        break;
      case 'negate':
        setExpression(prev => {
          if (prev.startsWith('-')) return prev.slice(1);
          return '-' + prev;
        });
        break;
      default:
        setExpression(prev => prev + value);
    }
  }, [expression, angleMode, lastAnswer]);

  // Keyboard input
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'Enter') { e.preventDefault(); handleKey('equals'); }
      else if (e.key === 'Backspace') { e.preventDefault(); handleKey('backspace'); }
      else if (e.key === 'Escape') { handleKey('clear'); }
      else if (/^[0-9+\-*/().^%!]$/.test(e.key)) { handleKey(e.key); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [handleKey]);

  return (
    <div className="fade-in" style={{ maxWidth: 520, margin: '0 auto' }}>
      {/* Angle mode toggle */}
      <div className="flex items-center justify-between mb-4">
        <div className="toggle-group">
          <button
            className={`toggle-option ${angleMode === 'deg' ? 'active' : ''}`}
            onClick={() => setAngleMode('deg')}
          >
            DEG
          </button>
          <button
            className={`toggle-option ${angleMode === 'rad' ? 'active' : ''}`}
            onClick={() => setAngleMode('rad')}
          >
            RAD
          </button>
        </div>
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => setShowHistory(!showHistory)}
        >
          <Clock size={14} />
          History
        </button>
      </div>

      {/* Display */}
      <div style={{
        background: 'radial-gradient(ellipse at top left, rgba(70, 28, 50, 0.96), rgba(16, 6, 13, 0.98))',
        border: '1px solid rgba(201, 123, 139, 0.25)',
        borderRadius: 'var(--radius-xl)',
        padding: '20px 24px',
        boxShadow: '0 8px 36px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.08)',
        position: 'relative',
        overflow: 'hidden',
        marginBottom: 'var(--sp-4)',
      }}>
        <div style={{
          position: 'absolute', top: -40, right: -30,
          width: 140, height: 140,
          background: 'radial-gradient(circle, rgba(201,123,139,0.18) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          minHeight: 28,
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-base)',
          color: 'rgba(226, 141, 157, 0.55)',
          wordBreak: 'break-all',
          marginBottom: 8,
          letterSpacing: '0.02em',
        }}>
          {expression || '0'}
        </div>
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'clamp(1.6rem, 5vw, 2.25rem)',
          fontWeight: 700,
          color: result?.error ? 'var(--clr-error)' : 'var(--clr-accent-hover)',
          wordBreak: 'break-all',
          minHeight: 50,
          textShadow: result?.error ? 'none' : '0 0 28px rgba(201, 123, 139, 0.55)',
          letterSpacing: '-0.02em',
        }}>
          {result ? (result.error ? result.error : result.result) : ''}
        </div>
      </div>

      {/* Keypad */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {KEYPAD_LAYOUT.map((row, ri) => (
          <div key={ri} className="keypad" style={{ gridTemplateColumns: `repeat(5, 1fr)` }}>
            {row.map((btn, bi) => (
              <button
                key={bi}
                className={`keypad-btn ${btn.type === 'op' ? 'op' : ''} ${btn.type === 'fn' ? 'fn' : ''} ${btn.type === 'action' ? 'action' : ''} ${'wide' in btn && btn.wide ? 'wide' : ''}`}
                onClick={() => handleKey(btn.value)}
                id={`calc-btn-${btn.label.replace(/[^a-zA-Z0-9]/g, '_')}`}
              >
                {btn.label === '⌫' ? <Delete size={16} /> : btn.label}
              </button>
            ))}
          </div>
        ))}
      </div>

      {/* History panel */}
      {showHistory && (
        <div className="card mt-4">
          <div className="flex items-center justify-between mb-2">
            <span style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>Calculation History</span>
            <button className="btn btn-ghost btn-sm" onClick={() => setHistory([])}>
              <RotateCcw size={12} /> Clear
            </button>
          </div>
          {history.length === 0 ? (
            <div className="text-muted" style={{ fontSize: 'var(--text-sm)', padding: 'var(--sp-4)', textAlign: 'center' }}>
              No calculations yet
            </div>
          ) : (
            <div style={{ maxHeight: 220, overflow: 'auto' }}>
              {history.map((h, i) => (
                <div
                  key={i}
                  style={{
                    padding: 'var(--sp-3) var(--sp-2)',
                    borderBottom: '1px solid rgba(255,255,255,0.04)',
                    cursor: 'pointer',
                    borderRadius: 'var(--radius-sm)',
                    transition: 'background 0.15s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'rgba(201,123,139,0.06)')}
                  onMouseLeave={e => (e.currentTarget.style.background = '')}
                  onClick={() => {
                    setExpression(h.expression);
                    setResult(h);
                  }}
                >
                  <div className="mono" style={{ fontSize: 'var(--text-xs)', color: 'var(--clr-text-secondary)' }}>
                    {h.expression}
                  </div>
                  <div className="mono" style={{ fontSize: 'var(--text-base)', color: 'var(--clr-accent-hover)', fontWeight: 600 }}>
                    = {h.result}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
