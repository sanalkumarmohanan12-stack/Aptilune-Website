/**
 * A field of small stars, some of them twinkling, behind the animated scenes. The stars are placed
 * by a seeded generator, so the server and the browser draw the same sky.
 */
function stars(count: number, seed: number) {
  let a = seed;
  const next = () => {
    // mulberry32: integer arithmetic only, so every JavaScript engine gets the same numbers.
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return Array.from({ length: count }, () => ({
    x: Math.round(next() * 1600) / 10,
    y: Math.round(next() * 1000) / 10,
    r: Math.round((next() * 0.35 + 0.12) * 100) / 100,
    o: Math.round((next() * 0.55 + 0.2) * 100) / 100,
    twinkle: next() > 0.72,
    delay: Math.round(next() * 40) / 10,
  }));
}

/** `size` scales the stars: smaller for wide sections, where the sky is stretched further. */
export function NightSky({
  count = 70,
  seed = 7,
  size = 1,
  className = "",
}: {
  count?: number;
  seed?: number;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 160 100"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 size-full ${className}`}
    >
      {stars(count, seed).map((s, i) => (
        <circle
          key={i}
          cx={s.x}
          cy={s.y}
          r={Math.round(s.r * size * 100) / 100}
          fill="#f3f0fc"
          opacity={s.o}
          className={s.twinkle ? "twinkle" : undefined}
          style={s.twinkle ? { animationDelay: `${s.delay}s` } : undefined}
        />
      ))}
    </svg>
  );
}
