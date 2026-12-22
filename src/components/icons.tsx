/** Line icons, drawn on a 24 by 24 grid in the current text colour. */
const PATHS = {
  play: "M8 5.5v13l11-6.5-11-6.5Z",
  cursor: "M5 3l14 6.2-6 1.8-1.8 6L5 3Zm8 8 6 6",
  chat: "M4 5h16v10H9l-5 4V5Zm4 4h8m-8 3h5",
  instructor:
    "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8c.8-3.5 3.6-5.5 7-5.5s6.2 2 7 5.5M17.5 4.5l1-1m.5 3.5h1.5",
  mic: "M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Zm-6 9a6 6 0 0 0 12 0m-6 6v3",
  sparkles:
    "M10 3c.6 3.6 2.4 5.4 6 6-3.6.6-5.4 2.4-6 6-.6-3.6-2.4-5.4-6-6 3.6-.6 5.4-2.4 6-6Zm8 10c.3 1.8 1.2 2.7 3 3-1.8.3-2.7 1.2-3 3-.3-1.8-1.2-2.7-3-3 1.8-.3 2.7-1.2 3-3Z",
  check: "M4 12.5l5 5L20 6.5",
  chart: "M4 20V4m0 16h16M8 16v-4m4 4V8m4 8v-6",
  key: "M15 9a4 4 0 1 1-3.9 4.9L4 21v-3h2v-2h2l1.6-1.6M16 8.5h.01",
  lock: "M6 11h12v9H6v-9Zm2 0V8a4 4 0 0 1 8 0v3m-4 4v2",
  users:
    "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6 9c.6-3.2 3-5 6-5s5.4 1.8 6 5m1-9a3 3 0 1 0-1-5.8M18 15c1.7.6 2.7 2.2 3 5",
  cloud: "M7 18a4 4 0 0 1-.6-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9H7Z",
  shield: "M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6l8-3Zm-3.5 9 2.5 2.5 4.5-5",
  screen: "M3 5h18v11H3V5Zm6 15h6m-3-4v4m-4-9.5 2.5 2.5L15 8",
  rocket:
    "M14 4c3-1 5-1 6 0 1 1 1 3 0 6l-6 6-4-4 4-8Zm-4 8-4 1-2 3 4 1m5-1-1 4-3 2-1-4m8-8.5h.01",
  handshake:
    "M3 12l4-4 3 1 3-3 3 2 5 4m-18 0 7 7 2-2m9-5-6 6-3-3m-2-6 4 4",
  cap: "M2 9l10-5 10 5-10 5L2 9Zm4 2v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5m4-2v6",
  building: "M4 21V5l8-3v19m0-13h8v13M2 21h20M7 8h2m-2 4h2m-2 4h2m6-4h2m-2 4h2",
  book: "M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1V5Zm8 1v14",
  arrow: "M5 12h14m-6-6 6 6-6 6",
  volume: "M11 5 6 9H3v6h3l5 4V5Zm4.5 3.5a5 5 0 0 1 0 7m3-10a9 9 0 0 1 0 13",
  moon: "M20 16A9 9 0 0 1 8 4a9 9 0 1 0 12 12Z",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6 6 18",
  plus: "M12 5v14M5 12h14",
  star: "M12 3c.9 5.4 3.6 8.1 9 9-5.4.9-8.1 3.6-9 9-.9-5.4-3.6-8.1-9-9 5.4-.9 8.1-3.6 9-9Z",
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, className = "size-6" }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
