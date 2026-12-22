/**
 * A line of words that rise into place one after another (globals.css, "Words"). Inside a Reveal
 * they wait until it scrolls into view; with `now` they play as the page opens. `start` carries the
 * count on from an earlier line, and `className` paints every word (for the sunset gradients).
 */
export function Words({
  text,
  start = 0,
  className = "",
  now = false,
}: {
  text: string;
  start?: number;
  className?: string;
  now?: boolean;
}) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span key={i}>
          <span
            className={`word ${now ? "word-now" : ""} ${className}`}
            style={{ "--i": start + i } as React.CSSProperties}
          >
            {w}
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}
