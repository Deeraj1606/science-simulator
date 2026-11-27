/**
 * SCI-LAB Physics Engine
 * Kinematics, dynamics, energy, projectile motion
 */

// ---- Kinematics (Straight-line motion) ----
export interface KinematicsInput {
  v0: number;       // initial velocity (m/s)
  a: number;        // acceleration (m/s²)
  t: number;        // time (s)
}

export interface KinematicsResult {
  displacement: number;    // m
  finalVelocity: number;   // m/s
  averageVelocity: number; // m/s
  equations: string[];
  timePoints: number[];
  positionPoints: number[];
  velocityPoints: number[];
  accelerationPoints: number[];
}

export function computeKinematics(input: KinematicsInput): KinematicsResult {
  const { v0, a, t } = input;
  const displacement = v0 * t + 0.5 * a * t * t;
  const finalVelocity = v0 + a * t;
  const averageVelocity = displacement / (t || 1);

  // Generate time series for graphs
  const steps = 100;
  const dt = t / steps;
  const timePoints: number[] = [];
  const positionPoints: number[] = [];
  const velocityPoints: number[] = [];
  const accelerationPoints: number[] = [];

  for (let i = 0; i <= steps; i++) {
    const ti = i * dt;
    timePoints.push(parseFloat(ti.toFixed(4)));
    positionPoints.push(parseFloat((v0 * ti + 0.5 * a * ti * ti).toFixed(4)));
    velocityPoints.push(parseFloat((v0 + a * ti).toFixed(4)));
    accelerationPoints.push(a);
  }

  return {
    displacement, finalVelocity, averageVelocity,
    equations: [
      `s = v₀t + ½at² = ${v0}×${t} + ½×${a}×${t}² = ${displacement.toFixed(4)} m`,
      `v = v₀ + at = ${v0} + ${a}×${t} = ${finalVelocity.toFixed(4)} m/s`,
    ],
    timePoints, positionPoints, velocityPoints, accelerationPoints,
  };
}

// ---- Projectile Motion ----
export interface ProjectileInput {
  v0: number;       // initial velocity (m/s)
  angle: number;    // launch angle (degrees)
  h0: number;       // initial height (m)
  g?: number;       // gravitational acceleration, default 9.81
}

export interface ProjectileResult {
  range: number;
  maxHeight: number;
  flightTime: number;
  vx: number;
  vy0: number;
  equations: string[];
  xPoints: number[];
  yPoints: number[];
  timePoints: number[];
  vxPoints: number[];
  vyPoints: number[];
}

export function computeProjectile(input: ProjectileInput): ProjectileResult {
  const { v0, angle, h0 } = input;
  const g = input.g ?? 9.81;
  const rad = angle * Math.PI / 180;
  const vx = v0 * Math.cos(rad);
  const vy0 = v0 * Math.sin(rad);

  // Flight time: solve -½gt² + vy0*t + h0 = 0
  const discriminant = vy0 * vy0 + 2 * g * h0;
  const flightTime = discriminant >= 0 ? (vy0 + Math.sqrt(discriminant)) / g : 0;
  const range = vx * flightTime;
  const maxHeight = h0 + (vy0 * vy0) / (2 * g);

  // Generate trajectory
  const steps = 200;
  const dt = flightTime / steps;
  const xPoints: number[] = [];
  const yPoints: number[] = [];
  const timePoints: number[] = [];
  const vxPoints: number[] = [];
  const vyPoints: number[] = [];

  for (let i = 0; i <= steps; i++) {
    const ti = i * dt;
    const x = vx * ti;
    const y = h0 + vy0 * ti - 0.5 * g * ti * ti;
    if (y < 0 && i > 0) break;
    timePoints.push(parseFloat(ti.toFixed(4)));
    xPoints.push(parseFloat(x.toFixed(4)));
    yPoints.push(parseFloat(Math.max(0, y).toFixed(4)));
    vxPoints.push(vx);
    vyPoints.push(parseFloat((vy0 - g * ti).toFixed(4)));
  }

  return {
    range, maxHeight, flightTime, vx, vy0,
    equations: [
      `v₀ₓ = v₀ cos(θ) = ${v0} × cos(${angle}°) = ${vx.toFixed(4)} m/s`,
      `v₀ᵧ = v₀ sin(θ) = ${v0} × sin(${angle}°) = ${vy0.toFixed(4)} m/s`,
      `T = (v₀ᵧ + √(v₀ᵧ² + 2gh₀)) / g = ${flightTime.toFixed(4)} s`,
      `R = v₀ₓ × T = ${range.toFixed(4)} m`,
      `H = h₀ + v₀ᵧ² / (2g) = ${maxHeight.toFixed(4)} m`,
    ],
    xPoints, yPoints, timePoints, vxPoints, vyPoints,
  };
}

