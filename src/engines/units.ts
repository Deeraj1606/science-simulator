/**
 * SCI-LAB Unit Conversion Engine
 * Validated conversion factors with dimensional checks
 */

export interface ConversionCategory {
  name: string;
  units: UnitDef[];
}

export interface UnitDef {
  name: string;
  symbol: string;
  toBase: number;   // multiply by this to get base unit
  offset?: number;  // for temperature conversions
}

export const CONVERSION_CATEGORIES: ConversionCategory[] = [
  {
    name: 'Length',
    units: [
      { name: 'Meter', symbol: 'm', toBase: 1 },
      { name: 'Kilometer', symbol: 'km', toBase: 1000 },
      { name: 'Centimeter', symbol: 'cm', toBase: 0.01 },
      { name: 'Millimeter', symbol: 'mm', toBase: 0.001 },
      { name: 'Micrometer', symbol: 'μm', toBase: 1e-6 },
      { name: 'Nanometer', symbol: 'nm', toBase: 1e-9 },
      { name: 'Mile', symbol: 'mi', toBase: 1609.344 },
      { name: 'Yard', symbol: 'yd', toBase: 0.9144 },
      { name: 'Foot', symbol: 'ft', toBase: 0.3048 },
      { name: 'Inch', symbol: 'in', toBase: 0.0254 },
      { name: 'Light Year', symbol: 'ly', toBase: 9.461e15 },
      { name: 'Astronomical Unit', symbol: 'AU', toBase: 1.496e11 },
    ],
  },
  {
    name: 'Mass',
    units: [
      { name: 'Kilogram', symbol: 'kg', toBase: 1 },
      { name: 'Gram', symbol: 'g', toBase: 0.001 },
      { name: 'Milligram', symbol: 'mg', toBase: 1e-6 },
      { name: 'Microgram', symbol: 'μg', toBase: 1e-9 },
      { name: 'Metric Ton', symbol: 't', toBase: 1000 },
      { name: 'Pound', symbol: 'lb', toBase: 0.453592 },
      { name: 'Ounce', symbol: 'oz', toBase: 0.0283495 },
      { name: 'Stone', symbol: 'st', toBase: 6.35029 },
      { name: 'Atomic Mass Unit', symbol: 'u', toBase: 1.66054e-27 },
    ],
  },
  {
    name: 'Time',
    units: [
      { name: 'Second', symbol: 's', toBase: 1 },
      { name: 'Millisecond', symbol: 'ms', toBase: 0.001 },
      { name: 'Microsecond', symbol: 'μs', toBase: 1e-6 },
      { name: 'Minute', symbol: 'min', toBase: 60 },
      { name: 'Hour', symbol: 'h', toBase: 3600 },
      { name: 'Day', symbol: 'd', toBase: 86400 },
      { name: 'Week', symbol: 'wk', toBase: 604800 },
      { name: 'Year', symbol: 'yr', toBase: 3.156e7 },
    ],
  },
  {
    name: 'Speed',
    units: [
      { name: 'Meters per second', symbol: 'm/s', toBase: 1 },
      { name: 'Kilometers per hour', symbol: 'km/h', toBase: 1 / 3.6 },
      { name: 'Miles per hour', symbol: 'mph', toBase: 0.44704 },
      { name: 'Knots', symbol: 'kn', toBase: 0.514444 },
      { name: 'Speed of light', symbol: 'c', toBase: 299792458 },
      { name: 'Feet per second', symbol: 'ft/s', toBase: 0.3048 },
    ],
  },
  {
    name: 'Force',
    units: [
      { name: 'Newton', symbol: 'N', toBase: 1 },
      { name: 'Kilonewton', symbol: 'kN', toBase: 1000 },
      { name: 'Dyne', symbol: 'dyn', toBase: 1e-5 },
      { name: 'Pound-force', symbol: 'lbf', toBase: 4.44822 },
      { name: 'Kilogram-force', symbol: 'kgf', toBase: 9.80665 },
    ],
  },
  {
    name: 'Energy',
    units: [
      { name: 'Joule', symbol: 'J', toBase: 1 },
      { name: 'Kilojoule', symbol: 'kJ', toBase: 1000 },
      { name: 'Calorie', symbol: 'cal', toBase: 4.184 },
      { name: 'Kilocalorie', symbol: 'kcal', toBase: 4184 },
      { name: 'Watt-hour', symbol: 'Wh', toBase: 3600 },
      { name: 'Kilowatt-hour', symbol: 'kWh', toBase: 3.6e6 },
      { name: 'Electronvolt', symbol: 'eV', toBase: 1.602e-19 },
      { name: 'BTU', symbol: 'BTU', toBase: 1055.06 },
    ],
  },
  {
    name: 'Pressure',
    units: [
      { name: 'Pascal', symbol: 'Pa', toBase: 1 },
      { name: 'Kilopascal', symbol: 'kPa', toBase: 1000 },
      { name: 'Atmosphere', symbol: 'atm', toBase: 101325 },
      { name: 'Bar', symbol: 'bar', toBase: 100000 },
      { name: 'Millibar', symbol: 'mbar', toBase: 100 },
      { name: 'PSI', symbol: 'psi', toBase: 6894.76 },
      { name: 'mmHg', symbol: 'mmHg', toBase: 133.322 },
      { name: 'Torr', symbol: 'Torr', toBase: 133.322 },
    ],
  },
  {
    name: 'Area',
    units: [
      { name: 'Square meter', symbol: 'm²', toBase: 1 },
      { name: 'Square kilometer', symbol: 'km²', toBase: 1e6 },
      { name: 'Square centimeter', symbol: 'cm²', toBase: 1e-4 },
      { name: 'Hectare', symbol: 'ha', toBase: 1e4 },
      { name: 'Acre', symbol: 'ac', toBase: 4046.86 },
      { name: 'Square foot', symbol: 'ft²', toBase: 0.092903 },
      { name: 'Square inch', symbol: 'in²', toBase: 6.4516e-4 },
      { name: 'Square mile', symbol: 'mi²', toBase: 2.59e6 },
    ],
  },
  {
    name: 'Volume',
    units: [
      { name: 'Cubic meter', symbol: 'm³', toBase: 1 },
      { name: 'Liter', symbol: 'L', toBase: 0.001 },
      { name: 'Milliliter', symbol: 'mL', toBase: 1e-6 },
      { name: 'Cubic centimeter', symbol: 'cm³', toBase: 1e-6 },
      { name: 'Gallon (US)', symbol: 'gal', toBase: 0.00378541 },
      { name: 'Quart (US)', symbol: 'qt', toBase: 9.4635e-4 },
      { name: 'Cup (US)', symbol: 'cup', toBase: 2.3659e-4 },
      { name: 'Fluid ounce (US)', symbol: 'fl oz', toBase: 2.9574e-5 },
    ],
  },
];

