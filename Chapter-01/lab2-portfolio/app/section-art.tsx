import type { ReactNode } from "react";

const MONO = "var(--font-geist-mono), ui-monospace, SFMono-Regular, monospace";

const CYAN = "#22d3ee";
const CYAN_BRIGHT = "#67e8f9";
const MUTED = "#5478a0";
const LINE = "#1c3556";

function Brackets({
  w,
  h,
  inset = 16,
  len = 40,
}: {
  w: number;
  h: number;
  inset?: number;
  len?: number;
}) {
  const x = inset;
  const y = inset;
  return (
    <g stroke={CYAN} strokeWidth={1.5} fill="none" opacity={0.9}>
      <path d={`M${x},${y + len} L${x},${y} L${x + len},${y}`} />
      <path d={`M${w - x - len},${y} L${w - x},${y} L${w - x},${y + len}`} />
      <path d={`M${x},${h - y - len} L${x},${h - y} L${x + len},${h - y}`} />
      <path
        d={`M${w - x - len},${h - y} L${w - x},${h - y} L${w - x},${h - y - len}`}
      />
    </g>
  );
}

function Label({
  x,
  y,
  children,
  anchor = "start",
  bright = false,
  size = 11,
}: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "end" | "middle";
  bright?: boolean;
  size?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={size}
      letterSpacing={1}
      fill={bright ? CYAN_BRIGHT : MUTED}
      style={{ fontFamily: MONO }}
    >
      {children}
    </text>
  );
}

function BaseBg({
  id,
  variant = "flat",
}: {
  id: string;
  variant?: "flat" | "horizon";
}) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
          {variant === "horizon" ? (
            <>
              <stop offset="0" stopColor="#0a1224" />
              <stop offset="0.34" stopColor="#0e1a36" />
              <stop offset="0.37" stopColor="#0a1224" />
              <stop offset="1" stopColor="#05080f" />
            </>
          ) : (
            <>
              <stop offset="0" stopColor="#0b1426" />
              <stop offset="1" stopColor="#060a14" />
            </>
          )}
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.5" cy="0.45" r="0.45">
          <stop offset="0" stopColor="#0e7490" stopOpacity={0.22} />
          <stop offset="1" stopColor="#0e7490" stopOpacity={0} />
        </radialGradient>
        <pattern
          id={`${id}-dots`}
          width="26"
          height="26"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1" cy="1" r="1" fill="#15263f" />
        </pattern>
      </defs>
      <rect width="880" height="320" fill={`url(#${id}-bg)`} />
      <rect width="880" height="320" fill={`url(#${id}-dots)`} opacity={0.45} />
      <rect width="880" height="320" fill={`url(#${id}-glow)`} />
    </>
  );
}

/* ───────────────────────── 01 · WHO I AM ─────────────────────────
   Minimalist dark portrait: facial-landmark wireframe inside a
   viewfinder, corner brackets + thin telemetry scan lines. */

const LM: Record<string, [number, number]> = {
  fh: [440, 108],
  lb: [414, 120],
  rb: [466, 120],
  leo: [408, 134],
  reo: [472, 134],
  lei: [425, 135],
  rei: [455, 135],
  nt: [440, 128],
  ntip: [440, 162],
  nl: [432, 158],
  nr: [448, 158],
  ml: [425, 174],
  mr: [455, 174],
  cl: [440, 172],
  jl: [396, 166],
  jr: [484, 166],
  ch: [440, 192],
};

const LINKS: [keyof typeof LM, keyof typeof LM][] = [
  ["fh", "lb"],
  ["fh", "rb"],
  ["lb", "leo"],
  ["rb", "reo"],
  ["leo", "lei"],
  ["reo", "rei"],
  ["lb", "lei"],
  ["rb", "rei"],
  ["lei", "nt"],
  ["rei", "nt"],
  ["nt", "ntip"],
  ["ntip", "nl"],
  ["ntip", "nr"],
  ["nl", "ml"],
  ["nr", "mr"],
  ["ml", "cl"],
  ["mr", "cl"],
  ["ml", "jl"],
  ["mr", "jr"],
  ["jl", "ch"],
  ["jr", "ch"],
  ["leo", "jl"],
  ["reo", "jr"],
];

