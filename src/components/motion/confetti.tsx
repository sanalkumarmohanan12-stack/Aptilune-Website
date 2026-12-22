import s from "./confetti.module.css";

const PIECES = Array.from({ length: 36 }, (_, i) => i);

/**
 * A burst of coral, gold, mint and teal confetti that plays once, when it is put on the page (give
 * it a new key to play it again). It fills its nearest positioned parent and never blocks clicks.
 */
export function Confetti() {
  return (
    <div className={s.confetti} aria-hidden="true">
      {PIECES.map((i) => (
        <i
          key={i}
          style={
            {
              "--a": `${(i * 137.5) % 360}deg`,
              "--d": `${7 + ((i * 7) % 9)}rem`,
              "--s": `${0.5 + ((i * 3) % 5) * 0.12}`,
              "--t": `${(i % 6) * 0.03}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
