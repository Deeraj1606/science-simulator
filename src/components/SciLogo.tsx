interface SciLogoProps {
  size?: number;
  className?: string;
  withGlow?: boolean;
}

export default function SciLogo({ size = 32, className = '', withGlow = true }: SciLogoProps) {
  return (
    <div
      className={`sci-logo-wrapper ${className}`}
      style={{
        width: size,
        height: size,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        flexShrink: 0,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          filter: withGlow ? 'drop-shadow(0 0 8px rgba(201, 123, 139, 0.45))' : 'none',
          transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.3s ease',
        }}
        className="sci-logo-svg"
      >
        <defs>
          <linearGradient id="logo-sci-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e28d9d" />
            <stop offset="50%" stopColor="#c97b8b" />
            <stop offset="100%" stopColor="#7b5585" />
          </linearGradient>
          <linearGradient id="logo-orb-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5bc9c0" />
            <stop offset="100%" stopColor="#7b9ec9" />
          </linearGradient>
        </defs>

        {/* Outer squircle frame */}
        <rect width="64" height="64" rx="16" fill="url(#logo-sci-grad)" fillOpacity="0.15" />
        <rect
          width="62"
          height="62"
          x="1"
          y="1"
          rx="15"
          fill="none"
          stroke="url(#logo-sci-grad)"
          strokeWidth="1.5"
          strokeOpacity="0.4"
        />

        {/* Orbit ring 1 */}
        <ellipse
          cx="32"
          cy="32"
          rx="22"
          ry="8.5"
          fill="none"
          stroke="url(#logo-sci-grad)"
          strokeWidth="2.2"
          transform="rotate(-30 32 32)"
        />

        {/* Orbit ring 2 */}
        <ellipse
          cx="32"
          cy="32"
          rx="22"
          ry="8.5"
          fill="none"
          stroke="url(#logo-orb-grad)"
          strokeWidth="2.2"
          transform="rotate(30 32 32)"
        />

        {/* Orbit ring 3 */}
        <ellipse
          cx="32"
          cy="32"
          rx="23"
          ry="8.5"
          fill="none"
          stroke="rgba(255, 255, 255, 0.3)"
          strokeWidth="1.5"
          transform="rotate(90 32 32)"
          strokeDasharray="4 3"
        />

        {/* Central Core */}
        <circle cx="32" cy="32" r="6" fill="url(#logo-sci-grad)" />
        <circle cx="32" cy="32" r="2.5" fill="#ffffff" />

        {/* Orbital nodes */}
        <circle cx="49" cy="22" r="2.8" fill="#5bc9c0" />
        <circle cx="15" cy="42" r="2.4" fill="#c97b8b" />
        <circle cx="32" cy="9" r="2" fill="#ffffff" />
      </svg>
    </div>
  );
}
