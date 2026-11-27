 SCI-LAB — Interactive Scientific Workstation

![React](https://img.shields.io/badge/React_19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript_6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_8-646CFF?logo=vite&logoColor=white)
![Math.js](https://img.shields.io/badge/Math.js-brightgreen)
![License: MIT](https://img.shields.io/badge/License-MIT-green)

> **Calculate. Simulate. Understand.**

A browser-native scientific computing workstation for physics, chemistry, and mathematics. Zero installation, zero backend — everything runs client-side with real-time visualizations on HTML5 Canvas.

## Architecture

```mermaid
graph TD
    subgraph Presentation["Presentation Layer"]
        App["App Shell & Router"]
        Theme["Dark Glassmorphic Theme"]
    end

    subgraph Labs["Modular Laboratories"]
        Physics["Physics Lab (Kinematics, Projectile, FBD, Energy)"]
        Chemistry["Chemistry Lab (Periodic Table, Bohr Model, Balancer)"]
        Math["Math Workspace (Algebra, Matrices, Statistics)"]
        Graph["Graphing Studio (2D Parametric Plotter)"]
        Calc["Scientific Calculator & Unit Converter"]
    end

    subgraph Engines["Computation Engines"]
        MathJS["Math.js (expression eval)"]
        Canvas["HTML5 Canvas (rendering)"]
        Plotly["Plotly.js (charts)"]
    end

    Presentation --> Labs
    Labs --> Engines
```

## What's Inside

| Laboratory | Capabilities |
|-----------|-------------|
| **Physics** | 1D kinematics animator, 2D projectile trajectory, free-body diagrams, work/energy breakdown |
| **Chemistry** | 118-element IUPAC periodic table, dynamic Bohr orbital model, molar mass calculator, chemical equation balancer |
| **Mathematics** | Linear & quadratic solvers (complex roots), matrix operations (multiply, inverse, determinant, rank), descriptive statistics |
| **Graphing** | Real-time 2D parametric plotting with sliders, coordinate tracking, preset functions |
| **Calculator** | 14-digit precision, deg/rad modes, 10 physical dimensions (40+ units), CODATA constants |

## Quick Start

```bash
git clone https://github.com/Deeraj1606/science-simulator.git
cd science-simulator
npm install
npm run dev        # → http://localhost:5173
```

### Production Build

```bash
npm run build
npm run preview
```

## Project Structure

```
science-simulator/
├── src/
│   ├── components/        # Reusable UI components
│   ├── pages/             # Lab pages (physics, chemistry, math, graphing)
│   ├── engines/           # Numerical computation modules
│   ├── data/              # Periodic table data, constants, unit definitions
│   └── App.tsx            # Root with React Router
├── public/                # Static assets
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 |
| Language | TypeScript 6 |
| Bundler | Vite 8 |
| Math Engine | Math.js 15 |
| Charts | Plotly.js + React-Plotly |
| Icons | Lucide React |
| Testing | Vitest + Testing Library |
| Linting | oxlint |

## License

MIT — see [LICENSE](LICENSE) for details.
