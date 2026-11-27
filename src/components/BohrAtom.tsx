import { useMemo } from 'react';

interface BohrAtomProps {
  atomicNumber: number;
  symbol: string;
  color: string;
  electronConfig: string;
}

const SUP: Record<string, number> = {
  '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9,
  '¹⁰': 10, '¹¹': 11, '¹²': 12, '¹³': 13, '¹⁴': 14
};

const CORES: Record<string, number[]> = {
  '[He]': [2],
  '[Ne]': [2, 8],
  '[Ar]': [2, 8, 8],
  '[Kr]': [2, 8, 18, 8],
  '[Xe]': [2, 8, 18, 18, 8],
  '[Rn]': [2, 8, 18, 32, 18, 8]
};

const SHELL_NAMES = ['K', 'L', 'M', 'N', 'O', 'P', 'Q'];

export default function BohrAtom({ atomicNumber, symbol, color, electronConfig }: BohrAtomProps) {
  const shells = useMemo(() => {
    const counts = [0, 0, 0, 0, 0, 0, 0];
    for (const [core, vals] of Object.entries(CORES)) {
      if (electronConfig.includes(core)) {
        vals.forEach((v, i) => { counts[i] = v; });
        break;
      }
    }
    const regex = /(\d)[spdf](¹[⁰¹²³⁴]|¹|²|³|⁴|⁵|⁶|⁷|⁸|⁹|\d+)/g;
    let match;
    while ((match = regex.exec(electronConfig)) !== null) {
      const n = parseInt(match[1]) - 1;
      const val = SUP[match[2]] || parseInt(match[2]) || 0;
      counts[n] = (counts[n] || 0) + val;
    }
    // Trim trailing zeros
    const lastNonZero = counts.reduce((acc, val, i) => val > 0 ? i : acc, 0);
    return counts.slice(0, Math.max(1, lastNonZero + 1));
  }, [electronConfig]);

  const numShells = shells.length;
  const maxRadius = 68;
  const minRadius = 24;
  const step = numShells > 1 ? (maxRadius - minRadius) / (numShells - 1) : 0;

  return (
    <div className="bohr-atom-wrapper flex flex-col items-center">
      {/* SVG Canvas for Concentric Shells */}
      <svg
        viewBox="0 0 160 160"
        style={{ width: '130px', height: '130px', overflow: 'visible' }}
      >
        <defs>
          <filter id="bohr-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Nucleus */}
        <circle cx="80" cy="80" r="14" fill="#200e1c" stroke={color} strokeWidth="2" filter="url(#bohr-glow)" />
        <circle cx="80" cy="80" r="12" fill={color} fillOpacity="0.25" />
        <text
          x="80"
          y="84"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="11"
          fontWeight="800"
          fontFamily="var(--font-sans)"
        >
          {symbol}
        </text>

        {/* Orbital Shell Rings & Electrons */}
        {shells.map((count, shellIdx) => {
          const r = numShells === 1 ? 38 : minRadius + shellIdx * step;
          // Calculate electron positions
          const electrons = Array.from({ length: count }, (_, eIdx) => {
            const angle = (2 * Math.PI * eIdx) / count - Math.PI / 2;
            const ex = 80 + r * Math.cos(angle);
            const ey = 80 + r * Math.sin(angle);
            return { ex, ey };
          });

          return (
            <g key={shellIdx}>
              {/* Orbital Ring */}
              <circle
                cx="80"
                cy="80"
                r={r}
                fill="none"
                stroke="rgba(216, 125, 146, 0.25)"
                strokeWidth="1.2"
                strokeDasharray={shellIdx === numShells - 1 ? '3 2' : 'none'}
              />

              {/* Electron nodes on this ring */}
              {electrons.map((pos, eIdx) => (
                <circle
                  key={eIdx}
                  cx={pos.ex}
                  cy={pos.ey}
                  r="2.2"
                  fill={shellIdx === numShells - 1 ? color : '#e28d9d'}
                  filter="url(#bohr-glow)"
                />
              ))}
            </g>
          );
        })}
      </svg>

      {/* Shell Breakdown Badges */}
      <div className="flex flex-wrap items-center justify-center gap-1 mt-1">
        {shells.map((count, i) => (
          <span
            key={i}
            className="bohr-shell-pill"
            style={{
              borderColor: i === numShells - 1 ? color : 'rgba(216, 125, 146, 0.25)',
              color: i === numShells - 1 ? color : 'var(--clr-text-secondary)',
              background: i === numShells - 1 ? `${color}20` : 'rgba(0, 0, 0, 0.3)',
            }}
            title={`${SHELL_NAMES[i]} shell (n=${i + 1}): ${count} electrons`}
          >
            {SHELL_NAMES[i]}:{count}
          </span>
        ))}
      </div>
      <span className="text-xs font-mono mt-1" style={{ color: 'var(--clr-text-muted)', fontSize: '10px' }}>
        Total: {atomicNumber} e⁻ ({shells[shells.length - 1]} valence)
      </span>
    </div>
  );
}
