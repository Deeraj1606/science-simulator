import { Link } from 'react-router-dom';
import {
  Calculator, FunctionSquare, LineChart, Atom, FlaskConical,
  ArrowRightLeft, ArrowRight, Sparkles, BookOpen, Layers,
  Compass, Zap
} from 'lucide-react';
import SciLogo from '../components/SciLogo';

const TOOLS = [
  {
    path: '/calculator',
    icon: Calculator,
    title: 'Scientific Calculator',
    desc: 'High-precision trigonometry, logarithms, powers, and angle-mode calculations.',
    color: '#c97b8b',
    bgColor: 'rgba(201, 123, 139, 0.15)',
    tag: 'Core Engine',
  },
  {
    path: '/mathematics',
    icon: FunctionSquare,
    title: 'Mathematics Engine',
    desc: 'Algebraic equation solvers, matrix inversions & determinants, and descriptive statistics.',
    color: '#7b9ec9',
    bgColor: 'rgba(123, 158, 201, 0.15)',
    tag: 'Algebra & Stats',
  },
  {
    path: '/graphing',
    icon: LineChart,
    title: 'Graphing Studio',
    desc: 'Interactive 2D Cartesian function plotting with real-time parameter sliders (a, b, c).',
    color: '#7dba84',
    bgColor: 'rgba(125, 186, 132, 0.15)',
    tag: 'Visualization',
  },
  {
    path: '/physics',
    icon: Atom,
    title: 'Physics Laboratory',
    desc: 'Real-time 1D kinematics animations, projectile flight simulator, and interactive FBD vector diagrams.',
    color: '#d4a855',
    bgColor: 'rgba(212, 168, 85, 0.15)',
    tag: 'Simulation',
  },
  {
    path: '/chemistry',
    icon: FlaskConical,
    title: 'Chemistry Laboratory',
    desc: 'Interactive 118-element periodic table, molar mass formula breakdown, and reaction equation balancer.',
    color: '#b589d6',
    bgColor: 'rgba(181, 137, 214, 0.15)',
    tag: 'Stoichiometry',
  },
  {
    path: '/units',
    icon: ArrowRightLeft,
    title: 'Unit Converter',
    desc: 'Precision conversion across 10 physical dimensions including thermal scaling and factor reference.',
    color: '#5bc9c0',
    bgColor: 'rgba(91, 201, 192, 0.15)',
    tag: 'Conversion',
  },
  {
    path: '/constants',
    icon: BookOpen,
    title: 'Physical Constants',
    desc: 'Universal CODATA reference table with one-click clipboard copying for calculations.',
    color: '#e09f67',
    bgColor: 'rgba(224, 159, 103, 0.15)',
    tag: 'CODATA',
  },
];

