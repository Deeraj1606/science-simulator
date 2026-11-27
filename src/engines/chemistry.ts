/**
 * SCI-LAB Chemistry Engine
 * Equation balancing, molar mass, stoichiometry, pH, gas laws, periodic table
 */

// ---- Periodic Table Data ----
export interface Element {
  number: number;
  symbol: string;
  name: string;
  mass: number;           // Standard atomic weight
  massApprox: number;     // Classroom approximation
  group: number | null;
  period: number;
  category: string;
  electronConfig: string;
  electronegativity: number | null;
  row: number;  // grid row
  col: number;  // grid column
  color: string; // category color
}

const CAT_COLORS: Record<string, string> = {
  'alkali-metal': '#c9544a',
  'alkaline-earth': '#c97b4a',
  'transition-metal': '#7b8ec9',
  'post-transition-metal': '#5e9a7e',
  'metalloid': '#7ec9a0',
  'nonmetal': '#5bc9c0',
  'halogen': '#c9b44a',
  'noble-gas': '#9a7ec9',
  'lanthanide': '#c97bc9',
  'actinide': '#c95e8e',
};

// Comprehensive periodic table data for all 118 elements
export const ELEMENTS: Element[] = [
  { number: 1, symbol: 'H', name: 'Hydrogen', mass: 1.008, massApprox: 1, group: 1, period: 1, category: 'nonmetal', electronConfig: '1s¹', electronegativity: 2.20, row: 1, col: 1, color: CAT_COLORS['nonmetal'] },
  { number: 2, symbol: 'He', name: 'Helium', mass: 4.003, massApprox: 4, group: 18, period: 1, category: 'noble-gas', electronConfig: '1s²', electronegativity: null, row: 1, col: 18, color: CAT_COLORS['noble-gas'] },
  { number: 3, symbol: 'Li', name: 'Lithium', mass: 6.941, massApprox: 7, group: 1, period: 2, category: 'alkali-metal', electronConfig: '[He] 2s¹', electronegativity: 0.98, row: 2, col: 1, color: CAT_COLORS['alkali-metal'] },
  { number: 4, symbol: 'Be', name: 'Beryllium', mass: 9.012, massApprox: 9, group: 2, period: 2, category: 'alkaline-earth', electronConfig: '[He] 2s²', electronegativity: 1.57, row: 2, col: 2, color: CAT_COLORS['alkaline-earth'] },
  { number: 5, symbol: 'B', name: 'Boron', mass: 10.81, massApprox: 11, group: 13, period: 2, category: 'metalloid', electronConfig: '[He] 2s² 2p¹', electronegativity: 2.04, row: 2, col: 13, color: CAT_COLORS['metalloid'] },
  { number: 6, symbol: 'C', name: 'Carbon', mass: 12.011, massApprox: 12, group: 14, period: 2, category: 'nonmetal', electronConfig: '[He] 2s² 2p²', electronegativity: 2.55, row: 2, col: 14, color: CAT_COLORS['nonmetal'] },
  { number: 7, symbol: 'N', name: 'Nitrogen', mass: 14.007, massApprox: 14, group: 15, period: 2, category: 'nonmetal', electronConfig: '[He] 2s² 2p³', electronegativity: 3.04, row: 2, col: 15, color: CAT_COLORS['nonmetal'] },
  { number: 8, symbol: 'O', name: 'Oxygen', mass: 15.999, massApprox: 16, group: 16, period: 2, category: 'nonmetal', electronConfig: '[He] 2s² 2p⁴', electronegativity: 3.44, row: 2, col: 16, color: CAT_COLORS['nonmetal'] },
  { number: 9, symbol: 'F', name: 'Fluorine', mass: 18.998, massApprox: 19, group: 17, period: 2, category: 'halogen', electronConfig: '[He] 2s² 2p⁵', electronegativity: 3.98, row: 2, col: 17, color: CAT_COLORS['halogen'] },
  { number: 10, symbol: 'Ne', name: 'Neon', mass: 20.180, massApprox: 20, group: 18, period: 2, category: 'noble-gas', electronConfig: '[He] 2s² 2p⁶', electronegativity: null, row: 2, col: 18, color: CAT_COLORS['noble-gas'] },
  { number: 11, symbol: 'Na', name: 'Sodium', mass: 22.990, massApprox: 23, group: 1, period: 3, category: 'alkali-metal', electronConfig: '[Ne] 3s¹', electronegativity: 0.93, row: 3, col: 1, color: CAT_COLORS['alkali-metal'] },
  { number: 12, symbol: 'Mg', name: 'Magnesium', mass: 24.305, massApprox: 24, group: 2, period: 3, category: 'alkaline-earth', electronConfig: '[Ne] 3s²', electronegativity: 1.31, row: 3, col: 2, color: CAT_COLORS['alkaline-earth'] },
  { number: 13, symbol: 'Al', name: 'Aluminium', mass: 26.982, massApprox: 27, group: 13, period: 3, category: 'post-transition-metal', electronConfig: '[Ne] 3s² 3p¹', electronegativity: 1.61, row: 3, col: 13, color: CAT_COLORS['post-transition-metal'] },
  { number: 14, symbol: 'Si', name: 'Silicon', mass: 28.086, massApprox: 28, group: 14, period: 3, category: 'metalloid', electronConfig: '[Ne] 3s² 3p²', electronegativity: 1.90, row: 3, col: 14, color: CAT_COLORS['metalloid'] },
  { number: 15, symbol: 'P', name: 'Phosphorus', mass: 30.974, massApprox: 31, group: 15, period: 3, category: 'nonmetal', electronConfig: '[Ne] 3s² 3p³', electronegativity: 2.19, row: 3, col: 15, color: CAT_COLORS['nonmetal'] },
  { number: 16, symbol: 'S', name: 'Sulfur', mass: 32.06, massApprox: 32, group: 16, period: 3, category: 'nonmetal', electronConfig: '[Ne] 3s² 3p⁴', electronegativity: 2.58, row: 3, col: 16, color: CAT_COLORS['nonmetal'] },
  { number: 17, symbol: 'Cl', name: 'Chlorine', mass: 35.45, massApprox: 35.5, group: 17, period: 3, category: 'halogen', electronConfig: '[Ne] 3s² 3p⁵', electronegativity: 3.16, row: 3, col: 17, color: CAT_COLORS['halogen'] },
  { number: 18, symbol: 'Ar', name: 'Argon', mass: 39.948, massApprox: 40, group: 18, period: 3, category: 'noble-gas', electronConfig: '[Ne] 3s² 3p⁶', electronegativity: null, row: 3, col: 18, color: CAT_COLORS['noble-gas'] },
  { number: 19, symbol: 'K', name: 'Potassium', mass: 39.098, massApprox: 39, group: 1, period: 4, category: 'alkali-metal', electronConfig: '[Ar] 4s¹', electronegativity: 0.82, row: 4, col: 1, color: CAT_COLORS['alkali-metal'] },
  { number: 20, symbol: 'Ca', name: 'Calcium', mass: 40.078, massApprox: 40, group: 2, period: 4, category: 'alkaline-earth', electronConfig: '[Ar] 4s²', electronegativity: 1.00, row: 4, col: 2, color: CAT_COLORS['alkaline-earth'] },
  { number: 21, symbol: 'Sc', name: 'Scandium', mass: 44.956, massApprox: 45, group: 3, period: 4, category: 'transition-metal', electronConfig: '[Ar] 3d¹ 4s²', electronegativity: 1.36, row: 4, col: 3, color: CAT_COLORS['transition-metal'] },
  { number: 22, symbol: 'Ti', name: 'Titanium', mass: 47.867, massApprox: 48, group: 4, period: 4, category: 'transition-metal', electronConfig: '[Ar] 3d² 4s²', electronegativity: 1.54, row: 4, col: 4, color: CAT_COLORS['transition-metal'] },
  { number: 23, symbol: 'V', name: 'Vanadium', mass: 50.942, massApprox: 51, group: 5, period: 4, category: 'transition-metal', electronConfig: '[Ar] 3d³ 4s²', electronegativity: 1.63, row: 4, col: 5, color: CAT_COLORS['transition-metal'] },
  { number: 24, symbol: 'Cr', name: 'Chromium', mass: 51.996, massApprox: 52, group: 6, period: 4, category: 'transition-metal', electronConfig: '[Ar] 3d⁵ 4s¹', electronegativity: 1.66, row: 4, col: 6, color: CAT_COLORS['transition-metal'] },
  { number: 25, symbol: 'Mn', name: 'Manganese', mass: 54.938, massApprox: 55, group: 7, period: 4, category: 'transition-metal', electronConfig: '[Ar] 3d⁵ 4s²', electronegativity: 1.55, row: 4, col: 7, color: CAT_COLORS['transition-metal'] },
  { number: 26, symbol: 'Fe', name: 'Iron', mass: 55.845, massApprox: 56, group: 8, period: 4, category: 'transition-metal', electronConfig: '[Ar] 3d⁶ 4s²', electronegativity: 1.83, row: 4, col: 8, color: CAT_COLORS['transition-metal'] },
  { number: 27, symbol: 'Co', name: 'Cobalt', mass: 58.933, massApprox: 59, group: 9, period: 4, category: 'transition-metal', electronConfig: '[Ar] 3d⁷ 4s²', electronegativity: 1.88, row: 4, col: 9, color: CAT_COLORS['transition-metal'] },
  { number: 28, symbol: 'Ni', name: 'Nickel', mass: 58.693, massApprox: 59, group: 10, period: 4, category: 'transition-metal', electronConfig: '[Ar] 3d⁸ 4s²', electronegativity: 1.91, row: 4, col: 10, color: CAT_COLORS['transition-metal'] },
  { number: 29, symbol: 'Cu', name: 'Copper', mass: 63.546, massApprox: 64, group: 11, period: 4, category: 'transition-metal', electronConfig: '[Ar] 3d¹⁰ 4s¹', electronegativity: 1.90, row: 4, col: 11, color: CAT_COLORS['transition-metal'] },
  { number: 30, symbol: 'Zn', name: 'Zinc', mass: 65.38, massApprox: 65, group: 12, period: 4, category: 'transition-metal', electronConfig: '[Ar] 3d¹⁰ 4s²', electronegativity: 1.65, row: 4, col: 12, color: CAT_COLORS['transition-metal'] },
  { number: 31, symbol: 'Ga', name: 'Gallium', mass: 69.723, massApprox: 70, group: 13, period: 4, category: 'post-transition-metal', electronConfig: '[Ar] 3d¹⁰ 4s² 4p¹', electronegativity: 1.81, row: 4, col: 13, color: CAT_COLORS['post-transition-metal'] },
  { number: 32, symbol: 'Ge', name: 'Germanium', mass: 72.630, massApprox: 73, group: 14, period: 4, category: 'metalloid', electronConfig: '[Ar] 3d¹⁰ 4s² 4p²', electronegativity: 2.01, row: 4, col: 14, color: CAT_COLORS['metalloid'] },
  { number: 33, symbol: 'As', name: 'Arsenic', mass: 74.922, massApprox: 75, group: 15, period: 4, category: 'metalloid', electronConfig: '[Ar] 3d¹⁰ 4s² 4p³', electronegativity: 2.18, row: 4, col: 15, color: CAT_COLORS['metalloid'] },
  { number: 34, symbol: 'Se', name: 'Selenium', mass: 78.971, massApprox: 79, group: 16, period: 4, category: 'nonmetal', electronConfig: '[Ar] 3d¹⁰ 4s² 4p⁴', electronegativity: 2.55, row: 4, col: 16, color: CAT_COLORS['nonmetal'] },
  { number: 35, symbol: 'Br', name: 'Bromine', mass: 79.904, massApprox: 80, group: 17, period: 4, category: 'halogen', electronConfig: '[Ar] 3d¹⁰ 4s² 4p⁵', electronegativity: 2.96, row: 4, col: 17, color: CAT_COLORS['halogen'] },
  { number: 36, symbol: 'Kr', name: 'Krypton', mass: 83.798, massApprox: 84, group: 18, period: 4, category: 'noble-gas', electronConfig: '[Ar] 3d¹⁰ 4s² 4p⁶', electronegativity: 3.00, row: 4, col: 18, color: CAT_COLORS['noble-gas'] },
  { number: 37, symbol: 'Rb', name: 'Rubidium', mass: 85.468, massApprox: 85, group: 1, period: 5, category: 'alkali-metal', electronConfig: '[Kr] 5s¹', electronegativity: 0.82, row: 5, col: 1, color: CAT_COLORS['alkali-metal'] },
  { number: 38, symbol: 'Sr', name: 'Strontium', mass: 87.62, massApprox: 88, group: 2, period: 5, category: 'alkaline-earth', electronConfig: '[Kr] 5s²', electronegativity: 0.95, row: 5, col: 2, color: CAT_COLORS['alkaline-earth'] },
  { number: 39, symbol: 'Y', name: 'Yttrium', mass: 88.906, massApprox: 89, group: 3, period: 5, category: 'transition-metal', electronConfig: '[Kr] 4d¹ 5s²', electronegativity: 1.22, row: 5, col: 3, color: CAT_COLORS['transition-metal'] },
  { number: 40, symbol: 'Zr', name: 'Zirconium', mass: 91.224, massApprox: 91, group: 4, period: 5, category: 'transition-metal', electronConfig: '[Kr] 4d² 5s²', electronegativity: 1.33, row: 5, col: 4, color: CAT_COLORS['transition-metal'] },
  { number: 41, symbol: 'Nb', name: 'Niobium', mass: 92.906, massApprox: 93, group: 5, period: 5, category: 'transition-metal', electronConfig: '[Kr] 4d⁴ 5s¹', electronegativity: 1.6, row: 5, col: 5, color: CAT_COLORS['transition-metal'] },
  { number: 42, symbol: 'Mo', name: 'Molybdenum', mass: 95.95, massApprox: 96, group: 6, period: 5, category: 'transition-metal', electronConfig: '[Kr] 4d⁵ 5s¹', electronegativity: 2.16, row: 5, col: 6, color: CAT_COLORS['transition-metal'] },
  { number: 43, symbol: 'Tc', name: 'Technetium', mass: 98, massApprox: 98, group: 7, period: 5, category: 'transition-metal', electronConfig: '[Kr] 4d⁵ 5s²', electronegativity: 1.9, row: 5, col: 7, color: CAT_COLORS['transition-metal'] },
  { number: 44, symbol: 'Ru', name: 'Ruthenium', mass: 101.07, massApprox: 101, group: 8, period: 5, category: 'transition-metal', electronConfig: '[Kr] 4d⁷ 5s¹', electronegativity: 2.2, row: 5, col: 8, color: CAT_COLORS['transition-metal'] },
  { number: 45, symbol: 'Rh', name: 'Rhodium', mass: 102.91, massApprox: 103, group: 9, period: 5, category: 'transition-metal', electronConfig: '[Kr] 4d⁸ 5s¹', electronegativity: 2.28, row: 5, col: 9, color: CAT_COLORS['transition-metal'] },
  { number: 46, symbol: 'Pd', name: 'Palladium', mass: 106.42, massApprox: 106, group: 10, period: 5, category: 'transition-metal', electronConfig: '[Kr] 4d¹⁰', electronegativity: 2.20, row: 5, col: 10, color: CAT_COLORS['transition-metal'] },
  { number: 47, symbol: 'Ag', name: 'Silver', mass: 107.87, massApprox: 108, group: 11, period: 5, category: 'transition-metal', electronConfig: '[Kr] 4d¹⁰ 5s¹', electronegativity: 1.93, row: 5, col: 11, color: CAT_COLORS['transition-metal'] },
  { number: 48, symbol: 'Cd', name: 'Cadmium', mass: 112.41, massApprox: 112, group: 12, period: 5, category: 'transition-metal', electronConfig: '[Kr] 4d¹⁰ 5s²', electronegativity: 1.69, row: 5, col: 12, color: CAT_COLORS['transition-metal'] },
  { number: 49, symbol: 'In', name: 'Indium', mass: 114.82, massApprox: 115, group: 13, period: 5, category: 'post-transition-metal', electronConfig: '[Kr] 4d¹⁰ 5s² 5p¹', electronegativity: 1.78, row: 5, col: 13, color: CAT_COLORS['post-transition-metal'] },
  { number: 50, symbol: 'Sn', name: 'Tin', mass: 118.71, massApprox: 119, group: 14, period: 5, category: 'post-transition-metal', electronConfig: '[Kr] 4d¹⁰ 5s² 5p²', electronegativity: 1.96, row: 5, col: 14, color: CAT_COLORS['post-transition-metal'] },
  { number: 51, symbol: 'Sb', name: 'Antimony', mass: 121.76, massApprox: 122, group: 15, period: 5, category: 'metalloid', electronConfig: '[Kr] 4d¹⁰ 5s² 5p³', electronegativity: 2.05, row: 5, col: 15, color: CAT_COLORS['metalloid'] },
  { number: 52, symbol: 'Te', name: 'Tellurium', mass: 127.60, massApprox: 128, group: 16, period: 5, category: 'metalloid', electronConfig: '[Kr] 4d¹⁰ 5s² 5p⁴', electronegativity: 2.1, row: 5, col: 16, color: CAT_COLORS['metalloid'] },
  { number: 53, symbol: 'I', name: 'Iodine', mass: 126.90, massApprox: 127, group: 17, period: 5, category: 'halogen', electronConfig: '[Kr] 4d¹⁰ 5s² 5p⁵', electronegativity: 2.66, row: 5, col: 17, color: CAT_COLORS['halogen'] },
  { number: 54, symbol: 'Xe', name: 'Xenon', mass: 131.29, massApprox: 131, group: 18, period: 5, category: 'noble-gas', electronConfig: '[Kr] 4d¹⁰ 5s² 5p⁶', electronegativity: 2.6, row: 5, col: 18, color: CAT_COLORS['noble-gas'] },
  { number: 55, symbol: 'Cs', name: 'Caesium', mass: 132.91, massApprox: 133, group: 1, period: 6, category: 'alkali-metal', electronConfig: '[Xe] 6s¹', electronegativity: 0.79, row: 6, col: 1, color: CAT_COLORS['alkali-metal'] },
  { number: 56, symbol: 'Ba', name: 'Barium', mass: 137.33, massApprox: 137, group: 2, period: 6, category: 'alkaline-earth', electronConfig: '[Xe] 6s²', electronegativity: 0.89, row: 6, col: 2, color: CAT_COLORS['alkaline-earth'] },
  // Lanthanides (57-71) - placed in row 9
  { number: 57, symbol: 'La', name: 'Lanthanum', mass: 138.91, massApprox: 139, group: null, period: 6, category: 'lanthanide', electronConfig: '[Xe] 5d¹ 6s²', electronegativity: 1.10, row: 9, col: 3, color: CAT_COLORS['lanthanide'] },
  { number: 58, symbol: 'Ce', name: 'Cerium', mass: 140.12, massApprox: 140, group: null, period: 6, category: 'lanthanide', electronConfig: '[Xe] 4f¹ 5d¹ 6s²', electronegativity: 1.12, row: 9, col: 4, color: CAT_COLORS['lanthanide'] },
  { number: 59, symbol: 'Pr', name: 'Praseodymium', mass: 140.91, massApprox: 141, group: null, period: 6, category: 'lanthanide', electronConfig: '[Xe] 4f³ 6s²', electronegativity: 1.13, row: 9, col: 5, color: CAT_COLORS['lanthanide'] },
  { number: 60, symbol: 'Nd', name: 'Neodymium', mass: 144.24, massApprox: 144, group: null, period: 6, category: 'lanthanide', electronConfig: '[Xe] 4f⁴ 6s²', electronegativity: 1.14, row: 9, col: 6, color: CAT_COLORS['lanthanide'] },
  { number: 61, symbol: 'Pm', name: 'Promethium', mass: 145, massApprox: 145, group: null, period: 6, category: 'lanthanide', electronConfig: '[Xe] 4f⁵ 6s²', electronegativity: 1.13, row: 9, col: 7, color: CAT_COLORS['lanthanide'] },
  { number: 62, symbol: 'Sm', name: 'Samarium', mass: 150.36, massApprox: 150, group: null, period: 6, category: 'lanthanide', electronConfig: '[Xe] 4f⁶ 6s²', electronegativity: 1.17, row: 9, col: 8, color: CAT_COLORS['lanthanide'] },
  { number: 63, symbol: 'Eu', name: 'Europium', mass: 151.96, massApprox: 152, group: null, period: 6, category: 'lanthanide', electronConfig: '[Xe] 4f⁷ 6s²', electronegativity: 1.2, row: 9, col: 9, color: CAT_COLORS['lanthanide'] },
  { number: 64, symbol: 'Gd', name: 'Gadolinium', mass: 157.25, massApprox: 157, group: null, period: 6, category: 'lanthanide', electronConfig: '[Xe] 4f⁷ 5d¹ 6s²', electronegativity: 1.20, row: 9, col: 10, color: CAT_COLORS['lanthanide'] },
  { number: 65, symbol: 'Tb', name: 'Terbium', mass: 158.93, massApprox: 159, group: null, period: 6, category: 'lanthanide', electronConfig: '[Xe] 4f⁹ 6s²', electronegativity: 1.1, row: 9, col: 11, color: CAT_COLORS['lanthanide'] },
  { number: 66, symbol: 'Dy', name: 'Dysprosium', mass: 162.50, massApprox: 163, group: null, period: 6, category: 'lanthanide', electronConfig: '[Xe] 4f¹⁰ 6s²', electronegativity: 1.22, row: 9, col: 12, color: CAT_COLORS['lanthanide'] },
  { number: 67, symbol: 'Ho', name: 'Holmium', mass: 164.93, massApprox: 165, group: null, period: 6, category: 'lanthanide', electronConfig: '[Xe] 4f¹¹ 6s²', electronegativity: 1.23, row: 9, col: 13, color: CAT_COLORS['lanthanide'] },
  { number: 68, symbol: 'Er', name: 'Erbium', mass: 167.26, massApprox: 167, group: null, period: 6, category: 'lanthanide', electronConfig: '[Xe] 4f¹² 6s²', electronegativity: 1.24, row: 9, col: 14, color: CAT_COLORS['lanthanide'] },
  { number: 69, symbol: 'Tm', name: 'Thulium', mass: 168.93, massApprox: 169, group: null, period: 6, category: 'lanthanide', electronConfig: '[Xe] 4f¹³ 6s²', electronegativity: 1.25, row: 9, col: 15, color: CAT_COLORS['lanthanide'] },
  { number: 70, symbol: 'Yb', name: 'Ytterbium', mass: 173.05, massApprox: 173, group: null, period: 6, category: 'lanthanide', electronConfig: '[Xe] 4f¹⁴ 6s²', electronegativity: 1.1, row: 9, col: 16, color: CAT_COLORS['lanthanide'] },
  { number: 71, symbol: 'Lu', name: 'Lutetium', mass: 174.97, massApprox: 175, group: 3, period: 6, category: 'lanthanide', electronConfig: '[Xe] 4f¹⁴ 5d¹ 6s²', electronegativity: 1.27, row: 9, col: 17, color: CAT_COLORS['lanthanide'] },
  // Period 6 continues
  { number: 72, symbol: 'Hf', name: 'Hafnium', mass: 178.49, massApprox: 178, group: 4, period: 6, category: 'transition-metal', electronConfig: '[Xe] 4f¹⁴ 5d² 6s²', electronegativity: 1.3, row: 6, col: 4, color: CAT_COLORS['transition-metal'] },
  { number: 73, symbol: 'Ta', name: 'Tantalum', mass: 180.95, massApprox: 181, group: 5, period: 6, category: 'transition-metal', electronConfig: '[Xe] 4f¹⁴ 5d³ 6s²', electronegativity: 1.5, row: 6, col: 5, color: CAT_COLORS['transition-metal'] },
  { number: 74, symbol: 'W', name: 'Tungsten', mass: 183.84, massApprox: 184, group: 6, period: 6, category: 'transition-metal', electronConfig: '[Xe] 4f¹⁴ 5d⁴ 6s²', electronegativity: 2.36, row: 6, col: 6, color: CAT_COLORS['transition-metal'] },
  { number: 75, symbol: 'Re', name: 'Rhenium', mass: 186.21, massApprox: 186, group: 7, period: 6, category: 'transition-metal', electronConfig: '[Xe] 4f¹⁴ 5d⁵ 6s²', electronegativity: 1.9, row: 6, col: 7, color: CAT_COLORS['transition-metal'] },
  { number: 76, symbol: 'Os', name: 'Osmium', mass: 190.23, massApprox: 190, group: 8, period: 6, category: 'transition-metal', electronConfig: '[Xe] 4f¹⁴ 5d⁶ 6s²', electronegativity: 2.2, row: 6, col: 8, color: CAT_COLORS['transition-metal'] },
  { number: 77, symbol: 'Ir', name: 'Iridium', mass: 192.22, massApprox: 192, group: 9, period: 6, category: 'transition-metal', electronConfig: '[Xe] 4f¹⁴ 5d⁷ 6s²', electronegativity: 2.20, row: 6, col: 9, color: CAT_COLORS['transition-metal'] },
  { number: 78, symbol: 'Pt', name: 'Platinum', mass: 195.08, massApprox: 195, group: 10, period: 6, category: 'transition-metal', electronConfig: '[Xe] 4f¹⁴ 5d⁹ 6s¹', electronegativity: 2.28, row: 6, col: 10, color: CAT_COLORS['transition-metal'] },
  { number: 79, symbol: 'Au', name: 'Gold', mass: 196.97, massApprox: 197, group: 11, period: 6, category: 'transition-metal', electronConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s¹', electronegativity: 2.54, row: 6, col: 11, color: CAT_COLORS['transition-metal'] },
  { number: 80, symbol: 'Hg', name: 'Mercury', mass: 200.59, massApprox: 201, group: 12, period: 6, category: 'transition-metal', electronConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s²', electronegativity: 2.00, row: 6, col: 12, color: CAT_COLORS['transition-metal'] },
  { number: 81, symbol: 'Tl', name: 'Thallium', mass: 204.38, massApprox: 204, group: 13, period: 6, category: 'post-transition-metal', electronConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹', electronegativity: 1.62, row: 6, col: 13, color: CAT_COLORS['post-transition-metal'] },
  { number: 82, symbol: 'Pb', name: 'Lead', mass: 207.2, massApprox: 207, group: 14, period: 6, category: 'post-transition-metal', electronConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²', electronegativity: 1.87, row: 6, col: 14, color: CAT_COLORS['post-transition-metal'] },
  { number: 83, symbol: 'Bi', name: 'Bismuth', mass: 208.98, massApprox: 209, group: 15, period: 6, category: 'post-transition-metal', electronConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³', electronegativity: 2.02, row: 6, col: 15, color: CAT_COLORS['post-transition-metal'] },
  { number: 84, symbol: 'Po', name: 'Polonium', mass: 209, massApprox: 209, group: 16, period: 6, category: 'metalloid', electronConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴', electronegativity: 2.0, row: 6, col: 16, color: CAT_COLORS['metalloid'] },
  { number: 85, symbol: 'At', name: 'Astatine', mass: 210, massApprox: 210, group: 17, period: 6, category: 'halogen', electronConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵', electronegativity: 2.2, row: 6, col: 17, color: CAT_COLORS['halogen'] },
  { number: 86, symbol: 'Rn', name: 'Radon', mass: 222, massApprox: 222, group: 18, period: 6, category: 'noble-gas', electronConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶', electronegativity: 2.2, row: 6, col: 18, color: CAT_COLORS['noble-gas'] },
  { number: 87, symbol: 'Fr', name: 'Francium', mass: 223, massApprox: 223, group: 1, period: 7, category: 'alkali-metal', electronConfig: '[Rn] 7s¹', electronegativity: 0.7, row: 7, col: 1, color: CAT_COLORS['alkali-metal'] },
  { number: 88, symbol: 'Ra', name: 'Radium', mass: 226, massApprox: 226, group: 2, period: 7, category: 'alkaline-earth', electronConfig: '[Rn] 7s²', electronegativity: 0.9, row: 7, col: 2, color: CAT_COLORS['alkaline-earth'] },
  // Actinides (89-103) - placed in row 10
  { number: 89, symbol: 'Ac', name: 'Actinium', mass: 227, massApprox: 227, group: null, period: 7, category: 'actinide', electronConfig: '[Rn] 6d¹ 7s²', electronegativity: 1.1, row: 10, col: 3, color: CAT_COLORS['actinide'] },
  { number: 90, symbol: 'Th', name: 'Thorium', mass: 232.04, massApprox: 232, group: null, period: 7, category: 'actinide', electronConfig: '[Rn] 6d² 7s²', electronegativity: 1.3, row: 10, col: 4, color: CAT_COLORS['actinide'] },
  { number: 91, symbol: 'Pa', name: 'Protactinium', mass: 231.04, massApprox: 231, group: null, period: 7, category: 'actinide', electronConfig: '[Rn] 5f² 6d¹ 7s²', electronegativity: 1.5, row: 10, col: 5, color: CAT_COLORS['actinide'] },
  { number: 92, symbol: 'U', name: 'Uranium', mass: 238.03, massApprox: 238, group: null, period: 7, category: 'actinide', electronConfig: '[Rn] 5f³ 6d¹ 7s²', electronegativity: 1.38, row: 10, col: 6, color: CAT_COLORS['actinide'] },
  { number: 93, symbol: 'Np', name: 'Neptunium', mass: 237, massApprox: 237, group: null, period: 7, category: 'actinide', electronConfig: '[Rn] 5f⁴ 6d¹ 7s²', electronegativity: 1.36, row: 10, col: 7, color: CAT_COLORS['actinide'] },
  { number: 94, symbol: 'Pu', name: 'Plutonium', mass: 244, massApprox: 244, group: null, period: 7, category: 'actinide', electronConfig: '[Rn] 5f⁶ 7s²', electronegativity: 1.28, row: 10, col: 8, color: CAT_COLORS['actinide'] },
  { number: 95, symbol: 'Am', name: 'Americium', mass: 243, massApprox: 243, group: null, period: 7, category: 'actinide', electronConfig: '[Rn] 5f⁷ 7s²', electronegativity: 1.13, row: 10, col: 9, color: CAT_COLORS['actinide'] },
  { number: 96, symbol: 'Cm', name: 'Curium', mass: 247, massApprox: 247, group: null, period: 7, category: 'actinide', electronConfig: '[Rn] 5f⁷ 6d¹ 7s²', electronegativity: 1.28, row: 10, col: 10, color: CAT_COLORS['actinide'] },
  { number: 97, symbol: 'Bk', name: 'Berkelium', mass: 247, massApprox: 247, group: null, period: 7, category: 'actinide', electronConfig: '[Rn] 5f⁹ 7s²', electronegativity: 1.3, row: 10, col: 11, color: CAT_COLORS['actinide'] },
  { number: 98, symbol: 'Cf', name: 'Californium', mass: 251, massApprox: 251, group: null, period: 7, category: 'actinide', electronConfig: '[Rn] 5f¹⁰ 7s²', electronegativity: 1.3, row: 10, col: 12, color: CAT_COLORS['actinide'] },
  { number: 99, symbol: 'Es', name: 'Einsteinium', mass: 252, massApprox: 252, group: null, period: 7, category: 'actinide', electronConfig: '[Rn] 5f¹¹ 7s²', electronegativity: 1.3, row: 10, col: 13, color: CAT_COLORS['actinide'] },
  { number: 100, symbol: 'Fm', name: 'Fermium', mass: 257, massApprox: 257, group: null, period: 7, category: 'actinide', electronConfig: '[Rn] 5f¹² 7s²', electronegativity: 1.3, row: 10, col: 14, color: CAT_COLORS['actinide'] },
  { number: 101, symbol: 'Md', name: 'Mendelevium', mass: 258, massApprox: 258, group: null, period: 7, category: 'actinide', electronConfig: '[Rn] 5f¹³ 7s²', electronegativity: 1.3, row: 10, col: 15, color: CAT_COLORS['actinide'] },
  { number: 102, symbol: 'No', name: 'Nobelium', mass: 259, massApprox: 259, group: null, period: 7, category: 'actinide', electronConfig: '[Rn] 5f¹⁴ 7s²', electronegativity: 1.3, row: 10, col: 16, color: CAT_COLORS['actinide'] },
  { number: 103, symbol: 'Lr', name: 'Lawrencium', mass: 266, massApprox: 266, group: 3, period: 7, category: 'actinide', electronConfig: '[Rn] 5f¹⁴ 7s² 7p¹', electronegativity: 1.3, row: 10, col: 17, color: CAT_COLORS['actinide'] },
  // Period 7 continues
  { number: 104, symbol: 'Rf', name: 'Rutherfordium', mass: 267, massApprox: 267, group: 4, period: 7, category: 'transition-metal', electronConfig: '[Rn] 5f¹⁴ 6d² 7s²', electronegativity: null, row: 7, col: 4, color: CAT_COLORS['transition-metal'] },
  { number: 105, symbol: 'Db', name: 'Dubnium', mass: 268, massApprox: 268, group: 5, period: 7, category: 'transition-metal', electronConfig: '[Rn] 5f¹⁴ 6d³ 7s²', electronegativity: null, row: 7, col: 5, color: CAT_COLORS['transition-metal'] },
  { number: 106, symbol: 'Sg', name: 'Seaborgium', mass: 269, massApprox: 269, group: 6, period: 7, category: 'transition-metal', electronConfig: '[Rn] 5f¹⁴ 6d⁴ 7s²', electronegativity: null, row: 7, col: 6, color: CAT_COLORS['transition-metal'] },
  { number: 107, symbol: 'Bh', name: 'Bohrium', mass: 270, massApprox: 270, group: 7, period: 7, category: 'transition-metal', electronConfig: '[Rn] 5f¹⁴ 6d⁵ 7s²', electronegativity: null, row: 7, col: 7, color: CAT_COLORS['transition-metal'] },
  { number: 108, symbol: 'Hs', name: 'Hassium', mass: 277, massApprox: 277, group: 8, period: 7, category: 'transition-metal', electronConfig: '[Rn] 5f¹⁴ 6d⁶ 7s²', electronegativity: null, row: 7, col: 8, color: CAT_COLORS['transition-metal'] },
  { number: 109, symbol: 'Mt', name: 'Meitnerium', mass: 278, massApprox: 278, group: 9, period: 7, category: 'transition-metal', electronConfig: '[Rn] 5f¹⁴ 6d⁷ 7s²', electronegativity: null, row: 7, col: 9, color: CAT_COLORS['transition-metal'] },
  { number: 110, symbol: 'Ds', name: 'Darmstadtium', mass: 281, massApprox: 281, group: 10, period: 7, category: 'transition-metal', electronConfig: '[Rn] 5f¹⁴ 6d⁸ 7s²', electronegativity: null, row: 7, col: 10, color: CAT_COLORS['transition-metal'] },
  { number: 111, symbol: 'Rg', name: 'Roentgenium', mass: 282, massApprox: 282, group: 11, period: 7, category: 'transition-metal', electronConfig: '[Rn] 5f¹⁴ 6d⁹ 7s²', electronegativity: null, row: 7, col: 11, color: CAT_COLORS['transition-metal'] },
  { number: 112, symbol: 'Cn', name: 'Copernicium', mass: 285, massApprox: 285, group: 12, period: 7, category: 'transition-metal', electronConfig: '[Rn] 5f¹⁴ 6d¹⁰ 7s²', electronegativity: null, row: 7, col: 12, color: CAT_COLORS['transition-metal'] },
  { number: 113, symbol: 'Nh', name: 'Nihonium', mass: 286, massApprox: 286, group: 13, period: 7, category: 'post-transition-metal', electronConfig: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹', electronegativity: null, row: 7, col: 13, color: CAT_COLORS['post-transition-metal'] },
  { number: 114, symbol: 'Fl', name: 'Flerovium', mass: 289, massApprox: 289, group: 14, period: 7, category: 'post-transition-metal', electronConfig: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²', electronegativity: null, row: 7, col: 14, color: CAT_COLORS['post-transition-metal'] },
  { number: 115, symbol: 'Mc', name: 'Moscovium', mass: 290, massApprox: 290, group: 15, period: 7, category: 'post-transition-metal', electronConfig: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³', electronegativity: null, row: 7, col: 15, color: CAT_COLORS['post-transition-metal'] },
  { number: 116, symbol: 'Lv', name: 'Livermorium', mass: 293, massApprox: 293, group: 16, period: 7, category: 'post-transition-metal', electronConfig: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴', electronegativity: null, row: 7, col: 16, color: CAT_COLORS['post-transition-metal'] },
  { number: 117, symbol: 'Ts', name: 'Tennessine', mass: 294, massApprox: 294, group: 17, period: 7, category: 'halogen', electronConfig: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵', electronegativity: null, row: 7, col: 17, color: CAT_COLORS['halogen'] },
  { number: 118, symbol: 'Og', name: 'Oganesson', mass: 294, massApprox: 294, group: 18, period: 7, category: 'noble-gas', electronConfig: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶', electronegativity: null, row: 7, col: 18, color: CAT_COLORS['noble-gas'] },
];

// Element lookup map
const ELEMENT_MAP: Record<string, Element> = {};
ELEMENTS.forEach(el => {
  ELEMENT_MAP[el.symbol] = el;
  ELEMENT_MAP[el.name.toLowerCase()] = el;
});

export function getElement(query: string): Element | null {
  // Try by number
  const num = parseInt(query);
  if (!isNaN(num)) {
    return ELEMENTS.find(e => e.number === num) ?? null;
  }
  return ELEMENT_MAP[query] ?? ELEMENT_MAP[query.toLowerCase()] ?? null;
}

// ---- Molar Mass Calculator ----
export interface MolarMassResult {
  formula: string;
  molarMass: number;
  molarMassApprox: number;
  breakdown: { symbol: string; count: number; mass: number; massApprox: number; contribution: number }[];
  error: string | null;
}

export function parseFormula(formula: string): Record<string, number> | null {
  // Parse chemical formula like H2O, Ca(OH)2, Fe2(SO4)3
  const elements: Record<string, number> = {};

  function parse(str: string, multiplier: number): boolean {
    let i = 0;
    while (i < str.length) {
      if (str[i] === '(') {
        // Find matching closing paren
        let depth = 1;
        let j = i + 1;
        while (j < str.length && depth > 0) {
          if (str[j] === '(') depth++;
          if (str[j] === ')') depth--;
          j++;
        }
        if (depth !== 0) return false;
        // Get subscript after )
        let numStr = '';
        while (j < str.length && /\d/.test(str[j])) {
          numStr += str[j];
          j++;
        }
        const sub = numStr ? parseInt(numStr) : 1;
        if (!parse(str.slice(i + 1, j - numStr.length - 1), multiplier * sub)) return false;
        i = j;
      } else if (/[A-Z]/.test(str[i])) {
        let sym = str[i];
        i++;
        while (i < str.length && /[a-z]/.test(str[i])) {
          sym += str[i];
          i++;
        }
        let numStr = '';
        while (i < str.length && /\d/.test(str[i])) {
          numStr += str[i];
          i++;
        }
        const count = numStr ? parseInt(numStr) : 1;
        if (!ELEMENT_MAP[sym]) return false;
        elements[sym] = (elements[sym] || 0) + count * multiplier;
      } else {
        return false;
      }
    }
    return true;
  }

  if (!parse(formula, 1)) return null;
  return elements;
}

export function computeMolarMass(formula: string): MolarMassResult {
  const parsed = parseFormula(formula);
  if (!parsed) {
    return { formula, molarMass: 0, molarMassApprox: 0, breakdown: [], error: `Could not parse formula: "${formula}". Use standard notation like H2O, Ca(OH)2.` };
  }

  let molarMass = 0;
  let molarMassApprox = 0;
  const breakdown: MolarMassResult['breakdown'] = [];

  for (const [sym, count] of Object.entries(parsed)) {
    const el = ELEMENT_MAP[sym];
    if (!el) {
      return { formula, molarMass: 0, molarMassApprox: 0, breakdown: [], error: `Unknown element: ${sym}` };
    }
    const mass = el.mass * count;
    const massA = el.massApprox * count;
    molarMass += mass;
    molarMassApprox += massA;
    breakdown.push({ symbol: sym, count, mass: el.mass, massApprox: el.massApprox, contribution: mass });
  }

  return {
    formula,
    molarMass: parseFloat(molarMass.toFixed(4)),
    molarMassApprox: parseFloat(molarMassApprox.toFixed(4)),
    breakdown,
    error: null,
  };
}

// ---- Equation Balancing ----
export interface BalancedEquation {
  original: string;
  balanced: string;
  coefficients: number[];
  reactants: string[];
  products: string[];
  error: string | null;
}

// Common preset reactions
export const REACTION_PRESETS = [
  { label: 'Combustion of methane', equation: 'CH4 + O2 -> CO2 + H2O' },
  { label: 'Combustion of propane', equation: 'C3H8 + O2 -> CO2 + H2O' },
  { label: 'Photosynthesis', equation: 'CO2 + H2O -> C6H12O6 + O2' },
  { label: 'Rust formation', equation: 'Fe + O2 -> Fe2O3' },
  { label: 'Neutralization (HCl + NaOH)', equation: 'HCl + NaOH -> NaCl + H2O' },
  { label: 'Decomposition of water', equation: 'H2O -> H2 + O2' },
  { label: 'Thermite reaction', equation: 'Al + Fe2O3 -> Al2O3 + Fe' },
  { label: 'Synthesis of ammonia', equation: 'N2 + H2 -> NH3' },
  { label: 'Sodium in water', equation: 'Na + H2O -> NaOH + H2' },
  { label: 'Zinc and hydrochloric acid', equation: 'Zn + HCl -> ZnCl2 + H2' },
];

export function balanceEquation(equationStr: string): BalancedEquation {
  const normalized = equationStr.replace(/→/g, '->').replace(/=>/g, '->');
  const sides = normalized.split('->');
  if (sides.length !== 2) {
    return { original: equationStr, balanced: '', coefficients: [], reactants: [], products: [], error: 'Equation must have exactly one "->" separating reactants and products' };
  }

  const reactants = sides[0].split('+').map(s => s.trim()).filter(Boolean);
  const products = sides[1].split('+').map(s => s.trim()).filter(Boolean);
  const allCompounds = [...reactants, ...products];
  const n = allCompounds.length;

  // Gather all elements
  const allElements = new Set<string>();
  const parsedCompounds: Record<string, number>[] = [];

  for (const compound of allCompounds) {
    const parsed = parseFormula(compound);
    if (!parsed) {
      return { original: equationStr, balanced: '', coefficients: [], reactants, products, error: `Could not parse compound: "${compound}"` };
    }
    parsedCompounds.push(parsed);
    Object.keys(parsed).forEach(e => allElements.add(e));
  }

  const elements = Array.from(allElements);
  const m = elements.length;

  // Build matrix: each row is an element, each column is a compound
  // Reactant coefficients positive, product coefficients negative
  const matrix: number[][] = [];
  for (let i = 0; i < m; i++) {
    const row: number[] = [];
    for (let j = 0; j < n; j++) {
      const count = parsedCompounds[j][elements[i]] || 0;
      row.push(j < reactants.length ? count : -count);
    }
    matrix.push(row);
  }

  // Find null space using brute-force trial for small systems (up to 6 compounds)
  // Try integer coefficients 1-10
  const maxCoeff = 20;
  const coefficients = new Array(n).fill(1);

  function checkBalance(coeffs: number[]): boolean {
    for (let i = 0; i < m; i++) {
      let sum = 0;
      for (let j = 0; j < n; j++) {
        sum += matrix[i][j] * coeffs[j];
      }
      if (sum !== 0) return false;
    }
    return true;
  }

  // Brute force search for small systems
  let found = false;
  if (n <= 6) {
    const search = (idx: number, coeffs: number[]): boolean => {
      if (idx === n) return checkBalance(coeffs);
      for (let c = 1; c <= maxCoeff; c++) {
        coeffs[idx] = c;
        if (search(idx + 1, coeffs)) return true;
      }
      return false;
    };
    found = search(0, coefficients);
  }

  if (!found) {
    return { original: equationStr, balanced: '', coefficients: [], reactants, products, error: 'Could not balance this equation. The balancer supports common reactions with small integer coefficients (≤20).' };
  }

  // Build balanced string
  const balancedParts: string[] = [];
  for (let j = 0; j < n; j++) {
    const coeff = coefficients[j] === 1 ? '' : String(coefficients[j]);
    balancedParts.push(coeff + allCompounds[j]);
  }
  const balancedReactants = balancedParts.slice(0, reactants.length).join(' + ');
  const balancedProducts = balancedParts.slice(reactants.length).join(' + ');
  const balanced = `${balancedReactants} → ${balancedProducts}`;

  return { original: equationStr, balanced, coefficients, reactants, products, error: null };
}

// ---- Stoichiometry ----
export interface StoichiometryResult {
  balancedEquation: string;
  moleRatios: Record<string, number>;
  limitingReagent: string | null;
  theoreticalYield: Record<string, number>;
  steps: string[];
  error: string | null;
}

export function computeStoichiometry(
  equation: string,
  givenMoles: Record<string, number>
): StoichiometryResult {
  const balanced = balanceEquation(equation);
  if (balanced.error) {
    return { balancedEquation: '', moleRatios: {}, limitingReagent: null, theoreticalYield: {}, steps: [], error: balanced.error };
  }

  const allCompounds = [...balanced.reactants, ...balanced.products];
  const moleRatios: Record<string, number> = {};
  allCompounds.forEach((c, i) => { moleRatios[c] = balanced.coefficients[i]; });

  // Find limiting reagent among reactants
  let limitingReagent: string | null = null;
  let minRatio = Infinity;

  for (const reactant of balanced.reactants) {
    if (givenMoles[reactant] !== undefined) {
      const idx = allCompounds.indexOf(reactant);
      const ratio = givenMoles[reactant] / balanced.coefficients[idx];
      if (ratio < minRatio) {
        minRatio = ratio;
        limitingReagent = reactant;
      }
    }
  }

  const theoreticalYield: Record<string, number> = {};
  const steps: string[] = [`Balanced: ${balanced.balanced}`];

  if (limitingReagent) {
    steps.push(`Limiting reagent: ${limitingReagent}`);
    const limitIdx = allCompounds.indexOf(limitingReagent);
    const limitMoles = givenMoles[limitingReagent];
    const factor = limitMoles / balanced.coefficients[limitIdx];

    for (const product of balanced.products) {
      const prodIdx = allCompounds.indexOf(product);
      const yieldMoles = factor * balanced.coefficients[prodIdx];
      theoreticalYield[product] = parseFloat(yieldMoles.toFixed(6));
      steps.push(`Yield of ${product} = ${factor.toFixed(4)} × ${balanced.coefficients[prodIdx]} = ${yieldMoles.toFixed(4)} mol`);
    }
  }

  return { balancedEquation: balanced.balanced, moleRatios, limitingReagent, theoreticalYield, steps, error: null };
}

// ---- pH Calculator ----
export function computePH(concentration: number, type: 'acid' | 'base'): { pH: number; pOH: number; hConc: number; ohConc: number; error: string | null } {
  if (concentration <= 0) {
    return { pH: 0, pOH: 0, hConc: 0, ohConc: 0, error: 'Concentration must be positive' };
  }
  if (type === 'acid') {
    const pH = -Math.log10(concentration);
    const pOH = 14 - pH;
    return { pH, pOH, hConc: concentration, ohConc: Math.pow(10, -pOH), error: null };
  } else {
    const pOH = -Math.log10(concentration);
    const pH = 14 - pOH;
    return { pH, pOH, hConc: Math.pow(10, -pH), ohConc: concentration, error: null };
  }
}

// ---- Ideal Gas Law ----
export interface GasLawResult {
  P: number; V: number; n: number; T: number;
  solvedFor: string;
  equation: string;
  error: string | null;
}

const R = 8.314; // J/(mol·K)

export function idealGasLaw(params: { P?: number; V?: number; n?: number; T?: number }): GasLawResult {
  const { P, V, n, T } = params;
  const missing = [P, V, n, T].filter(v => v === undefined).length;

  if (missing !== 1) {
    return { P: 0, V: 0, n: 0, T: 0, solvedFor: '', equation: 'PV = nRT', error: 'Provide exactly 3 of the 4 variables (P, V, n, T)' };
  }

  if (P === undefined) {
    const result = (n! * R * T!) / V!;
    return { P: result, V: V!, n: n!, T: T!, solvedFor: 'P', equation: `P = nRT/V = ${n}×${R}×${T}/${V} = ${result.toFixed(4)} Pa`, error: null };
  }
  if (V === undefined) {
    const result = (n! * R * T!) / P;
    return { P, V: result, n: n!, T: T!, solvedFor: 'V', equation: `V = nRT/P = ${n}×${R}×${T}/${P} = ${result.toFixed(4)} m³`, error: null };
  }
  if (n === undefined) {
    const result = (P * V!) / (R * T!);
    return { P, V: V!, n: result, T: T!, solvedFor: 'n', equation: `n = PV/RT = ${P}×${V}/${R}×${T} = ${result.toFixed(6)} mol`, error: null };
  }
  // T is undefined
  const result = (P * V!) / (n! * R);
  return { P, V: V!, n: n!, T: result, solvedFor: 'T', equation: `T = PV/nR = ${P}×${V}/${n}×${R} = ${result.toFixed(4)} K`, error: null };
}
