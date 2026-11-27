import { useState, useMemo, useRef, useEffect } from 'react';
import { LineChart, Sliders, RefreshCw, Eye } from 'lucide-react';

interface FunctionPreset {
  name: string;
  expression: string;
  defaultA: number;
  defaultB: number;
  defaultC: number;
  desc: string;
}

const PRESETS: FunctionPreset[] = [
  { name: 'Sine Wave', expression: 'a * Math.sin(b * x + c)', defaultA: 2, defaultB: 1, defaultC: 0, desc: 'y = a·sin(b·x + c)' },
  { name: 'Damped Oscillation', expression: 'a * Math.exp(-0.2 * Math.abs(x)) * Math.cos(b * x + c)', defaultA: 3, defaultB: 3, defaultC: 0, desc: 'y = a·e^(-0.2|x|)·cos(bx+c)' },
  { name: 'Quadratic Parabola', expression: 'a * x * x + b * x + c', defaultA: 0.5, defaultB: -1, defaultC: -2, desc: 'y = ax² + bx + c' },
  { name: 'Cubic Polynomial', expression: 'a * Math.pow(x, 3) + b * x + c', defaultA: 0.1, defaultB: -2, defaultC: 1, desc: 'y = ax³ + bx + c' },
  { name: 'Gaussian Curve', expression: 'a * Math.exp(-Math.pow((x - c) / b, 2))', defaultA: 3, defaultB: 2, defaultC: 0, desc: 'y = a·exp(-((x-c)/b)²)' },
  { name: 'Sigmoid Logistic', expression: 'a / (1 + Math.exp(-b * (x - c)))', defaultA: 4, defaultB: 1.5, defaultC: 0, desc: 'y = a / (1 + e^(-b(x-c)))' },
];

