/**
 * Stand-in images, generated as inline SVG so no file is needed.
 * Each one keeps the width and height of the image it replaces, so the layout
 * stays the same once a real photo arrives.
 *
 * Photo and icon slots get an original "schoolbook" illustration: squared
 * notebook paper, one doodle in round-capped ink strokes, one crayon accent.
 * Logos, avatars, ratings and tiny slots stay plain paper boxes, because those
 * must be real (see DESIGN_RULES.md, "Honesty").
 *
 * `seed` picks the doodle: "<theme>-<n>", e.g. "podcast-3". Themes are the keys
 * of THEMES below. Without a seed, one is derived from the size and label.
 *
 * To use a real image, put the file in /public/images and swap the
 * placeholder(...) call (in src/content/site.ts or a subpage component) for its
 * path, e.g. "/images/portrait.webp".
 */

// Mirrors the tokens in src/styles/foundation.css. A data-URI SVG can't read
// CSS variables, so keep these in sync if the palette changes.
const C = {
  ink: "#1a1520",
  bg2: "#f4ece0",
  bg3: "#e9dfd1",
  bg4: "#ddd0bf",
  fg2: "#47414d",
  accents: ["#3ba6c9", "#e27a4e", "#e8b341", "#a78bdc"],
};

/** Doodles on a 100×100 grid. `a` is the filled accent shape, `i` the ink lines. */
const MOTIFS: Record<string, { a: string; i: string }> = {
  book: {
    a: "M50 30C40 24 26 24 16 28V74C26 70 40 70 50 76Z",
    i: "M50 30C40 24 26 24 16 28V74C26 70 40 70 50 76C60 70 74 70 84 74V28C74 24 60 24 50 30ZM50 30V76M24 38C30 36 36 36 42 38M24 47C30 45 36 45 42 47M58 38C64 36 70 36 76 38M58 47C64 45 70 45 76 47M58 56C64 54 70 54 76 56",
  },
  pencil: {
    a: "M28 70L66 32L76 42L38 80Z",
    i: "M28 70L66 32L76 42L38 80ZM28 70L20 88L38 80M24 79L29 84M60 38L70 48M66 32L72 26C75 23 79 23 82 26C85 29 85 33 82 36L76 42",
  },
  fraction: {
    a: "M50 50L50 20A30 30 0 1 1 20 50Z",
    i: "M50 20A30 30 0 1 1 49.9 20ZM50 20V80M20 50H80",
  },
  bulb: {
    a: "M50 18C34 18 26 30 26 42C26 52 32 58 38 64V70H62V64C68 58 74 52 74 42C74 30 66 18 50 18Z",
    i: "M50 18C34 18 26 30 26 42C26 52 32 58 38 64V70H62V64C68 58 74 52 74 42C74 30 66 18 50 18ZM40 78H60M43 85H57M50 4V9M20 12L24 16M80 12L76 16M8 42H13M87 42H92M44 52L50 58L56 52",
  },
  plane: {
    a: "M12 46L88 18L64 80L48 56Z",
    i: "M12 46L88 18L64 80L48 56ZM88 18L48 56L46 74L56 65M10 88C18 84 24 78 30 76",
  },
  setsquare: {
    a: "M16 84L16 28L72 84Z",
    i: "M16 84L16 28L72 84ZM28 72V54L46 72ZM56 14L66 4L94 32L84 42ZM64 22L68 18M72 30L76 26M80 38L84 34",
  },
  globe: {
    a: "M50 18A30 30 0 1 1 49.9 18Z",
    i: "M50 18A30 30 0 1 1 49.9 18ZM50 18C38 28 38 68 50 78C62 68 62 28 50 18ZM20 48H80M24 34H76M24 62H76M50 78V88M38 90H62",
  },
  books: {
    a: "M20 44H76V60H20Z",
    i: "M14 60H82V76H14ZM20 44H76V60H20ZM26 28H70V44H26ZM24 68H40M30 52H46M34 36H50",
  },
  clock: {
    a: "M50 24A28 28 0 1 1 49.9 24Z",
    i: "M50 24A28 28 0 1 1 49.9 24ZM50 52V36M50 52L62 60M34 18L24 28M66 18L76 28M32 76L26 84M68 76L74 84",
  },
  notebook: {
    a: "M28 16H80V86H28Z",
    i: "M28 16H80V86H28ZM20 26H32M20 40H32M20 54H32M20 68H32M40 34L46 40L56 28M40 54L46 60L56 48M62 34H72M62 54H72M40 74H72",
  },
  headphones: {
    a: "M14 56H30V82H14ZM70 56H86V82H70Z",
    i: "M14 56H30V82H14ZM70 56H86V82H70ZM20 56V50C20 30 34 16 50 16C66 16 80 30 80 50V56M40 46C44 42 56 42 60 46M44 54C47 52 53 52 56 54",
  },
  mic: {
    a: "M38 30C38 22 43 16 50 16C57 16 62 22 62 30V48C62 56 57 62 50 62C43 62 38 56 38 48Z",
    i: "M38 30C38 22 43 16 50 16C57 16 62 22 62 30V48C62 56 57 62 50 62C43 62 38 56 38 48ZM28 46C28 62 38 72 50 72C62 72 72 62 72 46M50 72V84M38 86H62M38 32H48M38 42H48",
  },
  screen: {
    a: "M44 36L64 48L44 60Z",
    i: "M14 22H86V74H14ZM44 36L64 48L44 60ZM40 86H60M50 74V86",
  },
  envelope: {
    a: "M14 28H86V76H14Z",
    i: "M14 28H86V76H14ZM14 28L50 56L86 28M14 76L40 50M86 76L60 50",
  },
  cap: {
    a: "M50 22L92 40L50 58L8 40Z",
    i: "M50 22L92 40L50 58L8 40ZM24 47V66C36 76 64 76 76 66V47M92 40V62M88 66H96",
  },
};