// ---- Newton's Laws / Force ----
export interface ForceInput {
  mass: number;      // kg
  acceleration?: number;  // m/s²
  force?: number;    // N
  friction?: number; // coefficient of friction
}

export interface ForceResult {
  netForce: number;
  acceleration: number;
  weight: number;
  normalForce: number;
  frictionForce: number;
  equations: string[];
}

export function computeForce(input: ForceInput): ForceResult {
  const g = 9.81;
  const weight = input.mass * g;
  const normalForce = weight; // Assumes flat surface
  const mu = input.friction ?? 0;
  const frictionForce = mu * normalForce;

  let netForce: number;
  let acceleration: number;

  if (input.force !== undefined) {
    netForce = input.force - frictionForce;
    acceleration = netForce / input.mass;
  } else if (input.acceleration !== undefined) {
    acceleration = input.acceleration;
    netForce = input.mass * acceleration + frictionForce;
  } else {
    netForce = -frictionForce;
    acceleration = netForce / input.mass;
  }

  return {
    netForce, acceleration, weight, normalForce, frictionForce,
    equations: [
      `W = mg = ${input.mass} × ${g} = ${weight.toFixed(4)} N`,
      `N = ${normalForce.toFixed(4)} N (flat surface)`,
      mu > 0 ? `f = μN = ${mu} × ${normalForce.toFixed(4)} = ${frictionForce.toFixed(4)} N` : 'No friction',
      `F_net = ma = ${netForce.toFixed(4)} N`,
      `a = F_net / m = ${acceleration.toFixed(4)} m/s²`,
    ],
  };
}

// ---- Work, Energy, Power ----
export interface EnergyInput {
  mass: number;      // kg
  velocity?: number;  // m/s
  height?: number;    // m
  force?: number;     // N
  distance?: number;  // m
  time?: number;      // s
}

export interface EnergyResult {
  kineticEnergy: number;
  potentialEnergy: number;
  totalEnergy: number;
  work: number;
  power: number;
  equations: string[];
}

export function computeEnergy(input: EnergyInput): EnergyResult {
  const g = 9.81;
  const v = input.velocity ?? 0;
  const h = input.height ?? 0;
  const F = input.force ?? 0;
  const d = input.distance ?? 0;
  const t = input.time ?? 1;

  const kineticEnergy = 0.5 * input.mass * v * v;
  const potentialEnergy = input.mass * g * h;
  const totalEnergy = kineticEnergy + potentialEnergy;
  const work = F * d;
  const power = t > 0 ? work / t : 0;

  return {
    kineticEnergy, potentialEnergy, totalEnergy, work, power,
    equations: [
      `KE = ½mv² = ½ × ${input.mass} × ${v}² = ${kineticEnergy.toFixed(4)} J`,
      `PE = mgh = ${input.mass} × ${g} × ${h} = ${potentialEnergy.toFixed(4)} J`,
      `E_total = KE + PE = ${totalEnergy.toFixed(4)} J`,
      F > 0 ? `W = Fd = ${F} × ${d} = ${work.toFixed(4)} J` : '',
      t > 0 && F > 0 ? `P = W/t = ${work.toFixed(4)} / ${t} = ${power.toFixed(4)} W` : '',
    ].filter(Boolean),
  };
}
