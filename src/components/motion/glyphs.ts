/**
 * The line drawings behind the site's glowing 3D art (line-art.tsx). Each shape is a set of
 * polylines in a unit space (x and y from about -1 to 1, a little depth in z). A line can be thin
 * (text), normal, or bold, and can be painted in the accent colour.
 */
export type P = [number, number, number];
export type Line = { p: P[]; w?: number; accent?: boolean; dim?: boolean };
export type Shape = { lines: Line[]; round?: boolean };

const TAU = Math.PI * 2;

/** Splits each straight run into small steps, so a line can bend in 3D and draw itself in smoothly. */
function sub(p: P[], step = 0.04): P[] {
  const out: P[] = [p[0]];
  for (let i = 1; i < p.length; i++) {
    const [a, b] = [p[i - 1], p[i]];
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / step));
    for (let k = 1; k <= n; k++) out.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n, a[2] + ((b[2] - a[2]) * k) / n]);
  }
  return out;
}

const seg = (x0: number, y0: number, x1: number, y1: number, z = 0): P[] => sub([[x0, y0, z], [x1, y1, z]]);

function arc(cx: number, cy: number, r: number, a0 = 0, a1 = TAU, z = 0): P[] {
  const n = Math.max(8, Math.ceil((Math.abs(a1 - a0) * r) / 0.035));
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = a0 + ((a1 - a0) * i) / n;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r, z] as P;
  });
}

/** A rounded rectangle from its bottom-left corner. */
function rect(x: number, y: number, w: number, h: number, r = 0.06, z = 0): P[] {
  const c = (cx: number, cy: number, a0: number) => arc(cx, cy, r, a0, a0 + Math.PI / 2, z);
  return sub([
    ...c(x + w - r, y + r, -Math.PI / 2),
    ...c(x + w - r, y + h - r, 0),
    ...c(x + r, y + h - r, Math.PI / 2),
    ...c(x + r, y + r, Math.PI),
    [x + w - r, y, z],
  ]);
}

const check = (cx: number, cy: number, s: number, z = 0): P[] => sub([[cx - s, cy, z], [cx - s * 0.3, cy - s * 0.7, z], [cx + s, cy + s * 0.75, z]]);

/** Lines of text: a stack of rules of given lengths. */
function text(x: number, y: number, lengths: number[], gap = 0.11, z = 0): Line[] {
  return lengths.map((l, i) => ({ p: seg(x, y - i * gap, x + l, y - i * gap, z), w: 0.7, dim: true }));
}

