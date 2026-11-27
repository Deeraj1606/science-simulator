/**
 * SCI-LAB Mathematics Engine
 * Algebra, equations, matrices, statistics
 */
import { create, all, type MathJsInstance, type Matrix } from 'mathjs';

const math: MathJsInstance = create(all, { number: 'number', precision: 14 });

// ---- Linear Equations ----
export interface LinearResult {
  a: number;
  b: number;
  c: number;
  solution: number | null;
  equation: string;
  steps: string[];
  error: string | null;
}

export function solveLinear(a: number, b: number, c: number): LinearResult {
  const equation = `${a}x + ${b} = ${c}`;
  if (a === 0) {
    if (b === c) {
      return { a, b, c, solution: null, equation, steps: ['0x + b = c → b = c', 'Any value of x is a solution'], error: 'Infinite solutions (identity)' };
    }
    return { a, b, c, solution: null, equation, steps: ['0x + b = c → b ≠ c'], error: 'No solution (contradiction)' };
  }
  const x = (c - b) / a;
  return {
    a, b, c, solution: x, equation,
    steps: [
      `${a}x + ${b} = ${c}`,
      `${a}x = ${c} - ${b}`,
      `${a}x = ${c - b}`,
      `x = ${c - b} / ${a}`,
      `x = ${x}`,
    ],
    error: null,
  };
}

// ---- Quadratic Equations ----
export interface QuadraticResult {
  a: number; b: number; c: number;
  discriminant: number;
  roots: { x1: string; x2: string } | null;
  rootsNumeric: { x1: number; x2: number } | null;
  vertex: { x: number; y: number };
  equation: string;
  steps: string[];
  error: string | null;
}

export function solveQuadratic(a: number, b: number, c: number): QuadraticResult {
  const equation = `${a}x² + ${b}x + ${c} = 0`;
  const vertex = { x: -b / (2 * a), y: c - (b * b) / (4 * a) };

  if (a === 0) {
    return { a, b, c, discriminant: 0, roots: null, rootsNumeric: null, vertex, equation, steps: [], error: 'Not a quadratic equation (a = 0). Use linear solver.' };
  }

  const D = b * b - 4 * a * c;
  const steps = [
    equation,
    `Discriminant D = b² - 4ac = ${b}² - 4(${a})(${c}) = ${D}`,
  ];

  if (D < 0) {
    const realPart = (-b / (2 * a));
    const imagPart = Math.sqrt(-D) / (2 * a);
    const x1 = `${realPart.toFixed(4)} + ${imagPart.toFixed(4)}i`;
    const x2 = `${realPart.toFixed(4)} - ${imagPart.toFixed(4)}i`;
    steps.push('D < 0: Complex roots');
    steps.push(`x = (-b ± √D) / 2a`);
    steps.push(`x₁ = ${x1}`);
    steps.push(`x₂ = ${x2}`);
    return { a, b, c, discriminant: D, roots: { x1, x2 }, rootsNumeric: null, vertex, equation, steps, error: null };
  }

  const sqrtD = Math.sqrt(D);
  const x1 = (-b + sqrtD) / (2 * a);
  const x2 = (-b - sqrtD) / (2 * a);
  steps.push(D === 0 ? 'D = 0: One repeated root' : 'D > 0: Two real roots');
  steps.push(`x = (-b ± √${D}) / (2 × ${a})`);
  steps.push(`x₁ = ${x1}`);
  if (D !== 0) steps.push(`x₂ = ${x2}`);

  return {
    a, b, c, discriminant: D,
    roots: { x1: x1.toString(), x2: x2.toString() },
    rootsNumeric: { x1, x2 },
    vertex, equation, steps, error: null,
  };
}

// ---- Systems of Equations (2x2) ----
export interface SystemResult {
  x: number | null;
  y: number | null;
  steps: string[];
  error: string | null;
}

export function solveSystem2x2(
  a1: number, b1: number, c1: number,
  a2: number, b2: number, c2: number
): SystemResult {
  const det = a1 * b2 - a2 * b1;
  const steps = [
    `${a1}x + ${b1}y = ${c1}`,
    `${a2}x + ${b2}y = ${c2}`,
    `Determinant = a₁b₂ - a₂b₁ = ${a1}×${b2} - ${a2}×${b1} = ${det}`,
  ];

  if (det === 0) {
    return { x: null, y: null, steps: [...steps, 'Determinant = 0: System has no unique solution'], error: 'No unique solution (determinant is zero)' };
  }

  const x = (c1 * b2 - c2 * b1) / det;
  const y = (a1 * c2 - a2 * c1) / det;
  steps.push(`x = (c₁b₂ - c₂b₁) / det = (${c1}×${b2} - ${c2}×${b1}) / ${det} = ${x}`);
  steps.push(`y = (a₁c₂ - a₂c₁) / det = (${a1}×${c2} - ${a2}×${c1}) / ${det} = ${y}`);

  return { x, y, steps, error: null };
}

// ---- Matrix Operations ----
export type MatrixData = number[][];

