/** Posiciones en % alrededor de la entrada: x, y, tamaño (px), retraso (s). */
const SPARKLES: [number, number, number, number][] = [
  [4, 10, 16, 0], [95, 7, 20, 0.9], [1, 34, 12, 1.7], [98, 30, 14, 0.4],
  [6, 58, 18, 2.2], [96, 55, 12, 1.3], [2, 82, 14, 0.7], [97, 80, 18, 1.9],
  [24, 1, 12, 2.6], [74, 0, 14, 1.1], [18, 97, 14, 1.5], [80, 98, 16, 0.2],
  [50, 101, 11, 2.4], [52, -2, 11, 3],
];

export function GoldenSparkles() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {SPARKLES.map(([x, y, size, delay]) => (
        <svg
          key={`${x}-${y}`}
          viewBox="0 0 24 24"
          className="golden-sparkle"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            width: size,
            height: size,
            animationDelay: `${delay}s`,
          }}
        >
          <path
            d="M12 0c1 7.5 4.5 11 12 12-7.5 1-11 4.5-12 12-1-7.5-4.5-11-12-12 7.5-1 11-4.5 12-12Z"
            fill="#D9A441"
          />
        </svg>
      ))}
    </div>
  );
}
