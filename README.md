# ⚛️ SCI-LAB — Interactive Scientific Workstation & Simulation Engine

> **"Calculate. Simulate. Understand."**  
> An advanced, browser-native scientific computing and interactive simulation laboratory designed for physics, chemistry, mathematics, and engineering education.

[![React](https://img.shields.io/badge/React-19.2-blue?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646cff?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Math.js](https://img.shields.io/badge/Math.js-15.2-brightgreen)](https://mathjs.org/)
[![Status](https://img.shields.io/badge/Status-Production%20Ready-success)]()
[![License](https://img.shields.io/badge/License-MIT-purple.svg)]()

---

## 📌 Executive Summary

**SCI-LAB** is an all-in-one, high-performance web workstation that bridges theoretical science and dynamic visual experimentation. Built with modern web standards (**React 19, TypeScript, and Vite**), it eliminates the friction of complex external desktop software by delivering client-side, zero-latency computational modules directly in the browser:

- 🏎️ **Live Physics Simulation**: Real-time 1D kinematics animator, 2D ballistic projectile trajectory tracker, Newton's 2nd Law with Free-Body Diagrams (FBD), and mechanical work/energy breakdown.
- 🧪 **Interactive Chemistry Laboratory**: Complete IUPAC 18-column Periodic Table (118 elements), dynamic Bohr atomic orbital model, chemical formula parser with stoichiometric molar mass breakdown, and an automated chemical equation balancer.
- 📐 **Mathematics & Linear Algebra Workspace**: Step-by-step linear & quadratic solvers (with complex roots), $2 \times 2$ and $3 \times 3$ matrix operations (multiplication, inverse, determinant, rank, transpose), and comprehensive descriptive statistics.
- 📈 **Parametric Graphing Studio**: Real-time 2D Cartesian graphing engine on HTML5 Canvas featuring dynamic parameter manipulation sliders ($a, b, c$), coordinate tracking, and mathematical presets.
- 🧮 **Scientific Calculator & Unit Converter**: 14-digit precision expression evaluator with degree/radian modes, 10 physical dimensions (40+ units), and an indexed CODATA fundamental physical constants registry.

---

## 🎯 Target Audience & Educational Value

| User Group | Practical Use Case |
| :--- | :--- |
| **High School & College Students** | Visualize abstract physics concepts (e.g. projectile motion, net force vectors) and verify homework calculations step-by-step. |
| **STEM Educators & Professors** | Use as an interactive blackboard demonstrator for physics kinetics, chemical stoichiometry, and algebraic matrix operations. |
| **Engineering Undergraduates** | Perform rapid unit conversions, compute matrix determinants/inverses, and verify numerical solutions on the fly. |
| **Self-Learners & Science Enthusiasts** | Explore atomic structures (Bohr orbitals), test chemical reaction balancing, and manipulate wave equations in real time. |

---

## 🏛️ System Architecture

SCI-LAB follows a modular, decoupled architecture where independent numerical engines compute mathematical models, while reactive UI components handle rendering and interactive visualization.

```mermaid
graph TD
    subgraph UI_Layer [User Interface & Presentation Layer]
        App[App Shell & Routing - React Router v7]
        Nav[Sidebar Navigation & Breadcrumbs]
        Search[Global Search & Command Palette]
        Theme[Dark Plum Glassmorphic Theme - Vanilla CSS]
    end

    subgraph Pages [Modular Laboratories & Workspaces]
        P1[Dashboard & Quick Reference]
        P2[Physics Lab: Kinematics, Trajectory, FBD, Energy]
        P3[Chemistry Lab: Periodic Table, Bohr Atom, Balancer]
        P4[Math Workspace: Algebra, Matrices, Statistics]
        P5[Graphing Studio: 2D Canvas Parametric Plotter]
        P6[Scientific Calculator: Trig, Log, History]
        P7[Unit Converter & CODATA Physical Constants]
    end

    subgraph Engines [Core Computational & Analytical Engines]
        E_Phys[physics.ts: Kinematic equations, ballistic vectors, FBD]
        E_Chem[chemistry.ts: 118 Elements, Formula parser, Nullspace balancer]
        E_Math[mathematics.ts: Linear/Quad solvers, Matrix math, Stats]
        E_Calc[calculator.ts: Math.js parser, Angle mode scope]
        E_Units[units.ts: 10 Dimensions, Thermal transforms, CODATA constants]
    end

    subgraph Graphics [Rendering & Animation Engines]
        Canvas[HTML5 2D Canvas API - 60 FPS plotting]
        SVG[SVG Dynamic Vector Engine - Bohr Orbitals & Trajectories]
        RAF[requestAnimationFrame - Physics Motion Loops]
    end

    App --> Nav & Search & Pages
    Pages --> E_Phys & E_Chem & E_Math & E_Calc & E_Units
    P2 & P5 --> Canvas & SVG & RAF
    P3 --> SVG
```

---

## 🔬 In-Depth Module Breakdown

### 1. ⚛️ Physics Laboratory (`PhysicsPage.tsx` & `physics.ts`)

The Physics Lab features 4 distinct interactive sub-laboratories powered by `requestAnimationFrame` for 60 FPS physical simulations:

#### A. 1D Kinematics with Real-Time Motion Track
- **Simulation**: Animates a physical cart along a scaled track with live position and velocity readouts.
- **Governing Equations**:
  $$\Delta s = v_0 t + \frac{1}{2} a t^2$$
  $$v = v_0 + a t$$
  $$v_{avg} = \frac{\Delta s}{t}$$
- **Features**: Play/pause/reset controls, animated vector indicators, and generated time-series data for position $x(t)$, velocity $v(t)$, and acceleration $a(t)$.

#### B. 2D Projectile Motion Simulator
- **Simulation**: Ballistic trajectory simulator with custom launch parameters: initial velocity $v_0$ (m/s), launch angle $\theta$ (degrees), launch height $h_0$ (m), and local gravity $g$ (e.g. Earth $9.81\text{ m/s}^2$, Moon $1.62\text{ m/s}^2$, Mars $3.71\text{ m/s}^2$).
- **Calculations**:
  - Horizontal velocity: $v_{0x} = v_0 \cos(\theta)$
  - Vertical velocity: $v_{0y} = v_0 \sin(\theta)$
  - Total flight time: $T = \frac{v_{0y} + \sqrt{v_{0y}^2 + 2 g h_0}}{g}$
  - Maximum height: $H = h_0 + \frac{v_{0y}^2}{2g}$
  - Total horizontal range: $R = v_{0x} \times T$
- **Visuals**: Animated SVG flight path, trajectory arc, apex indicator, and instantaneous $(x, y, v_x, v_y)$ flight telemetry.

#### C. Dynamics & Free-Body Diagram (FBD)
- **Simulation**: Real-time vector visualization of forces acting on an object resting on a horizontal plane.
- **Vectors Rendered**:
  - Gravitational force (Weight): $W = m \cdot g$
  - Normal force: $N = W = m \cdot g$
  - Applied external force: $F_{applied}$
  - Friction force: $f_k = \mu_k \cdot N$
  - Net resultant force: $\Sigma F = F_{applied} - f_k$
  - Net acceleration: $a = \frac{\Sigma F}{m}$
- **Interactive Controls**: Sliders for mass $m$, applied force $F$, and friction coefficient $\mu$.

#### D. Work, Energy & Power Analyzer
- **Calculations**:
  - Kinetic Energy: $KE = \frac{1}{2} m v^2$
  - Gravitational Potential Energy: $PE = m \cdot g \cdot h$
  - Total Mechanical Energy: $E_{total} = KE + PE$
  - Mechanical Work: $W = F \cdot d$
  - Instantaneous/Average Power: $P = \frac{W}{t}$
- **Visuals**: Proportional energy distribution bar chart comparing Kinetic vs. Potential energy states.

---

### 2. 🧪 Chemistry Laboratory (`ChemistryPage.tsx` & `chemistry.ts`)

#### A. Interactive 18-Column IUPAC Periodic Table
- **118 Elements**: Full database of all known elements from Hydrogen ($Z=1$) to Oganesson ($Z=118$).
- **Classification**: Categorized and color-coded into 10 elemental families (Alkali Metals, Alkaline Earth, Transition Metals, Post-Transition, Metalloids, Nonmetals, Halogens, Noble Gases, Lanthanoids, Actinoids).
- **Inspector Panel**: Shows standard atomic weight, group, period, block ($s, p, d, f$), STP physical state (solid/liquid/gas), Pauling electronegativity, and full electron configuration.
- **Dynamic Bohr Atom (`BohrAtom.tsx`)**:
  - Parses spectroscopic electron configurations (including noble gas cores $[He], [Ne], [Ar], [Kr], [Xe], [Rn]$ and subshell superscripts $s, p, d, f$).
  - Maps electrons into principal energy levels ($K, L, M, N, O, P, Q$).
  - Renders an SVG Bohr model with animated electron orbits and a glowing nucleus.

#### B. Molar Mass & Stoichiometry Engine
- **Formula Parser**: Recursively parses complex chemical formulas, including parentheses, brackets, and multi-digit multipliers (e.g. `Ca(OH)2`, `(NH4)2SO4`, `Fe3(PO4)2`).
- **Calculations**:
  - Standard Molar Mass ($\text{g/mol}$) using high-precision atomic weights.
  - Elemental mass contribution breakdown.
  - Percentage mass composition with proportional visual breakdown bars.

#### C. Chemical Reaction Balancer
- **Balancing Algorithm**: Converts chemical equations into a system of linear conservation equations and solves for the smallest positive integer null space coefficients.
- **Presets Included**: Methane combustion, propane combustion, photosynthesis, rust formation, neutralization, water electrolysis, thermite reaction, and ammonia synthesis.
- **Output**: Fully balanced stoichiometric reaction equation with reactant/product coefficient breakdown and verification.

---

### 3. 📐 Mathematics Workspace (`MathematicsPage.tsx` & `mathematics.ts`)

#### A. Multi-Type Algebraic Equation Solvers
1. **Linear Equations ($ax + b = c$)**: Step-by-step isolation of $x$, with automatic detection of infinite solutions (identities) and no-solution contradictions.
2. **Quadratic Equations ($ax^2 + bx + c = 0$)**:
   - Computes Discriminant: $D = b^2 - 4ac$
   - Real distinct roots ($D > 0$), repeated roots ($D = 0$), and complex conjugate roots ($D < 0$, represented as $u \pm vi$)
   - Vertex coordinates: $(x_v, y_v) = \left(-\frac{b}{2a}, c - \frac{b^2}{4a}\right)$
3. **$2 \times 2$ Simultaneous Linear Systems**:
   $$\begin{cases} a_1 x + b_1 y = c_1 \\ a_2 x + b_2 y = c_2 \end{cases}$$
   Solved using Cramer's determinant method with complete step-by-step substitution steps.

#### B. Matrix Calculator ($2 \times 2$ and $3 \times 3$)
- **Supported Operations**:
  - Matrix Addition ($A + B$) and Subtraction ($A - B$)
  - Matrix Multiplication ($A \times B$)
  - Determinant ($\det(A)$) via cofactor expansion
  - Matrix Inversion ($A^{-1}$) with non-invertible singularity checks ($\det(A) = 0$)
  - Matrix Transpose ($A^T$)
  - Matrix Rank ($\text{rank}(A)$)

#### C. Descriptive Statistics Engine
- Accepts comma- or space-separated datasets of any size.
- Computes:
  - Sample Size ($N$) and Sum ($\Sigma x$)
  - Mean ($\mu$) and Median
  - Mode (supports unimodal and multimodal distributions)
  - Minimum, Maximum, and Range ($Max - Min$)
  - Population Variance ($\sigma^2$) and Sample Variance ($s^2$)
  - Population Standard Deviation ($\sigma$) and Sample Standard Deviation ($s$)

---

### 4. 📈 Parametric Graphing Studio (`GraphingPage.tsx`)

A standalone 2D Cartesian graphing studio rendered on HTML5 Canvas:
- **Interactive Parameter Sliders**: Real-time evaluation of $a, b, c$ parameters.
- **Preset Functions**:
  - Sine Wave: $y = a \sin(b x + c)$
  - Damped Harmonic Oscillation: $y = a e^{-0.2|x|} \cos(b x + c)$
  - Quadratic Parabola: $y = a x^2 + b x + c$
  - Cubic Polynomial: $y = a x^3 + b x + c$
  - Gaussian Distribution: $y = a \exp\left(-\left(\frac{x - c}{b}\right)^2\right)$
  - Sigmoid Logistic: $y = \frac{a}{1 + e^{-b(x - c)}}$
- **Canvas Features**: 
  - Dynamic coordinate grid with automated tick spacing.
  - Custom viewport bounds ($x_{min}, x_{max}, y_{min}, y_{max}$).
  - Mouse hover coordinate inspection showing exact $(x, y)$ values.
  - Zero-lag rendering pipeline.

---

### 5. 🧮 Scientific Calculator (`CalculatorPage.tsx` & `calculator.ts`)

- **Safe Parser**: Powered by `math.js` without unsafe JavaScript `eval()`.
- **Trigonometry**: Sine, Cosine, Tangent, and their inverse functions ($\arcsin, \arccos, \arctan$) with instant toggle between **Degree (`DEG`)** and **Radian (`RAD`)** modes.
- **Advanced Operations**: Exponents ($x^2, x^3, x^y$), Square Roots ($\sqrt{x}$), Natural Log ($\ln$), Base-10 Log ($\log_{10}$), Factorials ($n!$), Percentages ($\%$), and Constants ($\pi, e$).
- **History & Memory**: Keeps a persistent history of previous calculations with single-click answer recall (`Ans`).

---

### 6. 🔄 Unit Converter & CODATA Constants (`UnitsPage.tsx`, `ConstantsPage.tsx`, `units.ts`)

#### Unit Converter
Covers **10 fundamental physical dimensions** with exact dimensional transformation factors:
- **Length**: m, km, cm, mm, $\mu$m, nm, mi, yd, ft, in, ly, AU
- **Mass**: kg, g, mg, $\mu$g, t, lb, oz, st, u (atomic mass units)
- **Time**: s, ms, $\mu$s, min, h, d, wk, yr
- **Speed**: m/s, km/h, mph, kn, $c$ (speed of light), ft/s
- **Force**: N, kN, dyn, lbf, kgf
- **Energy**: J, kJ, cal, kcal, Wh, kWh, eV, BTU
- **Pressure**: Pa, kPa, atm, bar, mbar, psi, mmHg, Torr
- **Area**: $\text{m}^2$, $\text{km}^2$, $\text{cm}^2$, ha, ac, $\text{ft}^2$, $\text{in}^2$, $\text{mi}^2$
- **Volume**: $\text{m}^3$, L, mL, $\text{cm}^3$, gal (US), fl oz (US), $\text{ft}^3$, $\text{in}^3$
- **Temperature**: Accurate non-linear conversions between Celsius ($^\circ\text{C}$), Fahrenheit ($^\circ\text{F}$), Kelvin ($\text{K}$), and Rankine ($^\circ\text{R}$).

#### CODATA Physical Constants Reference
- Curated reference of internationally recommended physical constants (CODATA).
- Includes Speed of Light ($c$), Planck Constant ($h, \hbar$), Avogadro Number ($N_A$), Boltzmann Constant ($k_B$), Ideal Gas Constant ($R$), Elementary Charge ($e$), Gravitational Constant ($G$), Electron Mass ($m_e$), Proton Mass ($m_p$), Stefan-Boltzmann ($\sigma$), and Standard Gravity ($g_0$).
- Features one-click clipboard copying for quick calculation workflows.

---

## 🎨 UI & UX Design System

SCI-LAB features a custom-designed, dark-mode **glassmorphism aesthetic**:
- **Palette**: Deep plum obsidian background (`#100b10`), elevated translucent cards (`rgba(34, 25, 34, 0.7)`), and subtle border glow effects.
- **Typography**: `Inter` for clean, readable UI typography; `JetBrains Mono` for scientific equations, numbers, and tabular data.
- **Dedicated Phone & Tablet Architecture**:
  - 📱 **Mobile Phone (< 768px)**: Native app experience featuring a fixed glassmorphic **Bottom Quick Navigation Bar**, smooth off-canvas navigation drawer, 1-column vertically stacked layouts, horizontal swipe indicator for the 118-element periodic table, touch scrubbing on canvas graphs, and minimum 44px touch targets with iOS zoom prevention.
  - 💻 **Tablet (769px to 1024px / 1180px)**: Intelligent 2-column balanced layouts, auto-collapsing icon rail navigation for maximum workspace, 2-column element specimen dossier cards, and expansive simulation canvases.
- **Visual Feedback**: Real-time search palette (`Ctrl+K` ready), animated hover micro-interactions, mobile drawer navigation, and accessible semantic markup.

---

## 📂 Project Directory Structure

```text
d:/SCI sim/
├── index.html                 # HTML5 entry point & Google Fonts loader
├── package.json               # Dependencies & project scripts
├── tsconfig.json              # TypeScript compilation configuration
├── vite.config.ts             # Vite configuration with React plugin
├── public/                    # Static public assets (favicon.svg)
└── src/
    ├── main.tsx               # React root initialization
    ├── App.tsx                # Master layout, navigation & global search palette
    ├── index.css              # Full design system tokens & glassmorphic styles
    ├── components/
    │   ├── SciLogo.tsx        # High-resolution vector brand mark with atom motif
    │   └── BohrAtom.tsx       # Dynamic SVG Bohr orbital electron model
    ├── engines/
    │   ├── calculator.ts      # Math.js wrapper, deg/rad scope & expression handler
    │   ├── chemistry.ts       # 118 elements data, formula parser & equation balancer
    │   ├── mathematics.ts     # Linear/quadratic/system solvers, matrices & stats
    │   ├── physics.ts         # Kinematics, ballistic trajectories, forces & energy
    │   └── units.ts           # 10 dimensional conversion factors & CODATA constants
    └── pages/
        ├── Dashboard.tsx      # Welcome hero, module cards & quick constant pills
        ├── CalculatorPage.tsx # Scientific calculator with keypad & history
        ├── PhysicsPage.tsx    # Kinematics track, projectile arc, FBD & energy tabs
        ├── ChemistryPage.tsx  # Periodic table, Bohr atom, molar mass & balancer
        ├── MathematicsPage.tsx# Algebra solvers, matrix operations & statistics
        ├── GraphingPage.tsx   # 2D Canvas parametric graphing studio
        ├── UnitsPage.tsx      # Multi-dimensional unit converter
        └── ConstantsPage.tsx  # Filterable CODATA constants table with copy button
```

---

## 🛠️ Technology Stack & Dependencies

| Category | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Framework** | [React](https://react.dev/) | `^19.2.8` | Declarative reactive UI components |
| **Language** | [TypeScript](https://www.typescriptlang.org/) | `~6.0.2` | Complete end-to-end type safety |
| **Bundler & Server** | [Vite](https://vitejs.dev/) | `^8.3.0` | Sub-second Hot Module Replacement (HMR) & build bundling |
| **Math Engine** | [Math.js](https://mathjs.org/) | `^15.2.0` | High-precision numerical computing & expression parsing |
| **Routing** | [React Router](https://reactrouter.com/) | `^7.18.4` | Client-side routing across all laboratories |
| **Icons** | [Lucide React](https://lucide.dev/) | `^1.57.0` | Crisp modern vector icons |
| **Plotting/Graphing** | HTML5 Canvas + SVG | Native | High-performance 60 FPS plotting with zero runtime overhead |
| **Code Quality** | [Oxlint](https://oxc.rs/) | `^1.81.0` | Ultra-fast Rust-based linter |

---

## 🚀 Getting Started & Local Development

### Prerequisites
- [Node.js](https://nodejs.org/) (Version **18.0.0** or higher recommended)
- `npm` or `pnpm` or `yarn`

### Installation Steps

1. **Clone or navigate to the project directory**:
   ```bash
   cd "d:/SCI sim"
   ```

2. **Install project dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```
   *The application will launch at `http://localhost:5173` with instant HMR.*

4. **Build for production**:
   ```bash
   npm run build
   ```
   *The compiled, optimized distribution bundle will be output to the `/dist` directory.*

5. **Preview the production build locally**:
   ```bash
   npm run preview
   ```

6. **Run linter**:
   ```bash
   npm run lint
   ```

---

## 📽️ PowerPoint (PPT) Presentation Guide

If you are preparing a slide presentation for an academic project review, thesis defense, or software showcase, use this recommended **10-Slide Presentation Outline**:

```
┌────────────────────────────────────────────────────────────────────────┐
│                        SUGGESTED SLIDE DECK                            │
├───────┬───────────────────────────────┬────────────────────────────────┤
│ Slide │ Slide Title                   │ Recommended Content / Focus    │
├───────┼───────────────────────────────┼────────────────────────────────┤
│ 1     │ Title & Introduction          │ Project Name, Logo, Tagline    │
│ 2     │ Problem Statement & Vision    │ Fragmentation in STEM Tools    │
│ 3     │ System Architecture & Tech    │ React 19, TypeScript, Engines  │
│ 4     │ Physics Lab: Mechanics        │ Kinematics & Projectile Motion │
│ 5     │ Physics Lab: Forces & Energy  │ Newton's Laws & FBD Vectors    │
│ 6     │ Chemistry: Periodic Table     │ 118 Elements & Bohr Model      │
│ 7     │ Chemistry: Stoichiometry      │ Formula Parser & Balancer      │
│ 8     │ Mathematics & Matrices        │ Algebra Solvers, Stats & Math  │
│ 9     │ Graphing Studio & Tools       │ Real-time Canvas & Converters  │
│ 10    │ Conclusion & Future Roadmap   │ Impact, 3D WebGL, Key Takeaways│
└───────┴───────────────────────────────┴────────────────────────────────┘
```

### Detailed Slide-by-Slide Notes:

- **Slide 1: Title & Overview**
  - **Title**: SCI-LAB — Interactive Scientific Workstation & Simulation Engine
  - **Subtitle**: Calculate. Simulate. Understand.
  - **Key Visual**: The SCI-LAB Atom Logo and Hero Dashboard screenshot.
  - **Talking Point**: SCI-LAB unifies multi-disciplinary STEM tools (Physics, Chemistry, Math) into a zero-installation, responsive web workstation.

- **Slide 2: Problem Statement**
  - Existing scientific tools are fragmented: calculators lack visual feedback, desktop physics engines require heavy installations, and chemistry tables are static images.
  - **The Solution**: High-speed, client-side, interactive simulations that run directly in any modern browser.

- **Slide 3: System Architecture**
  - Pure client-side execution (no backend latency).
  - Clean separation: Presentation Layer (React 19 + Vanilla CSS) $\rightarrow$ Domain Engines (Physics, Chemistry, Math, Units) $\rightarrow$ Render Engines (HTML5 Canvas & SVG).
  - Strict TypeScript design guarantees stability and numerical reliability.

- **Slide 4: Physics Laboratory — Kinematics & Trajectories**
  - Demonstrate the animated 1D motion cart with real-time velocity curves.
  - Showcase the 2D projectile simulator: show how changing launch angle $\theta$ from $30^\circ$ to $45^\circ$ maximizes range $R$.

- **Slide 5: Physics Laboratory — Forces & Energy**
  - Explain the Free-Body Diagram (FBD): how applied force balances or exceeds kinetic friction ($f_k = \mu N$).
  - Show the mechanical energy conservation breakdown ($KE + PE$).

- **Slide 6: Chemistry Laboratory — Periodic Table & Bohr Model**
  - Highlight the 18-column IUPAC interactive grid with 118 elements.
  - **Highlight Moment**: Select an element (e.g. Iron $Fe$ or Selenium $Se$) to show the dynamic Bohr model calculating and drawing orbital shells ($K, L, M, N...$) from the electronic configuration.

- **Slide 7: Chemistry Laboratory — Stoichiometry & Reaction Balancer**
  - Demonstrate formula parsing: input complex formulas like $\text{Ca(OH)}_2$ or $\text{(NH}_4\text{)}_2\text{SO}_4$ for instantaneous molar mass breakdown.
  - Demonstrate the nullspace reaction balancer: balancing $\text{Fe} + \text{O}_2 \rightarrow \text{Fe}_2\text{O}_3$.

- **Slide 8: Mathematics Workspace**
  - Show quadratic solver handling real roots, identical roots, and complex roots ($a \pm bi$).
  - Showcase matrix arithmetic ($A \times B$, $\det(A)$, $A^{-1}$, rank) and descriptive statistics.

- **Slide 9: Graphing Studio & Everyday Utilities**
  - Dynamic parametric graphing using sliders $a, b, c$ on canvas.
  - High-precision unit converter (10 dimensions) and CODATA scientific constants.

- **Slide 10: Conclusion & Future Scope**
  - Summary of achievements: responsive, educational, zero-latency, comprehensive.
  - Future roadmap: 3D physics with Three.js/WebGL, audio wave synthesis, and PDF lab report exports.

---

## 🔮 Future Enhancements & Roadmap

- [ ] **3D Physics Laboratory**: Integration of Three.js / WebGL for 3D rigid-body collision and gravitational orbits.
- [ ] **Calculus Studio**: Numerical differentiation, Riemann sums, and symbolic integration.
- [ ] **Thermodynamic Phase Diagrams**: Interactive $P\text{-}V$ and $T\text{-}s$ cycle diagrams (Carnot, Rankine, Otto).
- [ ] **Audio Frequency Synthesizer**: Web Audio API wave generator for acoustics and Doppler effect demonstration.
- [ ] **LaTeX / PDF Export**: Generate professional formatted laboratory reports with one click.

---

## 📄 License

This project is licensed under the **MIT License** — you are free to modify, distribute, and integrate this software in academic, personal, or commercial projects.

---

## 👨‍💻 Author & Acknowledgments

- **Developed with ❤️ for Science & Education**
- **Powered by**: React 19, TypeScript, Vite, Math.js, and Lucide Icons.
- **Reference Standards**: IUPAC Periodic Table of Elements, NIST & CODATA Internationally Recommended Physical Constants.
