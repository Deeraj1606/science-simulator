/**
 * SCI-LAB Calculator Engine
 * Safe mathematical expression evaluation using math.js
 */
import { create, all, type MathJsInstance } from 'mathjs';

const math: MathJsInstance = create(all, {
  number: 'number',
  precision: 14,
});

export type AngleMode = 'deg' | 'rad';

export interface CalcResult {
  expression: string;
  result: string;
  numericResult: number | null;
  error: string | null;
  timestamp: number;
}

/**
 * Safely evaluate a mathematical expression.
 * No JavaScript eval() is used — we rely entirely on math.js
 */
export function evaluate(expression: string, angleMode: AngleMode = 'deg'): CalcResult {
  const ts = Date.now();
  if (!expression.trim()) {
    return { expression, result: '', numericResult: null, error: 'Empty expression', timestamp: ts };
  }

  try {
    // Preprocess expression
    let expr = expression.trim();

    // Handle percentage: convert standalone % to /100
    expr = expr.replace(/(\d+\.?\d*)%/g, '($1/100)');

    // Handle implicit multiplication: 2π, 3(, etc.
    expr = expr.replace(/(\d)(\()/g, '$1*$2');
    expr = expr.replace(/(\))(\d)/g, '$1*$2');
    expr = expr.replace(/(\))(\()/g, '$1*$2');

    // Create a limited scope with angle mode awareness
    const scope: Record<string, unknown> = {};

    // For degree mode, wrap trig functions
    if (angleMode === 'deg') {
      scope['sin'] = (x: number) => Math.sin(x * Math.PI / 180);
      scope['cos'] = (x: number) => Math.cos(x * Math.PI / 180);
      scope['tan'] = (x: number) => {
        const normalized = ((x % 360) + 360) % 360;
        if (normalized === 90 || normalized === 270) {
          throw new Error('tan is undefined at ' + x + '°');
        }
        return Math.tan(x * Math.PI / 180);
      };
      scope['asin'] = (x: number) => Math.asin(x) * 180 / Math.PI;
      scope['acos'] = (x: number) => Math.acos(x) * 180 / Math.PI;
      scope['atan'] = (x: number) => Math.atan(x) * 180 / Math.PI;
    }

    const rawResult = math.evaluate(expr, scope);

    // Format result
    if (rawResult === undefined || rawResult === null) {
      return { expression, result: '', numericResult: null, error: 'No result', timestamp: ts };
    }

    if (typeof rawResult === 'number') {
      if (!isFinite(rawResult)) {
        if (isNaN(rawResult)) {
          return { expression, result: 'NaN', numericResult: null, error: 'Result is not a number', timestamp: ts };
        }
        return {
          expression,
          result: rawResult > 0 ? '∞' : '-∞',
          numericResult: null,
          error: rawResult > 0 ? 'Result is infinity' : 'Result is negative infinity',
          timestamp: ts,
        };
      }

      const formatted = formatNumber(rawResult);
      return { expression, result: formatted, numericResult: rawResult, error: null, timestamp: ts };
    }

    // Handle matrix/array results
    const str = math.format(rawResult, { precision: 14 });
    return { expression, result: str, numericResult: null, error: null, timestamp: ts };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Evaluation error';
    return { expression, result: '', numericResult: null, error: message, timestamp: ts };
  }
}

function formatNumber(n: number): string {
  if (Number.isInteger(n) && Math.abs(n) < 1e15) {
    return n.toString();
  }
  // Check if scientific notation is better
  if (Math.abs(n) >= 1e12 || (Math.abs(n) < 1e-6 && n !== 0)) {
    return n.toExponential(8);
  }
  // Round to avoid floating point artifacts
  const str = parseFloat(n.toPrecision(12)).toString();
  return str;
}

export function factorial(n: number): number {
  if (n < 0 || !Number.isInteger(n)) throw new Error('Factorial requires a non-negative integer');
  if (n > 170) throw new Error('Factorial overflow');
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}