const SHAPES = {
  /** The AI: a turning wireframe globe. */
  globe: (): Shape => {
    const lines: Line[] = [];
    for (const y of [-0.72, -0.38, 0, 0.38, 0.72]) {
      const r = Math.sqrt(1 - y * y);
      lines.push({ p: arc(0, 0, r).map(([x, z]) => [x, y, z] as P), accent: y === 0, w: y === 0 ? 1.3 : 0.9 });
    }
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI;
      lines.push({ p: arc(0, 0, 1).map(([u, v]) => [u * Math.cos(a), v, u * Math.sin(a)] as P), w: 0.9 });
    }
    return { lines, round: true };
  },

  /** A handbook, opened: two curved pages, a spine, a heading and text. */
  book: (): Shape => {
    const W = 0.82, H = 1.08, G = 0.025;
    const bend = (p: P[]) => p.map(([x, y]) => [x, y, -0.22 * Math.sin((Math.min(Math.abs(x), W) / W) * Math.PI * 0.5)] as P);
    const lines: Line[] = [
      { p: bend(rect(-W - G, -H / 2, W, H, 0.04)), w: 1.2 },
      { p: bend(rect(G, -H / 2, W, H, 0.04)), w: 1.2 },
      { p: seg(0, -H / 2 - 0.03, 0, H / 2 + 0.03), w: 1.4, accent: true },
    ];
    for (const side of [-1, 1]) {
      const x0 = side < 0 ? -W - G + 0.11 : G + 0.11;
      lines.push({ p: bend(seg(x0, 0.37, x0 + 0.34, 0.37)), w: 2.2, accent: side < 0 });
      const ls = side < 0 ? [0.58, 0.52, 0.6, 0.44, 0.56, 0.3] : [0.6, 0.48, 0.58, 0.55, 0.4, 0.5];
      for (const l of text(x0, 0.2, ls, 0.11)) lines.push({ ...l, p: bend(l.p) });
    }
    return { lines };
  },

  /** A course: five lesson cards fanned in a stack, the first three done. */
  cards: (): Shape => {
    const lines: Line[] = [];
    const W = 1.5, H = 0.3;
    for (let c = 0; c < 5; c++) {
      const y = 0.62 - c * 0.33 - H / 2, x = -W / 2 + (c - 2) * 0.05, z = (c - 2) * 0.08;
      lines.push({ p: rect(x, y, W, H, 0.06, z), w: 1.1 });
      lines.push({ p: arc(x + 0.17, y + H / 2, 0.075, 0, TAU, z), w: 1, accent: c < 3 });
      if (c < 3) lines.push({ p: check(x + 0.17, y + H / 2 + 0.005, 0.035, z), w: 1.1, accent: true });
      lines.push({ p: seg(x + 0.33, y + H / 2 + 0.04, x + 0.33 + 0.62 - c * 0.05, y + H / 2 + 0.04, z), w: 1.6 });
      lines.push({ p: seg(x + 0.33, y + H / 2 - 0.05, x + 0.33 + 0.36, y + H / 2 - 0.05, z), w: 0.7, dim: true });
    }
    return { lines };
  },

  /** The tutor: a question, an answer, and the page it came from. */
  chat: (): Shape => ({
    lines: [
      { p: sub([...rect(-0.15, 0.22, 1.05, 0.5, 0.1), [0.7, 0.22, 0], [0.82, 0.1, 0], [0.75, 0.22, 0]]), w: 1.2, accent: true },
      ...text(0.0, 0.55, [0.7, 0.45], 0.14),
      { p: sub([...rect(-0.9, -0.62, 1.3, 0.66, 0.1), [-0.75, -0.62, 0], [-0.86, -0.74, 0], [-0.8, -0.62, 0]]), w: 1.2 },
      ...text(-0.75, -0.14, [0.95, 0.8, 0.9], 0.13),
      { p: rect(-0.75, -0.55, 0.62, 0.16, 0.05), w: 0.9, accent: true },
      { p: rect(-0.7, -0.52, 0.08, 0.1, 0.01), w: 0.8, accent: true },
      { p: seg(-0.57, -0.47, -0.2, -0.47), w: 0.7, accent: true },
    ],
  }),

  /** The instructor's voice: a face and a waveform. */
  wave: (): Shape => {
    const lines: Line[] = [
      { p: arc(-0.58, 0, 0.3), w: 1.3, accent: true },
      { p: arc(-0.58, 0, 0.44, -0.9, 0.9), w: 0.8, dim: true },
      { p: arc(-0.58, 0, 0.56, -0.75, 0.75), w: 0.7, dim: true },
      { p: arc(-0.58, 0.07, 0.09), w: 1 },
      { p: arc(-0.58, -0.22, 0.17, 0.35, Math.PI - 0.35), w: 1 },
    ];
    const hs = [0.2, 0.45, 0.7, 0.4, 0.85, 0.55, 0.3, 0.65, 0.45, 0.25, 0.4, 0.18];
    hs.forEach((h, i) => {
      const x = 0.05 + i * 0.085;
      lines.push({ p: seg(x, -h / 2, x, h / 2), w: 2, accent: i % 3 === 1 });
    });
    return { lines };
  },

  /** Practice: a question with three answers, the right one ticked. */
  quiz: (): Shape => {
    const lines: Line[] = [{ p: rect(-0.85, -0.85, 1.7, 1.7, 0.1), w: 1.1 }, ...text(-0.65, 0.6, [1.1, 0.7], 0.13)];
    [0.12, -0.2, -0.52].forEach((y, i) => {
      const right = i === 1;
      lines.push({ p: rect(-0.65, y - 0.11, 1.3, 0.22, 0.07), w: right ? 1.3 : 0.9, accent: right });
      lines.push({ p: arc(-0.5, y, 0.05), w: 1, accent: right });
      lines.push({ p: seg(-0.36, y, -0.36 + (right ? 0.62 : 0.5 - i * 0.08), y), w: 0.8, dim: !right, accent: right });
    });
    lines.push({ p: check(0.46, -0.2, 0.06), w: 1.4, accent: true });
    return { lines };
  },

  /** Who's ready: people, each with a progress bar; the finished ones ticked. */
  progress: (): Shape => {
    const lines: Line[] = [];
    [0.6, 0.6, 0.2, 0.85].forEach((_, i) => {
      const y = 0.6 - i * 0.4, done = [1, 1, 0.45, 0.8][i];
      lines.push({ p: arc(-0.78, y, 0.12), w: 1.1 });
      lines.push({ p: rect(-0.55, y - 0.05, 1.2, 0.1, 0.05), w: 0.8, dim: true });
      lines.push({ p: seg(-0.52, y, -0.52 + 1.14 * done, y), w: 2.6, accent: done === 1 });
      if (done === 1) lines.push({ p: check(0.83, y, 0.06), w: 1.4, accent: true });
    });
    return { lines };
  },

  /** Your brand: a browser window with a logo, colours and a page. */
  brand: (): Shape => ({
    lines: [
      { p: rect(-0.95, -0.7, 1.9, 1.4, 0.08), w: 1.2 },
      { p: seg(-0.95, 0.5, 0.95, 0.5), w: 0.9 },
      ...[-0.85, -0.77, -0.69].map((x) => ({ p: arc(x, 0.6, 0.025), w: 0.9, dim: true })),
      { p: rect(-0.45, 0.56, 1.1, 0.08, 0.04), w: 0.7, dim: true },
      { p: arc(-0.65, 0.25, 0.12), w: 1.4, accent: true },
      { p: seg(-0.45, 0.28, 0.05, 0.28), w: 2 },
      { p: seg(-0.45, 0.18, -0.15, 0.18), w: 0.7, dim: true },
      { p: rect(-0.8, -0.55, 0.95, 0.55, 0.05), w: 1 },
      ...[0.4, 0.6, 0.8].map((x, i) => ({ p: arc(x, -0.1, 0.075), w: 1.2, accent: i === 0 })),
      ...text(0.3, -0.35, [0.5, 0.35], 0.11),
    ],
  }),

  /** Approval: a page of course, stamped. */
  approve: (): Shape => ({
    lines: [
      { p: sub([[-0.75, -0.9, 0], [-0.75, 0.9, 0], [0.25, 0.9, 0], [0.55, 0.6, 0], [0.55, -0.9, 0], [-0.75, -0.9, 0]]), w: 1.2 },
      { p: sub([[0.25, 0.9, 0], [0.25, 0.6, 0], [0.55, 0.6, 0]]), w: 0.9 },
      { p: seg(-0.55, 0.55, -0.05, 0.55), w: 2 },
      ...text(-0.55, 0.35, [0.85, 0.7, 0.8, 0.5, 0.75], 0.13),
      { p: arc(0.45, -0.45, 0.4, 0, TAU, 0.1), w: 1.6, accent: true },
      { p: arc(0.45, -0.45, 0.32, 0, TAU, 0.1), w: 0.8, accent: true },
      { p: check(0.45, -0.45, 0.14, 0.1), w: 2.2, accent: true },
    ],
  }),

  /** Single sign-on: a key. */
  key: (): Shape => ({
    lines: [
      { p: arc(-0.45, 0, 0.38), w: 1.4, accent: true },
      { p: arc(-0.45, 0, 0.13), w: 1 },
      { p: sub([[-0.07, 0.06, 0], [0.9, 0.06, 0], [0.9, -0.06, 0], [-0.07, -0.06, 0]]), w: 1.2 },
      { p: sub([[0.55, -0.06, 0], [0.55, -0.3, 0], [0.68, -0.3, 0], [0.68, -0.06, 0]]), w: 1.1 },
      { p: sub([[0.76, -0.06, 0], [0.76, -0.22, 0], [0.86, -0.22, 0], [0.86, -0.06, 0]]), w: 1.1 },
    ],
  }),

  /** Private: a padlock. */
  lock: (): Shape => ({
    lines: [
      { p: sub([[-0.38, 0.05, 0], ...arc(0, 0.35, 0.38, Math.PI, 0), [0.38, 0.05, 0]]), w: 1.4 },
      { p: rect(-0.62, -0.85, 1.24, 0.92, 0.12), w: 1.4, accent: true },
      { p: arc(0, -0.3, 0.1), w: 1.2 },
      { p: seg(0, -0.4, 0, -0.6), w: 1.6 },
    ],
  }),

  /** Roles: three people. */
  users: (): Shape => {
    const lines: Line[] = [];
    [[-0.55, -0.05, 0.8], [0.55, -0.05, 0.8], [0, 0.1, 1]].forEach(([x, y, s], i) => {
      lines.push({ p: arc(x, y + 0.32 * s, 0.2 * s), w: 1.2, accent: i === 2 });
      lines.push({ p: arc(x, y - 0.42 * s, 0.38 * s, 0.15, Math.PI - 0.15), w: 1.2, accent: i === 2 });
    });
    return { lines };
  },

  /** Our cloud or yours: a cloud over a container. */
  cloud: (): Shape => ({
    lines: [
      {
        p: sub([
          ...arc(-0.42, 0.18, 0.26, Math.PI / 2, Math.PI * 1.5),
          [0.5, -0.08, 0],
          ...arc(0.5, 0.18, 0.26, -Math.PI / 2, Math.PI / 2),
          ...arc(0.18, 0.48, 0.3, 0.1, Math.PI - 0.2),
          ...arc(-0.28, 0.42, 0.2, 0.5, Math.PI * 0.95),
        ]),
        w: 1.4,
      },
      { p: rect(-0.42, -0.85, 0.84, 0.5, 0.05), w: 1.3, accent: true },
      ...[-0.22, 0, 0.22].map((x) => ({ p: seg(x, -0.78, x, -0.42), w: 0.7, dim: true })),
      { p: seg(0, -0.3, 0, -0.1), w: 1, accent: true },
    ],
  }),
} satisfies Record<string, () => Shape>;