export function WhoArt() {
  return (
    <svg
      viewBox="0 0 880 320"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="img"
    >
      <title>Who I Am — technological portrait</title>
      <BaseBg id="who" />
      <Brackets w={880} h={320} />

      {/* telemetry scan lines */}
      <g stroke={LINE} strokeWidth={1} opacity={0.55}>
        <line x1="0" y1="64" x2="880" y2="64" strokeDasharray="2 7" />
        <line x1="0" y1="240" x2="880" y2="240" strokeDasharray="2 7" />
        <line x1="0" y1="280" x2="880" y2="280" strokeDasharray="2 7" />
      </g>

      {/* right-side depth scale */}
      <g stroke="#2a5180" strokeWidth={1} opacity={0.6}>
        <line x1="824" y1="48" x2="824" y2="272" />
        {Array.from({ length: 12 }).map((_, i) => (
          <line
            key={i}
            x1="824"
            x2={i % 3 === 0 ? 836 : 830}
            y1={48 + i * 20}
            y2={48 + i * 20}
          />
        ))}
      </g>
      <Label x={848} y={56} size={9}>
        Z
      </Label>

      {/* active scan line through face */}
      <line
        x1="330"
        y1="150"
        x2="550"
        y2="150"
        stroke={CYAN}
        strokeWidth={1}
        opacity={0.8}
      />

      {/* shoulders */}
      <path
        d="M 360,300 L 360,235 C 360,208 398,196 440,196 C 482,196 520,208 520,235 L 520,300 Z"
        fill="#0d1830"
        stroke={LINE}
        strokeWidth={1.5}
      />

      {/* head silhouette */}
      <path
        d="M 440,72 C 402,72 372,98 370,138 C 370,172 396,192 440,196 C 484,192 510,172 510,138 C 508,98 478,72 440,72 Z"
        fill="#0a1224"
        stroke={CYAN}
        strokeWidth={1.5}
        opacity={0.92}
      />

      {/* facial-landmark mesh */}
      <g stroke="#2a5180" strokeWidth={1} opacity={0.7}>
        {LINKS.map(([a, b], i) => (
          <line
            key={i}
            x1={LM[a][0]}
            y1={LM[a][1]}
            x2={LM[b][0]}
            y2={LM[b][1]}
          />
        ))}
      </g>
      <g fill={CYAN}>
        {(Object.keys(LM) as (keyof typeof LM)[]).map((k) => {
          const key = ["lei", "rei", "ntip", "cl"].includes(k as string);
          return (
            <circle
              key={k}
              cx={LM[k][0]}
              cy={LM[k][1]}
              r={key ? 3 : 2.1}
              fill={key ? CYAN_BRIGHT : CYAN}
            />
          );
        })}
      </g>

      {/* face detection box */}
      <g stroke={CYAN} strokeWidth={1.5} fill="none">
        <path d="M386,114 L386,104 L398,104" />
        <path d="M482,104 L494,104 L494,114" />
        <path d="M386,190 L386,200 L398,200" />
        <path d="M482,200 L494,200 L494,190" />
      </g>
      <Label x={386} y={98} bright size={10}>
        face  0.99
      </Label>

      {/* HUD labels */}
      <Label x={28} y={32} bright>
        SUBJECT // F.KARLI
      </Label>
      <Label x={852} y={32} anchor="end">
        ID:01
      </Label>
      <Label x={28} y={300} size={10}>
        CAM 01 · LIVE
      </Label>
      <g>
        <circle cx={812} cy={297} r={3} fill={CYAN} />
        <Label x={852} y={300} anchor="end" bright size={10}>
          REC
        </Label>
      </g>
      <Label x={440} y={300} anchor="middle" size={9}>
        pts:68 · 68 landmarks tracked
      </Label>
    </svg>
  );
}

/* ───────────────────────── 02 · MY SKILLS ─────────────────────────
   Bounding boxes + neural-net nodes + segmentation-mask contours,
   YOLO/OpenCLIP computer-vision aesthetic. */

const LAYERS = [
  { x: 70, ys: [90, 130, 170, 210, 250] },
  { x: 140, ys: [80, 120, 160, 200, 240] },
  { x: 210, ys: [95, 145, 195, 245] },
  { x: 280, ys: [120, 170, 220] },
];