const THEMES: Record<string, string[]> = {
  learn: ["book", "pencil", "bulb", "notebook", "fraction", "plane", "globe", "setsquare", "books", "clock"],
  math: ["fraction", "setsquare", "pencil", "notebook", "bulb"],
  exam: ["cap", "notebook", "clock", "pencil", "books"],
  calm: ["plane", "bulb", "clock", "book"],
  podcast: ["headphones", "mic"],
  video: ["screen", "bulb", "fraction", "globe"],
  news: ["envelope", "plane"],
  book: ["book", "books"],
  shop: ["books", "notebook", "book", "fraction", "cap"],
  lesson: ["notebook", "fraction", "book", "globe", "setsquare", "bulb", "pencil", "clock"],
  desk: ["books", "bulb", "pencil", "plane"],
};

const PLAIN = /^(|Logo|WUJO KACPER.*|Awatary|Ocena)$/;

export function placeholder(width: number, height: number, label = "Tu Twoje zdjęcie", seed?: string): string {
  if (PLAIN.test(label) || width < 60 || height < 40) return plainBox(width, height, label);
  const [theme, n] = parseSeed(seed ?? `learn-${hash(`${width}x${height}${label}`)}`);
  const names = THEMES[theme] ?? THEMES.learn;
  const motif = MOTIFS[names[n % names.length]];
  const accent = C.accents[(n + theme.length) % C.accents.length];
  const icon = /ikona/i.test(label);
  const bg = icon ? C.bg3 : n % 2 ? C.bg3 : C.bg2;
  const min = Math.min(width, height);
  const size = min * (icon ? 0.72 : 0.5);
  const scale = size / 100;
  const x = (width - size) / 2;
  const y = (height - size) / 2;
  const cell = Math.max(14, Math.min(36, Math.round(min / 10)));
  const grid = icon
    ? ""
    : `<defs><pattern id='g' width='${cell}' height='${cell}' patternUnits='userSpaceOnUse'><path d='M${cell} 0V${cell}H0' fill='none' stroke='${C.bg4}' stroke-width='1'/></pattern></defs><rect width='100%' height='100%' fill='url(#g)'/>`;
  const marks = icon ? "" : decorations(width, height, min, n, accent);
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}' viewBox='0 0 ${width} ${height}'>` +
    `<rect width='100%' height='100%' fill='${bg}'/>${grid}${marks}` +
    `<g transform='translate(${r(x)} ${r(y)}) scale(${r(scale)})' stroke='${C.ink}' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'>` +
    `<path d='${motif.a}' fill='${accent}'/><path d='${motif.i}' fill='none'/></g></svg>`;
  return toDataUri(svg);
}

/** A small "+", a ring and a wave in the corners, like margin doodles. */
function decorations(w: number, h: number, min: number, n: number, accent: string) {
  const s = Math.max(6, min * 0.035);
  const sw = Math.max(1.5, min * 0.006);
  const spots = [
    [0.14, 0.2], [0.86, 0.24], [0.12, 0.8], [0.88, 0.78],
  ].map(([fx, fy]) => [fx * w, fy * h]);
  const k = n % 4;
  const [p1, p2, p3] = [spots[k], spots[(k + 1) % 4], spots[(k + 2) % 4]];
  const plus = `<path d='M${r(p1[0] - s)} ${r(p1[1])}H${r(p1[0] + s)}M${r(p1[0])} ${r(p1[1] - s)}V${r(p1[1] + s)}' stroke='${C.fg2}' stroke-width='${r(sw)}' stroke-linecap='round'/>`;
  const ring = `<circle cx='${r(p2[0])}' cy='${r(p2[1])}' r='${r(s)}' fill='none' stroke='${accent}' stroke-width='${r(sw * 1.4)}'/>`;
  const wv = s * 1.2;
  const wave = `<path d='M${r(p3[0] - wv * 2)} ${r(p3[1])}q${r(wv / 2)} ${r(-wv)} ${r(wv)} 0t${r(wv)} 0t${r(wv)} 0t${r(wv)} 0' fill='none' stroke='${C.fg2}' stroke-width='${r(sw)}' stroke-linecap='round'/>`;
  return plus + ring + wave;
}

function plainBox(width: number, height: number, label: string) {
  const fontSize = Math.round(Math.max(9, Math.min(24, Math.min(width, height) / 12)));
  const text = width < 60 || height < 24 ? "" : escapeXml(label);
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}' viewBox='0 0 ${width} ${height}'><rect width='100%' height='100%' fill='${C.bg4}'/><text x='50%' y='50%' fill='${C.fg2}' font-family='system-ui, sans-serif' font-size='${fontSize}' font-weight='500' text-anchor='middle' dominant-baseline='central'>${text}</text></svg>`;
  return toDataUri(svg);
}

function parseSeed(seed: string): [string, number] {
  const m = seed.match(/^([a-z]+)-(\d+)$/);
  return m ? [m[1], Number(m[2])] : ["learn", hash(seed)];
}

function hash(s: string) {
  let h = 0;
  for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h % 1000;
}

const r = (v: number) => Math.round(v * 10) / 10;

/** Minimal escaping keeps the data URI short; single quotes are used inside. */
function toDataUri(svg: string) {
  return `data:image/svg+xml,${svg.replace(/%/g, "%25").replace(/#/g, "%23").replace(/</g, "%3C").replace(/>/g, "%3E").replace(/"/g, "%22")}`;
}

function escapeXml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
