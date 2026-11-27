import { useState, useMemo, useEffect, useRef } from 'react';
import {
  computeKinematics,
  computeProjectile,
  computeForce,
  computeEnergy
} from '../engines/physics';
import { Play, Pause, RotateCcw, Gauge, Activity, ShieldCheck } from 'lucide-react';

type PhysicsTab = 'kinematics' | 'projectile' | 'forces' | 'energy';

export default function PhysicsPage() {
  const [tab, setTab] = useState<PhysicsTab>('kinematics');

  // --- Kinematics state ---
  const [v0, setV0] = useState('0');
  const [accel, setAccel] = useState('2');
  const [time, setTime] = useState('5');
  const [animTime, setAnimTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const animRef = useRef<number | null>(null);

  const kinematicsResult = useMemo(() => {
    return computeKinematics({
      v0: parseFloat(v0) || 0,
      a: parseFloat(accel) || 0,
      t: Math.max(0.1, parseFloat(time) || 1),
    });
  }, [v0, accel, time]);

  const animTimeRef = useRef(animTime);
  useEffect(() => {
    animTimeRef.current = animTime;
  }, [animTime]);

  // Animation loop for 1D motion
  useEffect(() => {
    if (isPlaying) {
      const maxT = Math.max(0.1, parseFloat(time) || 1);
      const startTime = performance.now() - (animTimeRef.current / maxT) * maxT * 1000;

      const loop = (now: number) => {
        const elapsed = (now - startTime) / 1000;
        if (elapsed >= maxT) {
          setAnimTime(maxT);
          setIsPlaying(false);
        } else {
          setAnimTime(elapsed);
          animRef.current = requestAnimationFrame(loop);
        }
      };
      animRef.current = requestAnimationFrame(loop);
    } else if (animRef.current) {
      cancelAnimationFrame(animRef.current);
    }
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, time]);

  // Current pos at animTime
  const currentPos = useMemo(() => {
    const v = parseFloat(v0) || 0;
    const a = parseFloat(accel) || 0;
    return v * animTime + 0.5 * a * animTime * animTime;
  }, [v0, accel, animTime]);

  const currentVel = useMemo(() => {
    const v = parseFloat(v0) || 0;
    const a = parseFloat(accel) || 0;
    return v + a * animTime;
  }, [v0, accel, animTime]);

  // --- Projectile state ---
  const [projV0, setProjV0] = useState('25');
  const [projAngle, setProjAngle] = useState('45');
  const [projH0, setProjH0] = useState('0');
  const [projG, setProjG] = useState('9.81');
  const [projAnimProgress, setProjAnimProgress] = useState(1); // 0 to 1
  const [isProjPlaying, setIsProjPlaying] = useState(false);
  const projAnimRef = useRef<number | null>(null);

  const projectileResult = useMemo(() => {
    return computeProjectile({
      v0: parseFloat(projV0) || 0,
      angle: parseFloat(projAngle) || 0,
      h0: parseFloat(projH0) || 0,
      g: parseFloat(projG) || 9.81,
    });
  }, [projV0, projAngle, projH0, projG]);

  const projProgressRef = useRef(projAnimProgress);
  useEffect(() => {
    projProgressRef.current = projAnimProgress;
  }, [projAnimProgress]);

  useEffect(() => {
    if (isProjPlaying) {
      const duration = Math.max(0.5, projectileResult.flightTime) * 1000;
      let start: number | null = null;
      const step = (now: number) => {
        if (!start) start = now - projProgressRef.current * duration;
        const progress = Math.min(1, (now - start) / duration);
        setProjAnimProgress(progress);
        if (progress < 1) {
          projAnimRef.current = requestAnimationFrame(step);
        } else {
          setIsProjPlaying(false);
        }
      };
      projAnimRef.current = requestAnimationFrame(step);
    } else if (projAnimRef.current) {
      cancelAnimationFrame(projAnimRef.current);
    }
    return () => {
      if (projAnimRef.current) cancelAnimationFrame(projAnimRef.current);
    };
  }, [isProjPlaying, projectileResult.flightTime]);

  // Current projectile coordinates
  const curProjIdx = Math.min(
    projectileResult.xPoints.length - 1,
    Math.floor(projAnimProgress * (projectileResult.xPoints.length - 1))
  );
  const curProjX = projectileResult.xPoints[curProjIdx] || 0;
  const curProjY = projectileResult.yPoints[curProjIdx] || 0;

  // --- Force & FBD State ---
  const [mass, setMass] = useState('10');
  const [appliedForce, setAppliedForce] = useState('50');
  const [frictionCoeff, setFrictionCoeff] = useState('0.2');

  const forceResult = useMemo(() => {
    return computeForce({
      mass: parseFloat(mass) || 1,
      force: parseFloat(appliedForce) || 0,
      friction: parseFloat(frictionCoeff) || 0,
    });
  }, [mass, appliedForce, frictionCoeff]);

  // --- Energy state ---
  const [energyMass, setEnergyMass] = useState('5');
  const [energyVel, setEnergyVel] = useState('12');
  const [energyHeight, setEnergyHeight] = useState('8');
  const [energyDist, setEnergyDist] = useState('20');
  const [energyForceVal, setEnergyForceVal] = useState('30');
  const [energyTimeVal, setEnergyTimeVal] = useState('4');

  const energyResult = useMemo(() => {
    return computeEnergy({
      mass: parseFloat(energyMass) || 1,
      velocity: parseFloat(energyVel) || 0,
      height: parseFloat(energyHeight) || 0,
      force: parseFloat(energyForceVal) || 0,
      distance: parseFloat(energyDist) || 0,
      time: parseFloat(energyTimeVal) || 1,
    });
  }, [energyMass, energyVel, energyHeight, energyForceVal, energyDist, energyTimeVal]);

  return (
    <div className="flex flex-col gap-6">
      {/* Page hero */}
      <div className="page-hero">
        <div className="flex items-center gap-3">
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: 'linear-gradient(135deg, rgba(212,168,85,0.2), rgba(212,168,85,0.08))',
            border: '1px solid rgba(212,168,85,0.25)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 16px rgba(212,168,85,0.15)',
          }}>
            <Activity size={22} color="#d4a855" />
          </div>
          <div>
            <div className="page-hero-title">Physics Laboratory</div>
            <div className="page-hero-subtitle">Kinematics, projectile motion, forces &amp; energy simulations</div>
          </div>
        </div>
      </div>

      {/* Tab Switcher */}
      <div className="tabs">
        <button
          className={`tab ${tab === 'kinematics' ? 'active' : ''}`}
          onClick={() => setTab('kinematics')}
        >
          1D Kinematics
        </button>
        <button
          className={`tab ${tab === 'projectile' ? 'active' : ''}`}
          onClick={() => setTab('projectile')}
        >
          Projectile Motion
        </button>
        <button
          className={`tab ${tab === 'forces' ? 'active' : ''}`}
          onClick={() => setTab('forces')}
        >
          Forces & Free Body Diagram
        </button>
        <button
          className={`tab ${tab === 'energy' ? 'active' : ''}`}
          onClick={() => setTab('energy')}
        >
          Work, Energy & Power
        </button>
      </div>

      {/* 1D KINEMATICS */}
      {tab === 'kinematics' && (
        <div className="grid-2">
          {/* Controls */}
          <div className="card">
            <div className="card-header">
              <div className="card-icon" style={{ background: 'var(--clr-accent-subtle)', color: 'var(--clr-accent)' }}>
                <Gauge size={20} />
              </div>
              <div>
                <div className="card-title">Kinematics Parameters</div>
                <div className="card-description">Constant acceleration motion along a line</div>
              </div>
            </div>

            <div className="flex flex-col gap-4 mt-2">
              <div className="form-group">
                <label className="form-label">Initial Velocity v₀ (m/s)</label>
                <input
                  type="number"
                  className="form-input"
                  value={v0}
                  onChange={e => setV0(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Acceleration a (m/s²)</label>
                <input
                  type="number"
                  className="form-input"
                  value={accel}
                  onChange={e => setAccel(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Total Time t (s)</label>
                <input
                  type="number"
                  step="0.5"
                  className="form-input"
                  value={time}
                  onChange={e => setTime(e.target.value)}
                />
              </div>

              <div className="flex gap-2 mt-2 flex-wrap">
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => { setV0('0'); setAccel('9.8'); setTime('3'); }}
                >
                  Free Fall (a=9.8)
                </button>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => { setV0('20'); setAccel('-4'); setTime('5'); }}
                >
                  Braking Car
                </button>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => { setV0('5'); setAccel('0'); setTime('10'); }}
                >
                  Uniform Speed
                </button>
              </div>

              {/* Step by step equations */}
              <div className="result-panel mt-4">
                <div className="result-label">Kinematic Equations</div>
                {kinematicsResult.equations.map((eq, i) => (
                  <div key={i} className="font-mono text-sm text-secondary my-1">
                    {eq}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Visualizer & Results */}
          <div className="flex flex-col gap-4">
            {/* Visual simulation canvas */}
            <div className="card">
              <div className="card-header">
                <div className="card-title text-sm">Realtime Track Simulation</div>
                <div className="badge ml-auto" style={{ background: 'var(--clr-bg-hover)', fontFamily: 'var(--font-mono)' }}>
                  t = {animTime.toFixed(2)}s / {parseFloat(time) || 0}s
                </div>
              </div>

              {/* Track visual */}
              <div
                style={{
                  height: '110px',
                  background: 'var(--clr-bg-primary)',
                  borderRadius: 'var(--radius-md)',
                  position: 'relative',
                  overflow: 'hidden',
                  border: '1px solid var(--clr-border)',
                }}
              >
                {/* Distance markings */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '24px',
                    borderTop: '2px dashed var(--clr-border)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '2px 10px',
                    fontSize: '10px',
                    color: 'var(--clr-text-muted)',
                  }}
                >
                  <span>0 m</span>
                  <span>{kinematicsResult.displacement > 0 ? (kinematicsResult.displacement / 2).toFixed(1) : 0} m</span>
                  <span>{kinematicsResult.displacement.toFixed(1)} m</span>
                </div>

                {/* Moving cart / particle */}
                {(() => {
                  const maxDisp = Math.max(1, Math.abs(kinematicsResult.displacement));
                  const pct = Math.min(92, Math.max(4, (currentPos / maxDisp) * 88 + 4));
                  return (
                    <div
                      style={{
                        position: 'absolute',
                        top: '25px',
                        left: `${pct}%`,
                        transform: 'translateX(-50%)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        transition: isPlaying ? 'none' : 'left 0.1s ease',
                      }}
                    >
                      <div
                        style={{
                          width: '32px',
                          height: '24px',
                          background: 'var(--clr-accent)',
                          borderRadius: '6px',
                          boxShadow: '0 0 12px rgba(201,123,139,0.5)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#fff',
                          fontWeight: 700,
                          fontSize: '11px',
                        }}
                      >
                        m
                      </div>
                      <div style={{ fontSize: '10px', color: 'var(--clr-accent)', marginTop: '2px', fontFamily: 'var(--font-mono)' }}>
                        {currentPos.toFixed(1)}m
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* Playback Controls */}
              <div className="flex items-center gap-3 mt-4 flex-wrap">
                <button
                  className={`btn ${isPlaying ? 'btn-secondary' : 'btn-primary'} btn-sm`}
                  onClick={() => setIsPlaying(!isPlaying)}
                >
                  {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                  <span>{isPlaying ? 'Pause' : 'Play Simulation'}</span>
                </button>

                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setIsPlaying(false);
                    setAnimTime(0);
                  }}
                >
                  <RotateCcw size={14} /> Reset
                </button>

                <input
                  type="range"
                  min="0"
                  max={Math.max(0.1, parseFloat(time) || 1)}
                  step="0.05"
                  value={animTime}
                  onChange={e => {
                    setIsPlaying(false);
                    setAnimTime(parseFloat(e.target.value));
                  }}
                  style={{ flex: 1 }}
                />
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid-3">
              <div className="result-panel">
                <div className="result-label">Displacement (s)</div>
                <div className="result-value text-accent">{kinematicsResult.displacement.toFixed(3)} m</div>
              </div>
              <div className="result-panel">
                <div className="result-label">Final Velocity (v)</div>
                <div className="result-value text-accent">{kinematicsResult.finalVelocity.toFixed(3)} m/s</div>
              </div>
              <div className="result-panel">
                <div className="result-label">Current Velocity</div>
                <div className="result-value text-accent">{currentVel.toFixed(3)} m/s</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PROJECTILE MOTION */}
      {tab === 'projectile' && (
        <div className="grid-2">
          {/* Controls */}
          <div className="card">
            <div className="card-header">
              <div className="card-icon" style={{ background: 'var(--clr-accent-subtle)', color: 'var(--clr-accent)' }}>
                <Activity size={20} />
              </div>
              <div>
                <div className="card-title">Trajectory Launch Parameters</div>
                <div className="card-description">2D ballistic flight under gravity</div>
              </div>
            </div>

            <div className="flex flex-col gap-4 mt-2">
              <div className="form-group">
                <div className="flex justify-between">
                  <label className="form-label">Initial Velocity v₀</label>
                  <span className="text-xs font-mono text-accent">{projV0} m/s</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="100"
                  className="form-input"
                  value={projV0}
                  onChange={e => setProjV0(e.target.value)}
                />
              </div>

              <div className="form-group">
                <div className="flex justify-between">
                  <label className="form-label">Launch Angle θ</label>
                  <span className="text-xs font-mono text-accent">{projAngle}°</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="90"
                  className="form-input"
                  value={projAngle}
                  onChange={e => setProjAngle(e.target.value)}
                />
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Initial Height h₀ (m)</label>
                  <input
                    type="number"
                    min="0"
                    className="form-input"
                    value={projH0}
                    onChange={e => setProjH0(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Gravity g (m/s²)</label>
                  <input
                    type="number"
                    step="0.01"
                    className="form-input"
                    value={projG}
                    onChange={e => setProjG(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex gap-2 flex-wrap">
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => { setProjV0('30'); setProjAngle('45'); setProjH0('0'); }}
                >
                  Max Range (45°)
                </button>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => { setProjV0('20'); setProjAngle('30'); setProjH0('10'); }}
                >
                  Cliff Launch
                </button>
              </div>

              <div className="result-panel mt-3">
                <div className="result-label">Equations of Motion</div>
                {projectileResult.equations.map((eq, i) => (
                  <div key={i} className="font-mono text-xs text-secondary my-1">
                    {eq}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Visual Canvas & Key Metrics */}
          <div className="flex flex-col gap-4">
            <div className="card">
              <div className="card-header">
                <div className="card-title text-sm">Parabolic Trajectory Plot</div>
                <div className="badge ml-auto" style={{ background: 'var(--clr-bg-hover)', fontFamily: 'var(--font-mono)' }}>
                  Pos: ({curProjX.toFixed(1)}m, {curProjY.toFixed(1)}m)
                </div>
              </div>

              {/* Trajectory Canvas SVG */}
              <div
                style={{
                  background: 'var(--clr-bg-primary)',
                  borderRadius: 'var(--radius-md)',
                  padding: '12px',
                  border: '1px solid var(--clr-border)',
                }}
              >
                <svg
                  viewBox="0 0 500 240"
                  style={{ width: '100%', height: '220px', overflow: 'visible' }}
                >
                  {/* Grid lines */}
                  <line x1="40" y1="210" x2="480" y2="210" stroke="var(--clr-border)" strokeWidth="2" />
                  <line x1="40" y1="20" x2="40" y2="210" stroke="var(--clr-border)" strokeWidth="2" />

                  {/* Render trajectory line */}
                  {(() => {
                    const maxX = Math.max(10, projectileResult.range);
                    const maxY = Math.max(5, projectileResult.maxHeight);
                    const scaleX = (val: number) => 40 + (val / maxX) * 430;
                    const scaleY = (val: number) => 210 - (val / maxY) * 180;

                    const points = projectileResult.xPoints.map((x, i) => {
                      const y = projectileResult.yPoints[i];
                      return `${scaleX(x)},${scaleY(y)}`;
                    }).join(' ');

                    return (
                      <>
                        <polyline
                          fill="none"
                          stroke="rgba(201, 123, 139, 0.4)"
                          strokeWidth="2"
                          strokeDasharray="4 4"
                          points={points}
                        />

                        {/* Animated projectile dot */}
                        <circle
                          cx={scaleX(curProjX)}
                          cy={scaleY(curProjY)}
                          r="6"
                          fill="var(--clr-accent)"
                          filter="drop-shadow(0 0 6px var(--clr-accent))"
                        />
                      </>
                    );
                  })()}

                  <text x="40" y="230" fill="var(--clr-text-muted)" fontSize="10">0m</text>
                  <text x="460" y="230" fill="var(--clr-text-muted)" fontSize="10">{projectileResult.range.toFixed(0)}m</text>
                  <text x="5" y="30" fill="var(--clr-text-muted)" fontSize="10">{projectileResult.maxHeight.toFixed(0)}m</text>
                </svg>
              </div>

              {/* Playback */}
              <div className="flex items-center gap-3 mt-4 flex-wrap">
                <button
                  className={`btn ${isProjPlaying ? 'btn-secondary' : 'btn-primary'} btn-sm`}
                  onClick={() => setIsProjPlaying(!isProjPlaying)}
                >
                  {isProjPlaying ? <Pause size={14} /> : <Play size={14} />}
                  <span>{isProjPlaying ? 'Pause' : 'Launch Projectile'}</span>
                </button>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setIsProjPlaying(false);
                    setProjAnimProgress(0);
                  }}
                >
                  <RotateCcw size={14} /> Reset
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={projAnimProgress}
                  onChange={e => {
                    setIsProjPlaying(false);
                    setProjAnimProgress(parseFloat(e.target.value));
                  }}
                  style={{ flex: 1 }}
                />
              </div>
            </div>

            {/* Metrics */}
            <div className="grid-3">
              <div className="result-panel">
                <div className="result-label">Horizontal Range (R)</div>
                <div className="result-value text-accent">{projectileResult.range.toFixed(2)} m</div>
              </div>
              <div className="result-panel">
                <div className="result-label">Max Height (H)</div>
                <div className="result-value text-accent">{projectileResult.maxHeight.toFixed(2)} m</div>
              </div>
              <div className="result-panel">
                <div className="result-label">Flight Time (T)</div>
                <div className="result-value text-accent">{projectileResult.flightTime.toFixed(2)} s</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FORCES & FREE BODY DIAGRAM */}
      {tab === 'forces' && (
        <div className="grid-2">
          {/* Inputs */}
          <div className="card">
            <div className="card-header">
              <div className="card-icon" style={{ background: 'var(--clr-accent-subtle)', color: 'var(--clr-accent)' }}>
                <ShieldCheck size={20} />
              </div>
              <div>
                <div className="card-title">Newton's Laws & Dynamics</div>
                <div className="card-description">Friction, normal force, and net acceleration</div>
              </div>
            </div>

            <div className="flex flex-col gap-4 mt-2">
              <div className="form-group">
                <label className="form-label">Mass m (kg)</label>
                <input
                  type="number"
                  min="0.1"
                  className="form-input"
                  value={mass}
                  onChange={e => setMass(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Applied Force F (N, to the right)</label>
                <input
                  type="number"
                  className="form-input"
                  value={appliedForce}
                  onChange={e => setAppliedForce(e.target.value)}
                />
              </div>

              <div className="form-group">
                <div className="flex justify-between">
                  <label className="form-label">Friction Coefficient μ</label>
                  <span className="text-xs font-mono text-accent">{frictionCoeff}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  className="form-input"
                  value={frictionCoeff}
                  onChange={e => setFrictionCoeff(e.target.value)}
                />
              </div>

              <div className="result-panel mt-2">
                <div className="result-label">Formulas & Derivation</div>
                {forceResult.equations.map((eq, i) => (
                  <div key={i} className="font-mono text-xs text-secondary my-1">
                    {eq}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* FBD Graphical Vector Display */}
          <div className="flex flex-col gap-4">
            <div className="card">
              <div className="card-title text-sm mb-4">Interactive Free-Body Diagram (FBD)</div>

              <div
                style={{
                  background: 'var(--clr-bg-primary)',
                  borderRadius: 'var(--radius-md)',
                  height: '240px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  border: '1px solid var(--clr-border)',
                }}
              >
                <svg viewBox="0 0 360 220" style={{ width: '100%', height: '100%' }}>
                  {/* Ground surface */}
                  <line x1="40" y1="150" x2="320" y2="150" stroke="var(--clr-text-muted)" strokeWidth="3" />
                  <line x1="30" y1="155" x2="50" y2="175" stroke="var(--clr-border)" strokeWidth="1" />
                  <line x1="90" y1="155" x2="110" y2="175" stroke="var(--clr-border)" strokeWidth="1" />
                  <line x1="150" y1="155" x2="170" y2="175" stroke="var(--clr-border)" strokeWidth="1" />
                  <line x1="210" y1="155" x2="230" y2="175" stroke="var(--clr-border)" strokeWidth="1" />
                  <line x1="270" y1="155" x2="290" y2="175" stroke="var(--clr-border)" strokeWidth="1" />

                  {/* Mass Block */}
                  <rect
                    x="140"
                    y="90"
                    width="80"
                    height="60"
                    rx="6"
                    fill="var(--clr-surface-raised)"
                    stroke="var(--clr-accent)"
                    strokeWidth="2"
                  />
                  <text x="180" y="125" textAnchor="middle" fill="var(--clr-text-primary)" fontSize="13" fontWeight="600">
                    {mass} kg
                  </text>

                  {/* Normal Force N (upwards) */}
                  <line x1="180" y1="90" x2="180" y2="35" stroke="var(--clr-info)" strokeWidth="3" markerEnd="url(#arrow-info)" />
                  <text x="190" y="45" fill="var(--clr-info)" fontSize="11" fontWeight="600">
                    N = {forceResult.normalForce.toFixed(1)} N
                  </text>

                  {/* Weight W (downwards) */}
                  <line x1="180" y1="150" x2="180" y2="205" stroke="var(--clr-warning)" strokeWidth="3" markerEnd="url(#arrow-warn)" />
                  <text x="190" y="200" fill="var(--clr-warning)" fontSize="11" fontWeight="600">
                    W = {forceResult.weight.toFixed(1)} N
                  </text>

                  {/* Applied Force F (rightwards) */}
                  {parseFloat(appliedForce) > 0 && (
                    <>
                      <line x1="220" y1="120" x2="295" y2="120" stroke="var(--clr-accent)" strokeWidth="3" markerEnd="url(#arrow-accent)" />
                      <text x="240" y="112" fill="var(--clr-accent)" fontSize="11" fontWeight="600">
                        F = {appliedForce} N
                      </text>
                    </>
                  )}

                  {/* Friction Force f (leftwards) */}
                  {forceResult.frictionForce > 0 && (
                    <>
                      <line x1="140" y1="145" x2="80" y2="145" stroke="var(--clr-error)" strokeWidth="3" markerEnd="url(#arrow-error)" />
                      <text x="70" y="140" fill="var(--clr-error)" fontSize="11" fontWeight="600">
                        f = {forceResult.frictionForce.toFixed(1)} N
                      </text>
                    </>
                  )}

                  {/* Arrow markers */}
                  <defs>
                    <marker id="arrow-info" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                      <path d="M0,0 L6,3 L0,6" fill="var(--clr-info)" />
                    </marker>
                    <marker id="arrow-warn" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                      <path d="M0,0 L6,3 L0,6" fill="var(--clr-warning)" />
                    </marker>
                    <marker id="arrow-accent" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                      <path d="M0,0 L6,3 L0,6" fill="var(--clr-accent)" />
                    </marker>
                    <marker id="arrow-error" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                      <path d="M0,0 L6,3 L0,6" fill="var(--clr-error)" />
                    </marker>
                  </defs>
                </svg>
              </div>
            </div>

            <div className="grid-2">
              <div className="result-panel">
                <div className="result-label">Net Force (F_net)</div>
                <div className="result-value text-accent">{forceResult.netForce.toFixed(2)} N</div>
              </div>
              <div className="result-panel">
                <div className="result-label">Net Acceleration (a)</div>
                <div className="result-value text-accent">{forceResult.acceleration.toFixed(2)} m/s²</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* WORK, ENERGY & POWER */}
      {tab === 'energy' && (
        <div className="grid-2">
          {/* Inputs */}
          <div className="card">
            <div className="card-header">
              <div className="card-icon" style={{ background: 'var(--clr-accent-subtle)', color: 'var(--clr-accent)' }}>
                <Gauge size={20} />
              </div>
              <div>
                <div className="card-title">Energy Engine</div>
                <div className="card-description">Kinetic, potential, work-energy theorem, and power</div>
              </div>
            </div>

            <div className="grid-2 gap-4 mt-2">
              <div className="form-group">
                <label className="form-label">Mass m (kg)</label>
                <input
                  type="number"
                  min="0"
                  className="form-input"
                  value={energyMass}
                  onChange={e => setEnergyMass(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Velocity v (m/s)</label>
                <input
                  type="number"
                  min="0"
                  className="form-input"
                  value={energyVel}
                  onChange={e => setEnergyVel(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Height h (m)</label>
                <input
                  type="number"
                  min="0"
                  className="form-input"
                  value={energyHeight}
                  onChange={e => setEnergyHeight(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Force F (N)</label>
                <input
                  type="number"
                  min="0"
                  className="form-input"
                  value={energyForceVal}
                  onChange={e => setEnergyForceVal(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Distance d (m)</label>
                <input
                  type="number"
                  min="0"
                  className="form-input"
                  value={energyDist}
                  onChange={e => setEnergyDist(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Time duration t (s)</label>
                <input
                  type="number"
                  min="0.1"
                  className="form-input"
                  value={energyTimeVal}
                  onChange={e => setEnergyTimeVal(e.target.value)}
                />
              </div>
            </div>

            <div className="result-panel mt-4">
              <div className="result-label">Energy Equations</div>
              {energyResult.equations.map((eq, i) => (
                <div key={i} className="font-mono text-xs text-secondary my-1">
                  {eq}
                </div>
              ))}
            </div>
          </div>

          {/* Results & Visual Breakdown */}
          <div className="flex flex-col gap-4">
            <div className="card">
              <div className="card-title text-sm mb-4">Mechanical Energy Breakdown</div>

              <div className="flex flex-col gap-3">
                {/* KE Bar */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-secondary">Kinetic Energy (KE)</span>
                    <span className="font-mono text-accent">{energyResult.kineticEnergy.toFixed(1)} J</span>
                  </div>
                  <div style={{ height: '8px', background: 'var(--clr-bg-primary)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${energyResult.totalEnergy > 0 ? (energyResult.kineticEnergy / energyResult.totalEnergy) * 100 : 0}%`,
                        height: '100%',
                        background: 'var(--clr-accent)',
                      }}
                    />
                  </div>
                </div>

                {/* PE Bar */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-secondary">Potential Energy (PE)</span>
                    <span className="font-mono text-info">{energyResult.potentialEnergy.toFixed(1)} J</span>
                  </div>
                  <div style={{ height: '8px', background: 'var(--clr-bg-primary)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${energyResult.totalEnergy > 0 ? (energyResult.potentialEnergy / energyResult.totalEnergy) * 100 : 0}%`,
                        height: '100%',
                        background: 'var(--clr-info)',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid-2">
              <div className="result-panel">
                <div className="result-label">Total Mechanical Energy</div>
                <div className="result-value text-accent">{energyResult.totalEnergy.toFixed(2)} J</div>
              </div>
              <div className="result-panel">
                <div className="result-label">Work Done (W = F·d)</div>
                <div className="result-value text-accent">{energyResult.work.toFixed(2)} J</div>
              </div>
              <div className="result-panel">
                <div className="result-label">Power (P = W/t)</div>
                <div className="result-value text-accent">{energyResult.power.toFixed(2)} W</div>
              </div>
              <div className="result-panel">
                <div className="result-label">Horsepower (hp)</div>
                <div className="result-value text-accent">{(energyResult.power / 745.7).toFixed(3)} hp</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