export function SkillsArt() {
  const links: { x1: number; y1: number; x2: number; y2: number; hi: boolean }[] =
    [];
  for (let i = 0; i < LAYERS.length - 1; i++) {
    const A = LAYERS[i];
    const B = LAYERS[i + 1];
    for (const ya of A.ys)
      for (const yb of B.ys)
        links.push({
          x1: A.x,
          y1: ya,
          x2: B.x,
          y2: yb,
          hi: Math.abs(ya - yb) < 28,
        });
  }

  const blobs = [
    "M 430,120 C 410,138 415,175 442,188 C 472,202 510,196 522,176 C 534,156 528,128 508,116 C 484,102 450,102 430,120 Z",
    "M 600,135 C 580,155 585,200 612,214 C 645,228 688,218 698,194 C 708,170 694,140 670,126 C 640,112 616,116 600,135 Z",
  ];

  return (
    <svg
      viewBox="0 0 880 320"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="img"
    >
      <title>My Skills — detection, segmentation & neural net</title>
      <BaseBg id="skills" />
      <Brackets w={880} h={320} />

      <g stroke={LINE} strokeWidth={1} opacity={0.4}>
        <line x1="0" y1="60" x2="880" y2="60" strokeDasharray="2 7" />
        <line x1="0" y1="260" x2="880" y2="260" strokeDasharray="2 7" />
      </g>

      {/* segmentation mask contours */}
      <g fill={CYAN} fillOpacity={0.06} stroke={CYAN} strokeWidth={1.2}>
        {blobs.map((d, i) => (
          <path key={i} d={d} strokeDasharray="5 4" opacity={0.9} />
        ))}
      </g>
      <Label x={452} y={112} size={9}>
        mask
      </Label>
      <Label x={622} y={128} size={9}>
        mask
      </Label>

      {/* neural net connections */}
      <g>
        {links.map((l, i) => (
          <line
            key={i}
            x1={l.x1}
            y1={l.y1}
            x2={l.x2}
            y2={l.y2}
            stroke={l.hi ? CYAN : LINE}
            strokeWidth={l.hi ? 1 : 0.8}
            opacity={l.hi ? 0.55 : 0.35}
          />
        ))}
      </g>

      {/* pipeline connectors → detection head */}
      <g stroke={CYAN} strokeWidth={1} opacity={0.5}>
        <line x1="280" y1="120" x2="410" y2="140" />
        <line x1="280" y1="170" x2="410" y2="170" />
        <line x1="280" y1="220" x2="580" y2="180" />
      </g>

      {/* neural net nodes */}
      <g>
        {LAYERS.map((L, li) =>
          L.ys.map((y, ni) => (
            <circle
              key={`${li}-${ni}`}
              cx={L.x}
              cy={y}
              r={li === LAYERS.length - 1 ? 5 : 4}
              fill={li === LAYERS.length - 1 ? CYAN : "#0a1224"}
              stroke={CYAN}
              strokeWidth={1.5}
            />
          ))
        )}
      </g>

      {/* bounding boxes */}
      <Box x={410} y={95} w={130} h={120} conf="0.96" cls="person" />
      <Box x={580} y={120} w={140} h={120} conf="0.88" cls="lane" />

      {/* feature-map glyph */}
      <g>
        {Array.from({ length: 9 }).map((_, i) => {
          const cx = 768 + (i % 3) * 26;
          const cy = 120 + Math.floor(i / 3) * 26;
          return (
            <rect
              key={i}
              x={cx}
              y={cy}
              width={20}
              height={20}
              fill={CYAN}
              fillOpacity={0.12 + ((i * 7) % 5) * 0.08}
              stroke={CYAN}
              strokeWidth={0.8}
              opacity={0.8}
            />
          );
        })}
      </g>
      <Label x={768} y={108} size={9}>
        feat
      </Label>

      {/* labels */}
      <Label x={70} y={48} size={9}>
        BACKBONE
      </Label>
      <Label x={210} y={48} size={9}>
        NECK
      </Label>
      <Label x={280} y={48} size={9}>
        HEAD
      </Label>
      <Label x={28} y={32} bright>
        SKILLS // CV STACK
      </Label>
      <Label x={852} y={32} anchor="end">
        02
      </Label>
      <Label x={28} y={300} size={10}>
        YOLO · OpenCLIP · FAISS
      </Label>
      <Label x={852} y={300} anchor="end" size={10}>
        SEG + DET
      </Label>
    </svg>
  );
}

function Box({
  x,
  y,
  w,
  h,
  conf,
  cls,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  conf: string;
  cls: string;
}) {
  const L = 14;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill={CYAN}
        fillOpacity={0.04}
        stroke={CYAN}
        strokeWidth={1.5}
      />
      <g stroke={CYAN_BRIGHT} strokeWidth={2} fill="none">
        <path d={`M${x},${y + L} L${x},${y} L${x + L},${y}`} />
        <path d={`M${x + w - L},${y} L${x + w},${y} L${x + w},${y + L}`} />
        <path d={`M${x},${y + h - L} L${x},${y + h} L${x + L},${y + h}`} />
        <path
          d={`M${x + w - L},${y + h} L${x + w},${y + h} L${x + w},${y + h - L}`}
        />
      </g>
      <Label x={x} y={y - 6} bright size={10}>
        {cls} {conf}
      </Label>
    </g>
  );
}

