// A wireframe globe drawn in SVG. Rotation is pure CSS: each meridian is a
// half-ellipse squashed with scaleX(sin λ), and the keyframes sweep λ around
// the sphere. Staggered delays space the meridians evenly in longitude.
const R = 100;
export const MERIDIAN_COUNT = 12;
export const SPIN_SECONDS = 24;
const LATITUDES = [-60, -30, 0, 30, 60];

const rad = (deg) => (deg * Math.PI) / 180;

export default function Globe() {
  const meridians = Array.from({ length: MERIDIAN_COUNT }, (_, i) => {
    const fraction = i / MERIDIAN_COUNT;
    // Static pose (used when motion is reduced): longitude for this meridian.
    const lon = -90 + fraction * 360;
    return {
      key: i,
      style: {
        transform: `scaleX(${Math.sin(rad(lon)).toFixed(4)})`,
        opacity: lon < 90 ? 0.9 : 0.2,
        animationDelay: `${(-fraction * SPIN_SECONDS).toFixed(3)}s`,
      },
    };
  });

  return (
    <svg
      className="globe"
      viewBox="-115 -115 230 230"
      role="img"
      aria-label="Spinning globe"
      data-testid="globe"
    >
      <defs>
        <radialGradient id="globe-shade" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#f4f8ff" />
          <stop offset="100%" stopColor="#d9e5fb" />
        </radialGradient>
      </defs>
      <g transform="rotate(-23.4)">
        <circle r={R} fill="url(#globe-shade)" />
        <g className="parallels">
          {LATITUDES.map((lat) => {
            const y = -R * Math.sin(rad(lat));
            const half = R * Math.cos(rad(lat));
            return (
              <line
                key={lat}
                className="parallel"
                x1={-half}
                x2={half}
                y1={y}
                y2={y}
              />
            );
          })}
        </g>
        <g className="meridians">
          {meridians.map((m) => (
            <path
              key={m.key}
              className="meridian"
              d={`M 0 ${-R} A ${R} ${R} 0 0 1 0 ${R}`}
              style={m.style}
            />
          ))}
        </g>
        <circle r={R} className="outline" />
      </g>
    </svg>
  );
}