const QUICK_CONSTANTS = [
  { name: 'Speed of light', symbol: 'c', value: '2.998 × 10⁸ m/s' },
  { name: 'Planck constant', symbol: 'h', value: '6.626 × 10⁻³⁴ J·s' },
  { name: 'Avogadro number', symbol: 'Nₐ', value: '6.022 × 10²³ mol⁻¹' },
  { name: 'Boltzmann', symbol: 'kB', value: '1.381 × 10⁻²³ J/K' },
  { name: 'Gas constant', symbol: 'R', value: '8.314 J/(mol·K)' },
  { name: 'Standard gravity', symbol: 'g₀', value: '9.80665 m/s²' },
];

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-6 fade-in">
      {/* Hero Welcome Banner */}
      <div className="hero-banner">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={14} className="hero-badge-icon" />
            <span>Advanced Scientific Workspace</span>
          </div>

          <h2 className="hero-title">
            Calculate. Simulate. Understand.
          </h2>

          <p className="hero-description">
            SCI-LAB integrates rigorous numerical computing, interactive mechanics simulations, chemical stoichiometry, and function plotting into a cohesive, high-performance workstation.
          </p>

          <div className="hero-stats">
            <div className="hero-stat-pill">
              <Layers size={13} />
              <span>118 Periodic Elements</span>
            </div>
            <div className="hero-stat-pill">
              <Compass size={13} />
              <span>40+ Unit Conversions</span>
            </div>
            <div className="hero-stat-pill">
              <Zap size={13} />
              <span>Live 2D Physics Engine</span>
            </div>
          </div>
        </div>

        <div className="hero-logo-container">
          <SciLogo size={120} withGlow={true} />
        </div>
      </div>

      {/* Tools Section Header */}
      <div className="section-header">
        <div>
          <h3 className="section-title">Scientific Modules</h3>
          <p className="section-subtitle">Select a tool to begin calculations, simulations, or analysis</p>
        </div>
      </div>

      {/* Tool cards grid */}
      <div className="grid-3" style={{ gap: 'var(--sp-4)' }}>
        {TOOLS.map((tool) => {
          const Icon = tool.icon;
          return (
            <Link
              to={tool.path}
              key={tool.path}
              className="dash-card dash-card-elevated"
              style={{ '--tool-accent': tool.color } as React.CSSProperties}
            >
              <div className="flex items-center justify-between">
                <div
                  className="dash-card-icon"
                  style={{
                    background: tool.bgColor,
                    color: tool.color,
                    boxShadow: `0 0 16px ${tool.color}33`,
                  }}
                >
                  <Icon size={22} />
                </div>
                <span className="dash-card-tag">{tool.tag}</span>
              </div>

              <div className="dash-card-title">{tool.title}</div>
              <div className="dash-card-desc">{tool.desc}</div>

              <div className="dash-card-footer">
                <span>Launch workspace</span>
                <ArrowRight size={14} className="dash-card-arrow" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Quick reference tables */}
      <div className="grid-2 mt-2">
        {/* Constants Card */}
        <div className="card">
          <div className="card-header">
            <div className="card-icon" style={{ background: 'var(--clr-accent-subtle)', color: 'var(--clr-accent)' }}>
              <BookOpen size={18} />
            </div>
            <div>
              <div className="card-title text-base">Key Physical Constants</div>
              <div className="card-description">CODATA recommended values</div>
            </div>
          </div>

          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Constant</th>
                  <th>Symbol</th>
                  <th style={{ textAlign: 'right' }}>Value</th>
                </tr>
              </thead>
              <tbody>
                {QUICK_CONSTANTS.map((c) => (
                  <tr key={c.symbol}>
                    <td><strong>{c.name}</strong></td>
                    <td><code className="text-accent">{c.symbol}</code></td>
                    <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)' }}>
                      {c.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* SI Prefixes Card */}
        <div className="card">
          <div className="card-header">
            <div className="card-icon" style={{ background: 'var(--clr-info-subtle)', color: 'var(--clr-info)' }}>
              <Compass size={18} />
            </div>
            <div>
              <div className="card-title text-base">Standard SI Prefixes</div>
              <div className="card-description">Metric magnitude scaling</div>
            </div>
          </div>

          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Prefix</th>
                  <th>Symbol</th>
                  <th style={{ textAlign: 'right' }}>Multiplier</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { prefix: 'Giga', sym: 'G', factor: '10⁹ (1,000,000,000)' },
                  { prefix: 'Mega', sym: 'M', factor: '10⁶ (1,000,000)' },
                  { prefix: 'Kilo', sym: 'k', factor: '10³ (1,000)' },
                  { prefix: 'Centi', sym: 'c', factor: '10⁻² (0.01)' },
                  { prefix: 'Milli', sym: 'm', factor: '10⁻³ (0.001)' },
                  { prefix: 'Micro', sym: 'μ', factor: '10⁻⁶ (0.000001)' },
                  { prefix: 'Nano', sym: 'n', factor: '10⁻⁹ (10⁻⁹)' },
                ].map((p) => (
                  <tr key={p.sym}>
                    <td><strong>{p.prefix}</strong></td>
                    <td><code>{p.sym}</code></td>
                    <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)' }}>
                      {p.factor}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
