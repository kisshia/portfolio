import type { Project } from "../config";

// Each project gets a drawn cover: fine line-work in the ink colour on a grey plate,
// so it follows light/dark mode. A real screenshot (project.image) replaces it.
const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.2, vectorEffect: "non-scaling-stroke" } as const;
const faint = { ...S, opacity: 0.35 };

function Capstone() {
  const pts = [40, 210, 80, 190, 120, 200, 160, 160, 200, 170, 240, 130];
  const line = pts.reduce((a, v, i) => a + (i % 2 ? `,${v} ` : `${i ? "L" : "M"}${v}`), "");
  return (
    <>
      <path d="M40 60v190h330" {...S} />
      {[100, 140, 180, 220].map((y) => (
        <path key={y} d={`M40 ${y}h330`} {...faint} strokeDasharray="2 4" />
      ))}
      <path d="M240 130 L280 110 L320 120 L360 90 L360 150 L320 165 L280 150 L240 130Z" fill="currentColor" opacity="0.1" />
      <path d={line} {...S} strokeWidth={1.8} />
      <path d="M240 130 L280 128 L320 140 L360 118" {...S} strokeDasharray="5 5" />
      <path d="M240 60v190" {...faint} />
      {[60, 110, 160, 210, 260, 310, 350].map((x, i) => (
        <rect key={x} x={x} y={250 - 12 - (i * 7) % 26} width="14" height={12 + (i * 7) % 26} fill="currentColor" opacity="0.22" transform="translate(0 30)" />
      ))}
    </>
  );
}

function ServEase() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${70 + i * 18} ${70 + i * 22})`} opacity={1 - (2 - i) * 0.3}>
          <rect width="200" height="96" {...S} fill="var(--plate)" />
          <circle cx="30" cy="32" r="14" {...S} />
          <path d="M56 26h90M56 40h60M18 70h70" {...S} />
          <rect x="132" y="62" width="52" height="18" {...S} />
        </g>
      ))}
      <g transform="translate(300 60)">
        {Array.from({ length: 20 }).map((_, k) => (
          <rect key={k} x={(k % 4) * 16} y={Math.floor(k / 4) * 16} width="12" height="12" {...faint} fill={k === 9 ? "currentColor" : "none"} />
        ))}
      </g>
    </>
  );
}

function Icssc() {
  return (
    <>
      <rect x="50" y="46" width="300" height="208" {...S} />
      <path d="M50 70h300" {...S} />
      {[62, 72, 82].map((x) => (
        <circle key={x} cx={x} cy="58" r="3" {...S} />
      ))}
      <path d="M70 92h40M250 92h80" {...S} />
      <rect x="70" y="108" width="260" height="62" fill="currentColor" opacity="0.1" />
      <path d="M86 130h120M86 146h80" {...S} strokeWidth={2} />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${70 + i * 90} 186)`}>
          <rect width="80" height="50" {...faint} />
          <path d="M10 14h50M10 26h36" {...S} />
        </g>
      ))}
    </>
  );
}

function Roaster() {
  const rows = [150, 90, 210, 60, 120, 40];
  return (
    <>
      <path d="M60 60h280" {...S} />
      {rows.map((w, i) => (
        <g key={i} transform={`translate(60 ${80 + i * 28})`}>
          <path d="M0 18h280" {...faint} />
          <path d="M0 6h70" {...S} opacity="0.6" />
          <rect x={110} y={2} width={w * 0.75} height="9" fill="currentColor" opacity={0.15 + (w / 210) * 0.6} />
        </g>
      ))}
      <text x="60" y="52" fontSize="11" fill="currentColor" fontFamily="var(--sans)" letterSpacing="1.5">
        TF·IDF
      </text>
    </>
  );
}

function CueReserve() {
  const pockets = [
    [70, 70], [200, 64], [330, 70], [70, 230], [200, 236], [330, 230],
  ];
  const balls: [number, number][] = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c <= r; c++) balls.push([250 + r * 13, 150 - r * 7.5 + c * 15]);
  return (
    <>
      <rect x="60" y="60" width="280" height="180" {...S} />
      <rect x="74" y="74" width="252" height="152" {...faint} />
      {pockets.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="8" fill="currentColor" opacity="0.8" />
      ))}
      {balls.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="6.5" {...S} fill={i % 3 === 0 ? "currentColor" : "none"} />
      ))}
      <circle cx="140" cy="150" r="6.5" {...S} />
      <path d="M40 186 L128 156" {...S} strokeWidth={2} />
      <path d="M140 150 L238 150" {...faint} strokeDasharray="3 5" />
    </>
  );
}