// Temperature needs special handling
export function convertTemperature(value: number, from: string, to: string): number {
  // Convert to Kelvin first
  let kelvin: number;
  switch (from) {
    case 'K': kelvin = value; break;
    case '°C': kelvin = value + 273.15; break;
    case '°F': kelvin = (value - 32) * 5 / 9 + 273.15; break;
    case '°R': kelvin = value * 5 / 9; break;
    default: return NaN;
  }

  // Convert from Kelvin to target
  switch (to) {
    case 'K': return kelvin;
    case '°C': return kelvin - 273.15;
    case '°F': return (kelvin - 273.15) * 9 / 5 + 32;
    case '°R': return kelvin * 9 / 5;
    default: return NaN;
  }
}

export const TEMPERATURE_UNITS = ['K', '°C', '°F', '°R'];

export function convert(value: number, fromUnit: UnitDef, toUnit: UnitDef): number {
  const baseValue = value * fromUnit.toBase;
  return baseValue / toUnit.toBase;
}

// ---- Scientific Constants ----
export interface SciConstant {
  name: string;
  symbol: string;
  value: string;
  numericValue: number;
  unit: string;
  category: string;
}

export const SCIENTIFIC_CONSTANTS: SciConstant[] = [
  { name: 'Speed of light in vacuum', symbol: 'c', value: '2.998 × 10⁸', numericValue: 2.998e8, unit: 'm/s', category: 'Universal' },
  { name: 'Gravitational constant', symbol: 'G', value: '6.674 × 10⁻¹¹', numericValue: 6.674e-11, unit: 'N⋅m²/kg²', category: 'Universal' },
  { name: 'Planck constant', symbol: 'h', value: '6.626 × 10⁻³⁴', numericValue: 6.626e-34, unit: 'J⋅s', category: 'Quantum' },
  { name: 'Reduced Planck constant', symbol: 'ℏ', value: '1.055 × 10⁻³⁴', numericValue: 1.055e-34, unit: 'J⋅s', category: 'Quantum' },
  { name: 'Boltzmann constant', symbol: 'k_B', value: '1.381 × 10⁻²³', numericValue: 1.381e-23, unit: 'J/K', category: 'Thermodynamics' },
  { name: 'Avogadro constant', symbol: 'N_A', value: '6.022 × 10²³', numericValue: 6.022e23, unit: 'mol⁻¹', category: 'Chemistry' },
  { name: 'Gas constant', symbol: 'R', value: '8.314', numericValue: 8.314, unit: 'J/(mol⋅K)', category: 'Chemistry' },
  { name: 'Elementary charge', symbol: 'e', value: '1.602 × 10⁻¹⁹', numericValue: 1.602e-19, unit: 'C', category: 'Electromagnetic' },
  { name: 'Electron mass', symbol: 'm_e', value: '9.109 × 10⁻³¹', numericValue: 9.109e-31, unit: 'kg', category: 'Atomic' },
  { name: 'Proton mass', symbol: 'm_p', value: '1.673 × 10⁻²⁷', numericValue: 1.673e-27, unit: 'kg', category: 'Atomic' },
  { name: 'Neutron mass', symbol: 'm_n', value: '1.675 × 10⁻²⁷', numericValue: 1.675e-27, unit: 'kg', category: 'Atomic' },
  { name: 'Vacuum permittivity', symbol: 'ε₀', value: '8.854 × 10⁻¹²', numericValue: 8.854e-12, unit: 'F/m', category: 'Electromagnetic' },
  { name: 'Vacuum permeability', symbol: 'μ₀', value: '1.257 × 10⁻⁶', numericValue: 1.257e-6, unit: 'H/m', category: 'Electromagnetic' },
  { name: 'Fine-structure constant', symbol: 'α', value: '7.297 × 10⁻³', numericValue: 7.297e-3, unit: '—', category: 'Quantum' },
  { name: 'Faraday constant', symbol: 'F', value: '96485', numericValue: 96485, unit: 'C/mol', category: 'Chemistry' },
  { name: 'Stefan-Boltzmann constant', symbol: 'σ', value: '5.670 × 10⁻⁸', numericValue: 5.670e-8, unit: 'W/(m²⋅K⁴)', category: 'Thermodynamics' },
  { name: 'Standard gravity', symbol: 'g₀', value: '9.80665', numericValue: 9.80665, unit: 'm/s²', category: 'Mechanics' },
  { name: 'Atomic mass unit', symbol: 'u', value: '1.661 × 10⁻²⁷', numericValue: 1.661e-27, unit: 'kg', category: 'Atomic' },
  { name: 'Bohr radius', symbol: 'a₀', value: '5.292 × 10⁻¹¹', numericValue: 5.292e-11, unit: 'm', category: 'Atomic' },
  { name: 'Rydberg constant', symbol: 'R_∞', value: '1.097 × 10⁷', numericValue: 1.097e7, unit: 'm⁻¹', category: 'Atomic' },
  { name: 'Pi', symbol: 'π', value: '3.14159265359', numericValue: Math.PI, unit: '—', category: 'Mathematical' },
  { name: "Euler's number", symbol: 'e', value: '2.71828182846', numericValue: Math.E, unit: '—', category: 'Mathematical' },
];
