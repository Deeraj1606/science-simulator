import { useState, useMemo } from 'react';
import {
  solveLinear, solveQuadratic, solveSystem2x2,
  matrixAdd, matrixSubtract, matrixMultiply, matrixTranspose,
  matrixDeterminant, matrixInverse, matrixRank,
  computeStats, type MatrixData
} from '../engines/mathematics';

type MathTab = 'algebra' | 'matrices' | 'statistics';

export default function MathematicsPage() {
  const [activeTab, setActiveTab] = useState<MathTab>('algebra');

  // Algebra state
  const [solverType, setSolverType] = useState<'linear' | 'quadratic' | 'system'>('quadratic');
  // Linear ax + b = c
  const [linA, setLinA] = useState('2');
  const [linB, setLinB] = useState('5');
  const [linC, setLinC] = useState('15');

  // Quadratic ax^2 + bx + c = 0
  const [quadA, setQuadA] = useState('1');
  const [quadB, setQuadB] = useState('-5');
  const [quadC, setQuadC] = useState('6');

  // System 2x2
  const [sysA1, setSysA1] = useState('2');
  const [sysB1, setSysB1] = useState('3');
  const [sysC1, setSysC1] = useState('13');
  const [sysA2, setSysA2] = useState('1');
  const [sysB2, setSysB2] = useState('-1');
  const [sysC2, setSysC2] = useState('-1');

  // Matrix state
  const [matrixSize, setMatrixSize] = useState<2 | 3>(2);
  const [matA, setMatA] = useState<MatrixData>([[1, 2], [3, 4]]);
  const [matB, setMatB] = useState<MatrixData>([[5, 6], [7, 8]]);
  const [matrixOp, setMatrixOp] = useState<'add' | 'sub' | 'mul' | 'detA' | 'invA' | 'transA' | 'rankA'>('mul');

  // Statistics state
  const [statsInput, setStatsInput] = useState('12, 15, 18, 22, 22, 25, 29, 31, 35, 40');

  // Algebra calculations
  const linearResult = useMemo(() => {
    return solveLinear(parseFloat(linA) || 0, parseFloat(linB) || 0, parseFloat(linC) || 0);
  }, [linA, linB, linC]);

  const quadraticResult = useMemo(() => {
    return solveQuadratic(parseFloat(quadA) || 0, parseFloat(quadB) || 0, parseFloat(quadC) || 0);
  }, [quadA, quadB, quadC]);

  const systemResult = useMemo(() => {
    return solveSystem2x2(
      parseFloat(sysA1) || 0, parseFloat(sysB1) || 0, parseFloat(sysC1) || 0,
      parseFloat(sysA2) || 0, parseFloat(sysB2) || 0, parseFloat(sysC2) || 0
    );
  }, [sysA1, sysB1, sysC1, sysA2, sysB2, sysC2]);

  // Matrix calculations
  const matrixResult = useMemo(() => {
    switch (matrixOp) {
      case 'add': return matrixAdd(matA, matB);
      case 'sub': return matrixSubtract(matA, matB);
      case 'mul': return matrixMultiply(matA, matB);
      case 'detA': {
        const d = matrixDeterminant(matA);
        return { scalar: d.value, error: d.error };
      }
      case 'invA': return matrixInverse(matA);
      case 'transA': return { result: matrixTranspose(matA), error: null };
      case 'rankA': return { scalar: matrixRank(matA), error: null };
      default: return { result: null, error: 'Unknown operation' };
    }
  }, [matA, matB, matrixOp]);

  // Handle matrix resize
  const handleResize = (size: 2 | 3) => {
    setMatrixSize(size);
    if (size === 2) {
      setMatA([[1, 2], [3, 4]]);
      setMatB([[5, 6], [7, 8]]);
    } else {
      setMatA([[1, 2, 3], [0, 1, 4], [5, 6, 0]]);
      setMatB([[1, 0, 0], [0, 1, 0], [0, 0, 1]]);
    }
  };

  const updateMatrixCell = (matrix: 'A' | 'B', r: number, c: number, val: string) => {
    const num = parseFloat(val) || 0;
    if (matrix === 'A') {
      const copy = matA.map(row => [...row]);
      copy[r][c] = num;
      setMatA(copy);
    } else {
      const copy = matB.map(row => [...row]);
      copy[r][c] = num;
      setMatB(copy);
    }
  };

  // Statistics calculation
  const statsResult = useMemo(() => {
    const nums = statsInput
      .split(/[\s,]+/)
      .map(s => parseFloat(s.trim()))
      .filter(n => !isNaN(n));
    return computeStats(nums);
  }, [statsInput]);

  return (
    <div className="flex flex-col gap-6">
      {/* Page hero */}
      <div className="page-hero">
        <div className="flex items-center gap-3">
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: 'linear-gradient(135deg, rgba(123,158,201,0.2), rgba(123,158,201,0.08))',
            border: '1px solid rgba(123,158,201,0.25)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 16px rgba(123,158,201,0.15)',
          }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 20, fontWeight: 800, color: '#7b9ec9' }}>∑</span>
          </div>
          <div>
            <div className="page-hero-title">Mathematics Workspace</div>
            <div className="page-hero-subtitle">Algebra solver, matrix calculator &amp; statistical analysis</div>
          </div>
        </div>
      </div>

      {/* Subnav Tabs */}
      <div className="tabs">
        <button
          className={`tab ${activeTab === 'algebra' ? 'active' : ''}`}
          onClick={() => setActiveTab('algebra')}
        >
          Algebra & Equations
        </button>
        <button
          className={`tab ${activeTab === 'matrices' ? 'active' : ''}`}
          onClick={() => setActiveTab('matrices')}
        >
          Matrix Operations
        </button>
        <button
          className={`tab ${activeTab === 'statistics' ? 'active' : ''}`}
          onClick={() => setActiveTab('statistics')}
        >
          Statistical Analysis
        </button>
      </div>

      {/* TAB 1: ALGEBRA */}
      {activeTab === 'algebra' && (
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="toggle-group flex-wrap">
              <button
                className={`toggle-option ${solverType === 'quadratic' ? 'active' : ''}`}
                onClick={() => setSolverType('quadratic')}
              >
                Quadratic (ax² + bx + c = 0)
              </button>
              <button
                className={`toggle-option ${solverType === 'linear' ? 'active' : ''}`}
                onClick={() => setSolverType('linear')}
              >
                Linear (ax + b = c)
              </button>
              <button
                className={`toggle-option ${solverType === 'system' ? 'active' : ''}`}
                onClick={() => setSolverType('system')}
              >
                2×2 System of Equations
              </button>
            </div>
          </div>

          {solverType === 'quadratic' && (
            <div className="grid-2">
              <div className="card">
                <div className="card-header">
                  <h2 className="card-title">Coefficients</h2>
                </div>
                <div className="card-body flex flex-col gap-4">
                  <div className="form-group">
                    <label className="form-label">a (x² coefficient)</label>
                    <input
                      type="number"
                      className="form-input"
                      value={quadA}
                      onChange={e => setQuadA(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">b (x coefficient)</label>
                    <input
                      type="number"
                      className="form-input"
                      value={quadB}
                      onChange={e => setQuadB(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">c (constant)</label>
                    <input
                      type="number"
                      className="form-input"
                      value={quadC}
                      onChange={e => setQuadC(e.target.value)}
                    />
                  </div>

                  <div className="flex gap-2 mt-2">
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => { setQuadA('1'); setQuadB('-5'); setQuadC('6'); }}
                    >
                      Preset: 2 Real Roots
                    </button>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => { setQuadA('1'); setQuadB('2'); setQuadC('5'); }}
                    >
                      Preset: Complex Roots
                    </button>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => { setQuadA('1'); setQuadB('-6'); setQuadC('9'); }}
                    >
                      Preset: Repeated Root
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="result-panel">
                  <div className="result-label">Equation</div>
                  <div className="result-value result-value-sm mb-4">{quadraticResult.equation}</div>

                  {quadraticResult.error ? (
                    <div className="text-error">{quadraticResult.error}</div>
                  ) : (
                    <>
                      <div className="grid-2 mb-4">
                        <div>
                          <div className="result-label">Root x₁</div>
                          <div className="result-value result-value-sm text-accent">
                            {quadraticResult.roots?.x1 ?? '—'}
                          </div>
                        </div>
                        <div>
                          <div className="result-label">Root x₂</div>
                          <div className="result-value result-value-sm text-accent">
                            {quadraticResult.roots?.x2 ?? '—'}
                          </div>
                        </div>
                      </div>

                      <div className="grid-2 mb-4">
                        <div>
                          <div className="result-label">Discriminant (Δ = b² - 4ac)</div>
                          <div className="mono font-semibold">{quadraticResult.discriminant}</div>
                        </div>
                        <div>
                          <div className="result-label">Vertex (h, k)</div>
                          <div className="mono font-semibold">
                            ({quadraticResult.vertex.x.toFixed(3)}, {quadraticResult.vertex.y.toFixed(3)})
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {quadraticResult.steps.length > 0 && (
                  <div className="card">
                    <div className="card-header">
                      <h3 className="card-title text-sm">Step-by-Step Derivation</h3>
                    </div>
                    <div className="card-body">
                      <div className="flex flex-col gap-2 font-mono text-xs">
                        {quadraticResult.steps.map((step, idx) => (
                          <div key={idx} className="p-2 bg-secondary rounded flex items-center gap-2">
                            <span className="text-muted">{idx + 1}.</span>
                            <span>{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {solverType === 'linear' && (
            <div className="grid-2">
              <div className="card">
                <div className="card-header">
                  <h2 className="card-title">Equation Parameters: ax + b = c</h2>
                </div>
                <div className="card-body flex flex-col gap-4">
                  <div className="form-group">
                    <label className="form-label">a (multiplier)</label>
                    <input
                      type="number"
                      className="form-input"
                      value={linA}
                      onChange={e => setLinA(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">b (constant term)</label>
                    <input
                      type="number"
                      className="form-input"
                      value={linB}
                      onChange={e => setLinB(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">c (target value)</label>
                    <input
                      type="number"
                      className="form-input"
                      value={linC}
                      onChange={e => setLinC(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="result-panel">
                  <div className="result-label">Equation</div>
                  <div className="result-value result-value-sm mb-4">{linearResult.equation}</div>

                  {linearResult.error ? (
                    <div className="text-error">{linearResult.error}</div>
                  ) : (
                    <div>
                      <div className="result-label">Solution (x)</div>
                      <div className="result-value">{linearResult.solution}</div>
                    </div>
                  )}
                </div>

                <div className="card">
                  <div className="card-header">
                    <h3 className="card-title text-sm">Solution Steps</h3>
                  </div>
                  <div className="card-body">
                    <div className="flex flex-col gap-2 font-mono text-xs">
                      {linearResult.steps.map((st, i) => (
                        <div key={i} className="p-2 bg-secondary rounded">
                          {st}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {solverType === 'system' && (
            <div className="grid-2">
              <div className="card">
                <div className="card-header">
                  <h2 className="card-title">Linear System 2×2</h2>
                </div>
                <div className="card-body flex flex-col gap-4">
                  <div className="text-sm text-secondary mb-2">Equation 1: a₁x + b₁y = c₁</div>
                  <div className="grid-3">
                    <div className="form-group">
                      <label className="form-label">a₁</label>
                      <input type="number" className="form-input" value={sysA1} onChange={e => setSysA1(e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">b₁</label>
                      <input type="number" className="form-input" value={sysB1} onChange={e => setSysB1(e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">c₁</label>
                      <input type="number" className="form-input" value={sysC1} onChange={e => setSysC1(e.target.value)} />
                    </div>
                  </div>

                  <div className="text-sm text-secondary mt-2 mb-2">Equation 2: a₂x + b₂y = c₂</div>
                  <div className="grid-3">
                    <div className="form-group">
                      <label className="form-label">a₂</label>
                      <input type="number" className="form-input" value={sysA2} onChange={e => setSysA2(e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">b₂</label>
                      <input type="number" className="form-input" value={sysB2} onChange={e => setSysB2(e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">c₂</label>
                      <input type="number" className="form-input" value={sysC2} onChange={e => setSysC2(e.target.value)} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="result-panel">
                  <div className="result-label">System Solution</div>
                  {systemResult.error ? (
                    <div className="text-error">{systemResult.error}</div>
                  ) : (
                    <div className="grid-2">
                      <div>
                        <div className="result-label">x</div>
                        <div className="result-value">{systemResult.x}</div>
                      </div>
                      <div>
                        <div className="result-label">y</div>
                        <div className="result-value">{systemResult.y}</div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="card">
                  <div className="card-header">
                    <h3 className="card-title text-sm">Cramer's Rule Resolution</h3>
                  </div>
                  <div className="card-body">
                    <div className="flex flex-col gap-2 font-mono text-xs">
                      {systemResult.steps.map((st, i) => (
                        <div key={i} className="p-2 bg-secondary rounded">
                          {st}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: MATRICES */}
      {activeTab === 'matrices' && (
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <span className="text-sm text-secondary">Matrix Size:</span>
              <div className="toggle-group">
                <button
                  className={`toggle-option ${matrixSize === 2 ? 'active' : ''}`}
                  onClick={() => handleResize(2)}
                >
                  2 × 2
                </button>
                <button
                  className={`toggle-option ${matrixSize === 3 ? 'active' : ''}`}
                  onClick={() => handleResize(3)}
                >
                  3 × 3
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <select
                className="select"
                value={matrixOp}
                onChange={e => setMatrixOp(e.target.value as any)}
              >
                <option value="mul">A × B (Multiplication)</option>
                <option value="add">A + B (Addition)</option>
                <option value="sub">A − B (Subtraction)</option>
                <option value="detA">det(A) (Determinant of A)</option>
                <option value="invA">A⁻¹ (Inverse of A)</option>
                <option value="transA">Aᵀ (Transpose of A)</option>
                <option value="rankA">Rank(A)</option>
              </select>
            </div>
          </div>

          <div className="grid-2">
            {/* Matrix A */}
            <div className="card">
              <div className="card-header flex justify-between">
                <h3 className="card-title">Matrix A</h3>
                <span className="badge badge-accent">{matrixSize}×{matrixSize}</span>
              </div>
              <div className="card-body flex justify-center py-6">
                <div
                  className="matrix-grid"
                  style={{ gridTemplateColumns: `repeat(${matrixSize}, minmax(50px, 1fr))` }}
                >
                  {matA.map((row, r) =>
                    row.map((val, c) => (
                      <input
                        key={`a-${r}-${c}`}
                        type="number"
                        value={val}
                        onChange={e => updateMatrixCell('A', r, c, e.target.value)}
                      />
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Matrix B (only relevant for binary ops) */}
            {['add', 'sub', 'mul'].includes(matrixOp) && (
              <div className="card">
                <div className="card-header flex justify-between">
                  <h3 className="card-title">Matrix B</h3>
                  <span className="badge badge-accent">{matrixSize}×{matrixSize}</span>
                </div>
                <div className="card-body flex justify-center py-6">
                  <div
                    className="matrix-grid"
                    style={{ gridTemplateColumns: `repeat(${matrixSize}, minmax(50px, 1fr))` }}
                  >
                    {matB.map((row, r) =>
                      row.map((val, c) => (
                        <input
                          key={`b-${r}-${c}`}
                          type="number"
                          value={val}
                          onChange={e => updateMatrixCell('B', r, c, e.target.value)}
                        />
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Matrix Operation Output */}
          <div className="result-panel">
            <div className="result-label">Result of Operation</div>

            {matrixResult.error ? (
              <div className="text-error">{matrixResult.error}</div>
            ) : 'scalar' in matrixResult && matrixResult.scalar !== undefined ? (
              <div className="result-value">{matrixResult.scalar}</div>
            ) : 'result' in matrixResult && matrixResult.result ? (
              <div className="flex justify-center py-4">
                <div
                  className="matrix-grid"
                  style={{
                    gridTemplateColumns: `repeat(${matrixResult.result[0].length}, minmax(60px, 1fr))`
                  }}
                >
                  {matrixResult.result.map((row, r) =>
                    row.map((val, c) => (
                      <div
                        key={`res-${r}-${c}`}
                        className="p-2 text-center font-mono font-bold text-accent"
                      >
                        {typeof val === 'number' ? (Number.isInteger(val) ? val : val.toFixed(3)) : val}
                      </div>
                    ))
                  )}
                </div>
              </div>
            ) : (
              <div className="text-secondary">No output</div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: STATISTICS */}
      {activeTab === 'statistics' && (
        <div className="flex flex-col gap-6">
          <div className="card">
            <div className="card-header flex justify-between">
              <h2 className="card-title">Dataset Input</h2>
              <div className="flex gap-2">
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => setStatsInput('4, 8, 6, 5, 3, 8, 9, 7, 6, 12, 10, 8')}
                >
                  Load Sample Data
                </button>
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => setStatsInput('')}
                >
                  Clear
                </button>
              </div>
            </div>
            <div className="card-body">
              <textarea
                className="w-full form-input font-mono text-sm"
                rows={3}
                value={statsInput}
                onChange={e => setStatsInput(e.target.value)}
                placeholder="Enter numbers separated by spaces or commas..."
              />
              <div className="form-hint mt-2">
                Supports integers and decimal floats. Delimited by commas or whitespace.
              </div>
            </div>
          </div>

          {statsResult.error ? (
            <div className="result-panel text-error">{statsResult.error}</div>
          ) : (
            <div className="grid-3">
              <div className="result-panel">
                <div className="result-label">Sample Size (n)</div>
                <div className="result-value">{statsResult.count}</div>
              </div>
              <div className="result-panel">
                <div className="result-label">Mean (μ)</div>
                <div className="result-value">{statsResult.mean.toFixed(4)}</div>
              </div>
              <div className="result-panel">
                <div className="result-label">Median</div>
                <div className="result-value">{statsResult.median}</div>
              </div>

              <div className="result-panel">
                <div className="result-label">Standard Deviation (σ)</div>
                <div className="result-value">{statsResult.stdDev.toFixed(4)}</div>
              </div>
              <div className="result-panel">
                <div className="result-label">Variance (σ²)</div>
                <div className="result-value">{statsResult.variance.toFixed(4)}</div>
              </div>
              <div className="result-panel">
                <div className="result-label">Sum (Σx)</div>
                <div className="result-value">{statsResult.sum.toFixed(4)}</div>
              </div>

              <div className="result-panel">
                <div className="result-label">Minimum</div>
                <div className="result-value text-secondary">{statsResult.min}</div>
              </div>
              <div className="result-panel">
                <div className="result-label">Maximum</div>
                <div className="result-value text-secondary">{statsResult.max}</div>
              </div>
              <div className="result-panel">
                <div className="result-label">Range (Max - Min)</div>
                <div className="result-value text-secondary">{statsResult.range}</div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