export default function GraphingPage() {
  const [selectedPreset, setSelectedPreset] = useState<FunctionPreset>(PRESETS[0]);
  const [paramA, setParamA] = useState<number>(PRESETS[0].defaultA);
  const [paramB, setParamB] = useState<number>(PRESETS[0].defaultB);
  const [paramC, setParamC] = useState<number>(PRESETS[0].defaultC);

  const [xMin, setXMin] = useState<number>(-10);
  const [xMax, setXMax] = useState<number>(10);
  const [yMin, setYMin] = useState<number>(-5);
  const [yMax, setYMax] = useState<number>(5);

  const [hoverCoord, setHoverCoord] = useState<{ x: number; y: number } | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleSelectPreset = (p: FunctionPreset) => {
    setSelectedPreset(p);
    setParamA(p.defaultA);
    setParamB(p.defaultB);
    setParamC(p.defaultC);
  };

  // Compile function
  const evalFunc = useMemo(() => {
    try {
      // Create safe evaluation closure with parameters
      return new Function('x', 'a', 'b', 'c', `try { return ${selectedPreset.expression}; } catch (e) { return NaN; }`) as (x: number, a: number, b: number, c: number) => number;
    } catch {
      return () => 0;
    }
  }, [selectedPreset.expression]);

  // Draw on Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Clear background
    ctx.fillStyle = '#171417';
    ctx.fillRect(0, 0, width, height);

    // Coordinate transforms
    const toScreenX = (x: number) => ((x - xMin) / (xMax - xMin)) * width;
    const toScreenY = (y: number) => height - ((y - yMin) / (yMax - yMin)) * height;

    // Draw Grid
    ctx.strokeStyle = '#2d2228';
    ctx.lineWidth = 1;

    // Vertical grid lines
    const xStep = (xMax - xMin) <= 10 ? 1 : (xMax - xMin) <= 30 ? 2 : 5;
    for (let x = Math.ceil(xMin / xStep) * xStep; x <= xMax; x += xStep) {
      const sx = toScreenX(x);
      ctx.beginPath();
      ctx.moveTo(sx, 0);
      ctx.lineTo(sx, height);
      ctx.stroke();

      // Tick label
      ctx.fillStyle = '#8a7580';
      ctx.font = '10px JetBrains Mono, monospace';
      ctx.fillText(x.toString(), sx + 3, toScreenY(0) > height - 15 ? height - 5 : toScreenY(0) + 12);
    }

    // Horizontal grid lines
    const yStep = (yMax - yMin) <= 10 ? 1 : (yMax - yMin) <= 30 ? 2 : 5;
    for (let y = Math.ceil(yMin / yStep) * yStep; y <= yMax; y += yStep) {
      const sy = toScreenY(y);
      ctx.beginPath();
      ctx.moveTo(0, sy);
      ctx.lineTo(width, sy);
      ctx.stroke();

      if (y !== 0) {
        ctx.fillStyle = '#8a7580';
        ctx.font = '10px JetBrains Mono, monospace';
        ctx.fillText(y.toString(), toScreenX(0) < 25 ? 5 : toScreenX(0) + 4, sy - 3);
      }
    }

    // Main Axes
    ctx.strokeStyle = '#6b5a62';
    ctx.lineWidth = 2;

    // X Axis
    const originY = toScreenY(0);
    ctx.beginPath();
    ctx.moveTo(0, originY);
    ctx.lineTo(width, originY);
    ctx.stroke();

    // Y Axis
    const originX = toScreenX(0);
    ctx.beginPath();
    ctx.moveTo(originX, 0);
    ctx.lineTo(originX, height);
    ctx.stroke();

    // Plot Curve
    ctx.strokeStyle = '#c97b8b';
    ctx.lineWidth = 3;
    ctx.beginPath();

    const steps = width * 2;
    const dx = (xMax - xMin) / steps;
    let started = false;

    for (let i = 0; i <= steps; i++) {
      const x = xMin + i * dx;
      const y = evalFunc(x, paramA, paramB, paramC);

      if (isNaN(y) || !isFinite(y)) {
        started = false;
        continue;
      }

      const sx = toScreenX(x);
      const sy = toScreenY(y);

      if (!started) {
        ctx.moveTo(sx, sy);
        started = true;
      } else {
        ctx.lineTo(sx, sy);
      }
    }
    ctx.stroke();

    // If hover point active, draw indicator
    if (hoverCoord) {
      const hx = toScreenX(hoverCoord.x);
      const hy = toScreenY(hoverCoord.y);

      ctx.fillStyle = '#d4a855';
      ctx.beginPath();
      ctx.arc(hx, hy, 5, 0, 2 * Math.PI);
      ctx.fill();

      ctx.strokeStyle = 'rgba(212, 168, 85, 0.4)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(hx, 0);
      ctx.lineTo(hx, height);
      ctx.moveTo(0, hy);
      ctx.lineTo(width, hy);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }, [xMin, xMax, yMin, yMax, paramA, paramB, paramC, evalFunc, hoverCoord]);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.clientX - rect.left;
    const normX = Math.max(0, Math.min(1, clientX / rect.width));
    const mathX = xMin + normX * (xMax - xMin);
    const mathY = evalFunc(mathX, paramA, paramB, paramC);
    if (!isNaN(mathY) && isFinite(mathY)) {
      setHoverCoord({ x: mathX, y: mathY });
    } else {
      setHoverCoord(null);
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || e.touches.length === 0) return;
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches[0];
    const clientX = touch.clientX - rect.left;
    const normX = Math.max(0, Math.min(1, clientX / rect.width));
    const mathX = xMin + normX * (xMax - xMin);
    const mathY = evalFunc(mathX, paramA, paramB, paramC);
    if (!isNaN(mathY) && isFinite(mathY)) {
      setHoverCoord({ x: mathX, y: mathY });
    } else {
      setHoverCoord(null);
    }
  };

  const handleMouseLeave = () => {
    setHoverCoord(null);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Page hero */}
      <div className="page-hero">
        <div className="flex items-center gap-3">
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: 'linear-gradient(135deg, rgba(125,186,132,0.2), rgba(125,186,132,0.08))',
            border: '1px solid rgba(125,186,132,0.25)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 16px rgba(125,186,132,0.15)',
          }}>
            <LineChart size={22} color="#7dba84" />
          </div>
          <div>
            <div className="page-hero-title">Graphing Studio</div>
            <div className="page-hero-subtitle">Interactive 2D function plotting with real-time parameter sliders</div>
          </div>
        </div>
      </div>

      {/* Top Presets bar */}
      <div className="card">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="card-icon" style={{ background: 'var(--clr-accent-subtle)', color: 'var(--clr-accent)' }}>
              <LineChart size={20} />
            </div>
            <div>
              <div className="card-title">Interactive Function Studio</div>
              <div className="card-description">{selectedPreset.desc}</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {PRESETS.map(p => (
              <button
                key={p.name}
                className={`btn btn-sm ${selectedPreset.name === p.name ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => handleSelectPreset(p)}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid-3 items-start">
        {/* Sliders & Parameters Sidebar */}
        <div className="card">
          <div className="card-header">
            <div className="card-icon" style={{ background: 'var(--clr-warning-subtle)', color: 'var(--clr-warning)' }}>
              <Sliders size={20} />
            </div>
            <div>
              <div className="card-title text-base">Dynamic Parameters</div>
              <div className="card-description">Real-time slider manipulation</div>
            </div>
          </div>

          <div className="flex flex-col gap-4 mt-2">
            {/* Slider A */}
            <div className="form-group">
              <div className="flex justify-between">
                <label className="form-label">Amplitude / Scale (a)</label>
                <span className="font-mono text-xs text-accent">{paramA.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="-10"
                max="10"
                step="0.1"
                className="form-input"
                value={paramA}
                onChange={e => setParamA(parseFloat(e.target.value))}
              />
            </div>

            {/* Slider B */}
            <div className="form-group">
              <div className="flex justify-between">
                <label className="form-label">Frequency / Factor (b)</label>
                <span className="font-mono text-xs text-accent">{paramB.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="-5"
                max="5"
                step="0.1"
                className="form-input"
                value={paramB}
                onChange={e => setParamB(parseFloat(e.target.value))}
              />
            </div>

            {/* Slider C */}
            <div className="form-group">
              <div className="flex justify-between">
                <label className="form-label">Phase / Shift (c)</label>
                <span className="font-mono text-xs text-accent">{paramC.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="-5"
                max="5"
                step="0.1"
                className="form-input"
                value={paramC}
                onChange={e => setParamC(parseFloat(e.target.value))}
              />
            </div>

            {/* Viewport Bounds */}
            <div className="pt-3 border-t" style={{ borderColor: 'var(--clr-border)' }}>
              <div className="card-title text-sm mb-3">Viewport Range</div>
              <div className="grid-2 gap-2">
                <div className="form-group">
                  <label className="form-label">X Min</label>
                  <input
                    type="number"
                    className="form-input"
                    value={xMin}
                    onChange={e => setXMin(parseFloat(e.target.value) || -10)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">X Max</label>
                  <input
                    type="number"
                    className="form-input"
                    value={xMax}
                    onChange={e => setXMax(parseFloat(e.target.value) || 10)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Y Min</label>
                  <input
                    type="number"
                    className="form-input"
                    value={yMin}
                    onChange={e => setYMin(parseFloat(e.target.value) || -5)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Y Max</label>
                  <input
                    type="number"
                    className="form-input"
                    value={yMax}
                    onChange={e => setYMax(parseFloat(e.target.value) || 5)}
                  />
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setXMin(-10); setXMax(10);
                    setYMin(-5); setYMax(5);
                    setParamA(selectedPreset.defaultA);
                    setParamB(selectedPreset.defaultB);
                    setParamC(selectedPreset.defaultC);
                  }}
                >
                  <RefreshCw size={13} /> Reset View
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Canvas Display */}
        <div className="card graph-canvas-card">
          <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="badge" style={{ background: 'var(--clr-accent-muted)', color: 'var(--clr-accent)' }}>
                {selectedPreset.name}
              </span>
              <span className="font-mono text-xs text-secondary">{selectedPreset.desc}</span>
            </div>

            {hoverCoord && (
              <div className="badge font-mono text-xs" style={{ background: 'var(--clr-surface-raised)', color: 'var(--clr-warning)' }}>
                x: {hoverCoord.x.toFixed(3)}, y: {hoverCoord.y.toFixed(3)}
              </div>
            )}
          </div>

          <div
            style={{
              position: 'relative',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              border: '1px solid var(--clr-border)',
              touchAction: 'none',
            }}
          >
            <canvas
              ref={canvasRef}
              width={750}
              height={440}
              style={{ width: '100%', height: 'auto', display: 'block', cursor: 'crosshair' }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onTouchStart={handleTouchMove}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleMouseLeave}
            />
          </div>

          <div className="flex justify-between items-center text-xs text-muted mt-3 flex-wrap gap-2">
            <span className="flex items-center gap-1">
              <Eye size={14} /> Touch or hover on curve to inspect coordinates.
            </span>
            <span>Range: X[{xMin}, {xMax}], Y[{yMin}, {yMax}]</span>
          </div>
        </div>
      </div>
    </div>
  );
}
