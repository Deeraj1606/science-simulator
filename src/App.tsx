import { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { Routes, Route, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Home, Calculator, FunctionSquare, LineChart, Atom, FlaskConical,
  ArrowRightLeft, Menu, X, ChevronLeft, Search,
  BookOpen
} from 'lucide-react';
import SciLogo from './components/SciLogo';

// Pages
import Dashboard from './pages/Dashboard';
import CalculatorPage from './pages/CalculatorPage';
import MathematicsPage from './pages/MathematicsPage';
import GraphingPage from './pages/GraphingPage';
import PhysicsPage from './pages/PhysicsPage';
import ChemistryPage from './pages/ChemistryPage';
import UnitsPage from './pages/UnitsPage';
import ConstantsPage from './pages/ConstantsPage';

const NAV_ITEMS = [
  { section: 'Main' },
  { path: '/', icon: Home, label: 'Dashboard' },
  { path: '/calculator', icon: Calculator, label: 'Calculator' },
  { section: 'Science' },
  { path: '/mathematics', icon: FunctionSquare, label: 'Mathematics' },
  { path: '/graphing', icon: LineChart, label: 'Graphing Studio' },
  { path: '/physics', icon: Atom, label: 'Physics Lab' },
  { path: '/chemistry', icon: FlaskConical, label: 'Chemistry Lab' },
  { section: 'Reference' },
  { path: '/units', icon: ArrowRightLeft, label: 'Unit Converter' },
  { path: '/constants', icon: BookOpen, label: 'Constants' },
];

const SEARCHABLE_ITEMS = [
  { path: '/', label: 'Dashboard', desc: 'Overview, quick constants & SI prefixes', category: 'Main' },
  { path: '/calculator', label: 'Scientific Calculator', desc: 'Trig, powers, roots, log & angle modes', category: 'Calculators' },
  { path: '/mathematics', label: 'Algebra Solver', desc: 'Linear, quadratic & 2x2 systems', category: 'Mathematics' },
  { path: '/mathematics', label: 'Matrix Calculator', desc: 'Inverse, determinant, rank & transpose', category: 'Mathematics' },
  { path: '/mathematics', label: 'Statistics Calculator', desc: 'Mean, median, mode, stdev & variance', category: 'Mathematics' },
  { path: '/graphing', label: 'Graphing Studio', desc: 'Interactive functions with parameter sliders a, b, c', category: 'Visualization' },
  { path: '/physics', label: '1D Kinematics', desc: 'Real-time animated track motion simulation', category: 'Physics' },
  { path: '/physics', label: 'Projectile Motion', desc: 'Ballistic trajectory with launch parameters', category: 'Physics' },
  { path: '/physics', label: 'Newton\'s Laws & FBD', desc: 'Free-body diagram vector visualization', category: 'Physics' },
  { path: '/physics', label: 'Work, Energy & Power', desc: 'Kinetic and potential energy breakdown', category: 'Physics' },
  { path: '/chemistry', label: 'Periodic Table Explorer', desc: '118 elements with electron configuration', category: 'Chemistry' },
  { path: '/chemistry', label: 'Molar Mass & Stoichiometry', desc: 'Formula parser with elemental % breakdown', category: 'Chemistry' },
  { path: '/chemistry', label: 'Reaction Balancer', desc: 'Stoichiometric balancing with presets', category: 'Chemistry' },
  { path: '/units', label: 'Unit Converter', desc: '10 dimensions including temperature & energy', category: 'Tools' },
  { path: '/constants', label: 'Scientific Constants', desc: 'CODATA recommended physical constants', category: 'Reference' },
];

const PAGE_TITLES: Record<string, string> = {
  '/': 'Dashboard',
  '/calculator': 'Scientific Calculator',
  '/mathematics': 'Mathematics Workspace',
  '/graphing': 'Graphing Studio',
  '/physics': 'Physics Laboratory',
  '/chemistry': 'Chemistry Laboratory',
  '/units': 'Unit Converter',
  '/constants': 'Scientific Constants',
};

export default function App() {
  // Default to collapsed on tablet screens for maximum workspace
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth > 768 && window.innerWidth <= 1024;
    }
    return false;
  });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const searchRef = useRef<HTMLDivElement | null>(null);

  const currentTitle = PAGE_TITLES[location.pathname] || 'SCI-LAB';

  const toggleSidebar = useCallback(() => setSidebarCollapsed(p => !p), []);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  // Listen to window resize to adapt sidebar for tablets
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        // on phone, let drawer handle state
        setSidebarCollapsed(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Filter searchable items
  const searchResults = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return [];
    return SEARCHABLE_ITEMS.filter(
      item => item.label.toLowerCase().includes(q) ||
              item.desc.toLowerCase().includes(q) ||
              item.category.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchQuery]);

  // Handle outside click for search palette
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectSearchResult = (path: string) => {
    navigate(path);
    setSearchQuery('');
    setSearchOpen(false);
    closeMobile();
  };

  return (
    <div className="app-layout">
      {/* Mobile overlay */}
      <div
        className={`sidebar-overlay ${mobileOpen ? 'visible' : ''}`}
        onClick={closeMobile}
        aria-hidden="true"
      />

      {/* Sidebar */}
      <nav
        className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}
        aria-label="Main navigation"
      >
        <div className="sidebar-brand">
          <SciLogo size={36} />
          <div className="sidebar-brand-text">
            <div className="sidebar-brand-name">SCI-LAB</div>
            <div className="sidebar-brand-tagline">Calculate. Simulate. Understand.</div>
          </div>
          {/* Close button inside mobile drawer */}
          <button
            className="mobile-drawer-close"
            onClick={closeMobile}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-scrollable">
          {NAV_ITEMS.map((item, idx) => {
            if ('section' in item && item.section) {
              return (
                <div key={`section-${idx}`} className="sidebar-section">
                  <div className="sidebar-section-title">{item.section}</div>
                </div>
              );
            }
            if ('path' in item) {
              const Icon = item.icon!;
              return (
                <div key={item.path} style={{ padding: '0 8px' }}>
                  <NavLink
                    to={item.path!}
                    className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                    onClick={closeMobile}
                    end={item.path === '/'}
                  >
                    <Icon />
                    <span>{item.label}</span>
                  </NavLink>
                </div>
              );
            }
            return null;
          })}
        </div>
      </nav>

      {/* Main content */}
      <div className={`main-area ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        {/* Top bar */}
        <header className="topbar">
          <button
            className="btn btn-ghost btn-icon btn-sm menu-toggle-btn"
            onClick={() => {
              if (window.innerWidth <= 768) {
                setMobileOpen(p => !p);
              } else {
                toggleSidebar();
              }
            }}
            aria-label="Toggle navigation"
            id="toggle-sidebar"
          >
            {mobileOpen ? <X size={18} /> : sidebarCollapsed ? <Menu size={18} /> : <ChevronLeft size={18} />}
          </button>

          <div className="flex items-center gap-2 topbar-brand-group">
            <div className="topbar-logo-mobile">
              <SciLogo size={26} />
            </div>
            <h1 className="topbar-title">{currentTitle}</h1>
          </div>

          <div className="topbar-spacer" />

          {/* Search Palette */}
          <div className="search-input-wrapper" ref={searchRef}>
            <Search size={16} />
            <input
              type="text"
              placeholder="Search..."
              id="global-search"
              aria-label="Search tools"
              value={searchQuery}
              onChange={e => {
                setSearchQuery(e.target.value);
                setSearchOpen(true);
              }}
              onFocus={() => setSearchOpen(true)}
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => {
                  setSearchQuery('');
                  setSearchOpen(false);
                }}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}

            {/* Live Search Dropdown */}
            {searchOpen && searchResults.length > 0 && (
              <div className="search-dropdown-menu">
                <div className="search-dropdown-header">Tools & Modules</div>
                {searchResults.map((res, i) => (
                  <button
                    key={i}
                    className="search-dropdown-item"
                    onClick={() => handleSelectSearchResult(res.path)}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="search-item-label">{res.label}</span>
                      <span className="search-item-badge">{res.category}</span>
                    </div>
                    <span className="search-item-desc">{res.desc}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </header>

        {/* Page content */}
        <main className="content-area fade-in" key={location.pathname}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/calculator" element={<CalculatorPage />} />
            <Route path="/mathematics" element={<MathematicsPage />} />
            <Route path="/graphing" element={<GraphingPage />} />
            <Route path="/physics" element={<PhysicsPage />} />
            <Route path="/chemistry" element={<ChemistryPage />} />
            <Route path="/units" element={<UnitsPage />} />
            <Route path="/constants" element={<ConstantsPage />} />
          </Routes>
        </main>

        {/* Mobile Phone Bottom Quick Navigation Bar (shown only on mobile <= 768px) */}
        <nav className="mobile-bottom-nav" aria-label="Mobile quick navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `mobile-nav-item ${isActive ? 'active' : ''}`}
            onClick={closeMobile}
          >
            <Home size={20} />
            <span>Home</span>
          </NavLink>

          <NavLink
            to="/physics"
            className={({ isActive }) => `mobile-nav-item ${isActive ? 'active' : ''}`}
            onClick={closeMobile}
          >
            <Atom size={20} />
            <span>Physics</span>
          </NavLink>

          <NavLink
            to="/chemistry"
            className={({ isActive }) => `mobile-nav-item ${isActive ? 'active' : ''}`}
            onClick={closeMobile}
          >
            <FlaskConical size={20} />
            <span>Chemistry</span>
          </NavLink>

          <NavLink
            to="/mathematics"
            className={({ isActive }) => `mobile-nav-item ${isActive ? 'active' : ''}`}
            onClick={closeMobile}
          >
            <FunctionSquare size={20} />
            <span>Math</span>
          </NavLink>

          <NavLink
            to="/calculator"
            className={({ isActive }) => `mobile-nav-item ${isActive ? 'active' : ''}`}
            onClick={closeMobile}
          >
            <Calculator size={20} />
            <span>Calc</span>
          </NavLink>

          <button
            type="button"
            className={`mobile-nav-item ${mobileOpen ? 'active' : ''}`}
            onClick={() => setMobileOpen(p => !p)}
            aria-label="More navigation tools"
          >
            <Menu size={20} />
            <span>More</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