export type ShapeName = keyof typeof SHAPES;

const cache = new Map<ShapeName, Shape>();
export function shape(name: ShapeName): Shape {
  let s = cache.get(name);
  if (!s) cache.set(name, (s = SHAPES[name]()));
  return s;
}

/** n points spread evenly along a shape's lines, where its particles settle. */
export function samples(s: Shape, n: number, rand: () => number): P[] {
  const lens = s.lines.map((l) => {
    let d = 0;
    for (let i = 1; i < l.p.length; i++) d += Math.hypot(l.p[i][0] - l.p[i - 1][0], l.p[i][1] - l.p[i - 1][1], l.p[i][2] - l.p[i - 1][2]);
    return d;
  });
  const total = lens.reduce((a, b) => a + b, 0);
  const out: P[] = [];
  for (let k = 0; k < n; k++) {
    let d = ((k + rand()) / n) * total, li = 0;
    while (li < lens.length - 1 && d > lens[li]) d -= lens[li++];
    const p = s.lines[li].p;
    for (let i = 1; i < p.length; i++) {
      const L = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1], p[i][2] - p[i - 1][2]);
      if (d <= L || i === p.length - 1) {
        const t = L ? Math.min(1, d / L) : 0;
        out.push([p[i - 1][0] + (p[i][0] - p[i - 1][0]) * t, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t, p[i - 1][2] + (p[i][2] - p[i - 1][2]) * t]);
        break;
      }
      d -= L;
    }
  }
  return out;
}