function Swift() {
  return (
    <>
      {[0, 1, 2, 3].map((k) => (
        <g key={k} transform={`translate(${56 + (k % 2) * 104} ${46 + Math.floor(k / 2) * 108})`}>
          <rect width="92" height="96" {...S} />
          <rect x="12" y="12" width="68" height="50" fill="currentColor" opacity={0.08 + k * 0.05} />
          <path d="M12 74h44M12 84h24" {...S} />
        </g>
      ))}
      <g transform="translate(286 92)">
        <path d="M0 40h70l-8 100H8Z" {...S} />
        <path d="M18 40v-12a17 17 0 0 1 34 0v12" {...S} />
      </g>
    </>
  );
}

function Network() {
  const hq = [[90, 110], [70, 190], [150, 210], [150, 90]];
  const br = [[310, 110], [330, 190], [250, 210]];
  return (
    <>
      <rect x="40" y="58" width="150" height="190" {...faint} strokeDasharray="3 5" />
      <rect x="226" y="72" width="140" height="176" {...faint} strokeDasharray="3 5" />
      <path d="M120 150 L280 150" {...S} strokeWidth={1.8} />
      {hq.map(([x, y], i) => (
        <path key={i} d={`M120 150 L${x} ${y}`} {...S} />
      ))}
      {br.map(([x, y], i) => (
        <path key={i} d={`M280 150 L${x} ${y}`} {...S} />
      ))}
      <rect x="108" y="138" width="24" height="24" fill="currentColor" />
      <rect x="268" y="138" width="24" height="24" fill="currentColor" />
      {[...hq, ...br].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="8" {...S} fill="var(--plate)" />
      ))}
      <text x="48" y="50" fontSize="11" fill="currentColor" fontFamily="var(--sans)" letterSpacing="1.5">HQ</text>
      <text x="234" y="64" fontSize="11" fill="currentColor" fontFamily="var(--sans)" letterSpacing="1.5">BRANCH</text>
    </>
  );
}

function Jollibee() {
  // items linked by association rules
  const items: [number, number, number][] = [[90, 90, 26], [200, 70, 20], [310, 100, 30], [130, 210, 22], [260, 205, 28], [200, 145, 16]];
  const links = [[0, 5], [1, 5], [2, 5], [3, 5], [4, 5], [0, 3], [2, 4]];
  return (
    <>
      {links.map(([a, b], i) => (
        <path key={i} d={`M${items[a][0]} ${items[a][1]}L${items[b][0]} ${items[b][1]}`} {...S} opacity={i < 5 ? 1 : 0.35} />
      ))}
      {items.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} {...S} fill={i === 5 ? "currentColor" : "var(--plate)"} />
      ))}
    </>
  );
}

const MOTIFS: Record<string, () => JSX.Element> = {
  jollibee: Jollibee,
  capstone: Capstone,
  servease: ServEase,
  icsscentral: Icssc,
  "lifestyle-roaster": Roaster,
  cuereserve: CueReserve,
  swiftco: Swift,
  network: Network,
};

/** Just the drawn motif, for small thumbnails (hero pins). */
export function MotifSvg({ slug, className }: { slug: string; className?: string }) {
  const Motif = MOTIFS[slug] ?? Icssc;
  return (
    <svg className={className} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <Motif />
    </svg>
  );
}

// `index` is accepted for callers but no longer shown (the "Fig." labels were removed)
export default function ProjectCover({ project, shot = 0 }: { project: Project; index?: number; shot?: number }) {
  const src = project.images[shot] ?? project.images[0];
  if (src) {
    return (
      <img
        className="cover"
        src={src}
        alt={`${project.title} screenshot`}
        loading="lazy"
        decoding="async"
        width={1280}
        height={800}
      />
    );
  }
  const Motif = MOTIFS[project.slug] ?? Icssc;
  return (
    <div className="cover cover--drawn" role="img" aria-label={`${project.title} cover illustration`}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <Motif />
      </svg>
    </div>
  );
}