export function matrixAdd(a: MatrixData, b: MatrixData): { result: MatrixData; error: string | null } {
  if (a.length !== b.length || a[0].length !== b[0].length) {
    return { result: [], error: 'Matrices must have the same dimensions for addition' };
  }
  const result = a.map((row, i) => row.map((val, j) => val + b[i][j]));
  return { result, error: null };
}

export function matrixSubtract(a: MatrixData, b: MatrixData): { result: MatrixData; error: string | null } {
  if (a.length !== b.length || a[0].length !== b[0].length) {
    return { result: [], error: 'Matrices must have the same dimensions for subtraction' };
  }
  const result = a.map((row, i) => row.map((val, j) => val - b[i][j]));
  return { result, error: null };
}

export function matrixMultiply(a: MatrixData, b: MatrixData): { result: MatrixData; error: string | null } {
  if (a[0].length !== b.length) {
    return { result: [], error: `Cannot multiply: columns of A (${a[0].length}) must equal rows of B (${b.length})` };
  }
  const rows = a.length;
  const cols = b[0].length;
  const n = a[0].length;
  const result: MatrixData = Array.from({ length: rows }, () => new Array(cols).fill(0));
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      for (let k = 0; k < n; k++) {
        result[i][j] += a[i][k] * b[k][j];
      }
    }
  }
  return { result, error: null };
}

export function matrixTranspose(a: MatrixData): MatrixData {
  return a[0].map((_, j) => a.map(row => row[j]));
}

export function matrixDeterminant(a: MatrixData): { value: number; error: string | null } {
  if (a.length !== a[0].length) return { value: 0, error: 'Determinant requires a square matrix' };
  try {
    const m = math.matrix(a);
    const det = math.det(m) as number;
    return { value: det, error: null };
  } catch {
    return { value: 0, error: 'Could not compute determinant' };
  }
}

export function matrixInverse(a: MatrixData): { result: MatrixData | null; error: string | null } {
  if (a.length !== a[0].length) return { result: null, error: 'Inverse requires a square matrix' };
  try {
    const m = math.matrix(a);
    const det = math.det(m) as number;
    if (Math.abs(det) < 1e-10) return { result: null, error: 'Matrix is singular (determinant ≈ 0), no inverse exists' };
    const inv = math.inv(m) as Matrix;
    return { result: inv.toArray() as MatrixData, error: null };
  } catch {
    return { result: null, error: 'Could not compute inverse' };
  }
}

export function matrixRank(a: MatrixData): number {
  // Use SVD or row reduction via math.js
  try {
    // Count non-zero singular values
    const m = math.matrix(a);
    // Approximate rank via row echelon form
    const rows = a.length;
    const cols = a[0].length;
    const mat = a.map(r => [...r]);
    let rank = 0;
    const used = new Array(rows).fill(false);
    for (let j = 0; j < cols; j++) {
      let pivot = -1;
      for (let i = 0; i < rows; i++) {
        if (!used[i] && Math.abs(mat[i][j]) > 1e-10) {
          pivot = i;
          break;
        }
      }
      if (pivot === -1) continue;
      used[pivot] = true;
      rank++;
      const pv = mat[pivot][j];
      for (let k = j; k < cols; k++) mat[pivot][k] /= pv;
      for (let i = 0; i < rows; i++) {
        if (i !== pivot && Math.abs(mat[i][j]) > 1e-10) {
          const factor = mat[i][j];
          for (let k = j; k < cols; k++) {
            mat[i][k] -= factor * mat[pivot][k];
          }
        }
      }
    }
    void m; // suppress unused warning
    return rank;
  } catch {
    return 0;
  }
}

// ---- Statistics ----
export interface StatsResult {
  count: number;
  mean: number;
  median: number;
  mode: number[];
  min: number;
  max: number;
  range: number;
  variance: number;
  stdDev: number;
  sum: number;
  error: string | null;
}

export function computeStats(data: number[]): StatsResult {
  if (data.length === 0) {
    return { count: 0, mean: 0, median: 0, mode: [], min: 0, max: 0, range: 0, variance: 0, stdDev: 0, sum: 0, error: 'No data provided' };
  }

  const sorted = [...data].sort((a, b) => a - b);
  const n = data.length;
  const sum = data.reduce((a, b) => a + b, 0);
  const mean = sum / n;
  const median = n % 2 === 0 ? (sorted[n / 2 - 1] + sorted[n / 2]) / 2 : sorted[Math.floor(n / 2)];
  const min = sorted[0];
  const max = sorted[n - 1];
  const variance = data.reduce((acc, v) => acc + (v - mean) ** 2, 0) / n;
  const stdDev = Math.sqrt(variance);

  // Mode
  const freq: Record<number, number> = {};
  data.forEach(v => { freq[v] = (freq[v] || 0) + 1; });
  const maxFreq = Math.max(...Object.values(freq));
  const mode = maxFreq > 1 ? Object.entries(freq).filter(([, f]) => f === maxFreq).map(([v]) => parseFloat(v)) : [];

  return { count: n, mean, median, mode, min, max, range: max - min, variance, stdDev, sum, error: null };
}