/* ───────────────────────── 03 · MY FUTURE GOAL ─────────────────────────
   Perspective lane lines converging on the horizon, HUD distance
   markers, an open forward trajectory rising beyond the vanishing point. */

const VP: [number, number] = [440, 118];

const RUNGS = [130, 150, 175, 210, 250, 290];

function roadX(y: number): [number, number] {
  const t = (290 - y) / (290 - VP[1]);
  const left = VP[0] + (230 - VP[0]) * t;
  const right = VP[0] + (650 - VP[0]) * t;
  return [left, right];
}

export function GoalArt() {
  return (
    <svg
      viewBox="0 0 880 320"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="img"
    >
      <title>My Future Goal — lane lines to the horizon</title>
      <BaseBg id="goal" variant="horizon" />
      <Brackets w={880} h={320} />

      {/* sky dots */}
      <g fill="#2a5180" opacity={0.7}>
        {[
          [120, 50],
          [200, 78],
          [300, 40],
          [610, 64],
          [720, 44],
          [780, 86],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={1.2} />
        ))}
      </g>

      {/* vanishing glow */}
      <circle cx={VP[0]} cy={VP[1]} r={70} fill={CYAN} opacity={0.14} />
      <circle cx={VP[0]} cy={VP[1]} r={3} fill={CYAN_BRIGHT} />

      {/* horizon */}
      <line
        x1="16"
        y1={VP[1]}
        x2="864"
        y2={VP[1]}
        stroke={CYAN}
        strokeWidth={1}
        opacity={0.4}
      />

      {/* road boundaries */}
      <g stroke={CYAN} strokeWidth={1.6} fill="none">
        <line x1={VP[0]} y1={VP[1]} x2={230} y2={300} />
        <line x1={VP[0]} y1={VP[1]} x2={650} y2={300} />
      </g>
      {/* faint shoulders */}
      <g stroke={LINE} strokeWidth={1} opacity={0.7}>
        <line x1={VP[0]} y1={VP[1]} x2={150} y2={300} />
        <line x1={VP[0]} y1={VP[1]} x2={730} y2={300} />
      </g>
      {/* center dashed lane */}
      <line
        x1={VP[0]}
        y1={VP[1] + 4}
        x2={VP[0]}
        y2={300}
        stroke={CYAN}
        strokeWidth={1.4}
        strokeDasharray="10 10"
        opacity={0.85}
      />

      {/* perspective rungs */}
      <g stroke={CYAN} strokeWidth={1}>
        {RUNGS.map((y, i) => {
          const [l, r] = roadX(y);
          return (
            <line
              key={y}
              x1={l}
              y1={y}
              x2={r}
              y2={y}
              opacity={0.18 + i * 0.1}
            />
          );
        })}
      </g>

      {/* distance markers */}
      {[
        { y: 150, t: "100m" },
        { y: 175, t: "50m" },
        { y: 210, t: "20m" },
        { y: 250, t: "10m" },
      ].map((m) => {
        const [, r] = roadX(m.y);
        return (
          <Label key={m.t} x={r + 10} y={m.y + 3} size={9}>
            {m.t}
          </Label>
        );
      })}

      {/* forward trajectory → open future */}
      <g>
        <path
          d={`M${VP[0]},${VP[1]} C 470,80 470,48 452,24`}
          stroke={CYAN_BRIGHT}
          strokeWidth={1.8}
          fill="none"
          opacity={0.95}
        />
        <path
          d="M452,24 L446,34 M452,24 L460,32"
          stroke={CYAN_BRIGHT}
          strokeWidth={1.8}
          fill="none"
        />
      </g>

      {/* HUD labels */}
      <Label x={28} y={32} bright>
        FUTURE // LANE
      </Label>
      <Label x={852} y={32} anchor="end">
        03
      </Label>
      <Label x={28} y={300} size={10}>
        UFLD · ResNet-18
      </Label>
      <Label x={852} y={300} anchor="end" size={10} bright>
        F1 0.956 · 600+ FPS
      </Label>
      <Label x={460} y={18} size={9} bright>
        → goal
      </Label>
    </svg>
  );
}
