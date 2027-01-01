import { useId, type ReactNode } from "react";

/** Flat roof drawings, one per service. Also stand in for projects without photos. */
export type ArtKind = "new-roof" | "re-roof" | "restoration" | "gutters" | "repairs" | "inspections";

const SLUG_ART: Record<string, ArtKind> = {
  "new-roof": "new-roof",
  "re-roof": "re-roof",
  "roof-restoration": "restoration",
  gutters: "gutters",
  repairs: "repairs",
  inspections: "inspections",
};

const ICON_ART: Record<string, ArtKind> = {
  roof: "new-roof",
  gutter: "gutters",
  repair: "repairs",
  inspection: "inspections",
  maintenance: "restoration",
  emergency: "repairs",
};

const CATEGORY_ART: Record<string, ArtKind[]> = {
  roofing: ["new-roof", "re-roof", "restoration"],
  gutters: ["gutters"],
  repairs: ["repairs", "inspections"],
};

export function artForService(slug: string, icon?: string): ArtKind {
  return SLUG_ART[slug] ?? (icon ? ICON_ART[icon] : undefined) ?? "new-roof";
}

export function artForCategory(category: string, index = 0): ArtKind {
  const options = CATEGORY_ART[category] ?? CATEGORY_ART.roofing;
  return options[index % options.length];
}

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** Corrugated sheet: light crest, mid face and dark valley on every rib. */
function Ribs({ x = 0, y = 0, w = 400, h = 300, pitch = 20, tone }: { x?: number; y?: number; w?: number; h?: number; pitch?: number; tone: [string, string, string] }) {
  return (
    <>
      <rect x={x} y={y} width={w} height={h} fill={tone[1]} />
      {range(Math.ceil(w / pitch)).map((i) => (
        <g key={i}>
          <rect x={x + i * pitch} y={y} width={pitch * 0.28} height={h} fill={tone[0]} />
          <rect x={x + i * pitch + pitch * 0.72} y={y} width={pitch * 0.28} height={h} fill={tone[2]} />
        </g>
      ))}
    </>
  );
}

const tilePath = (x: number, y: number, w: number, h: number) =>
  `M${x} ${y}h${w}v${h - 12}q0 12-12 12h${-(w - 24)}q-12 0-12-12z`;

/** Overlapping tiles, laid eave to ridge so each course covers the one below. */
function Tiles({ tones, shade, w = 50, h = 42, skip }: { tones: string[]; shade: string; w?: number; h?: number; skip?: [number, number] }) {
  const rows = Math.ceil(300 / h) + 1;
  const cols = Math.ceil(400 / w) + 2;
  return (
    <>
      <rect width="400" height="300" fill={shade} />
      {range(rows).reverse().map((r) =>
        range(cols).map((c) => {
          if (skip && skip[0] === r && skip[1] === c) return null;
          const x = c * w - (r % 2 ? w / 2 : 0) - w / 2;
          const y = r * h - 14;
          return (
            <g key={`${r}-${c}`}>
              <path d={tilePath(x + 1, y + 5, w - 2, h + 12)} fill={shade} />
              <path d={tilePath(x + 1, y, w - 2, h + 12)} fill={tones[(r * 3 + c * 5) % tones.length]} />
            </g>
          );
        })
      )}
    </>
  );
}

const STEEL: [string, string, string] = ["#a9b4bb", "#8c989f", "#6d7980"];
const DARK: [string, string, string] = ["#4a5259", "#363c42", "#25292d"];
const TERRACOTTA = ["#c0623f", "#b55837", "#c96c47"];
const TERRA_SHADE = "#7f3a22";

const HIP = "130,70 420,70 420,222 14,222";

function House({ sky, children }: { sky: string; children: ReactNode }) {
  const id = useId();
  return (
    <>
      <rect width="400" height="300" fill={sky} />
      <rect x="62" y="236" width="340" height="70" fill="#f6f7f7" />
      <rect x="62" y="236" width="340" height="16" fill="#c9d0d4" />
      <clipPath id={id}><polygon points={HIP} /></clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <polygon points="122,64 420,64 420,76 117,76" fill="#16181b" />
      <polygon points="130,70 14,222 30,222 140,76" fill="#16181b" />
      <rect x="4" y="220" width="400" height="18" fill="#fff" />
      <rect x="4" y="233" width="400" height="5" fill="#aab4ba" />
    </>
  );
}

const ART: Record<ArtKind, () => ReactNode> = {
  "new-roof": () => (
    <>
      <House sky="#c6d5de"><Ribs tone={STEEL} /></House>
      {/* the last sheet going on */}
      <polygon points="262,78 342,78 342,222 262,222" fill="#4b555c" />
      <g transform="translate(-6 -22)">
        <Ribs x={262} y={70} w={80} h={158} tone={["#ffd257", "#ffbc00", "#d99c00"]} />
      </g>
    </>
  ),
  "re-roof": () => {
    return (
      <House sky="#ffbc00">
        <Tiles tones={TERRACOTTA} shade={TERRA_SHADE} w={40} h={30} />
        <rect x="222" y="0" width="200" height="300" fill="#16181b" opacity=".35" />
        <Ribs x={230} w={180} tone={DARK} />
      </House>
    );
  },
  restoration: () => <Restoration />,
  gutters: () => (
    <>
      <rect width="400" height="300" fill="#c6d5de" />
      <rect x="0" y="120" width="330" height="180" fill="#f6f7f7" />
      <rect x="0" y="120" width="330" height="46" fill="#c2cbd0" />
      <Ribs h={84} w={360} pitch={24} tone={DARK} />
      <path d="M0 84H372V112q0 26-26 26H0z" fill="#ffbc00" />
      <path d="M0 84H372V94H0z" fill="#ffd980" />
      <path d="M0 126H362q-7 12-16 12H0z" fill="#d99c00" />
      <rect x="262" y="138" width="40" height="170" fill="#ffbc00" />
      <rect x="262" y="138" width="10" height="170" fill="#ffd980" />
      <rect x="292" y="138" width="10" height="170" fill="#d99c00" />
      <rect x="254" y="196" width="56" height="14" fill="#16181b" />
      <rect x="302" y="146" width="12" height="154" fill="#16181b" opacity=".12" />
    </>
  ),
  repairs: () => (
    <>
      <Tiles tones={TERRACOTTA} shade={TERRA_SHADE} w={80} h={66} skip={[2, 3]} />
      <path d="M200 130h80v68h-80z" fill="#2c1209" />
      <g transform="rotate(-14 190 130)">
        <path d={tilePath(150, 92, 84, 90)} fill="#3d1a0e" opacity=".5" />
        <path d={tilePath(140, 74, 84, 90)} fill="#ffbc00" />
        <path d="M140 74h11v90q-11-1-11-12z" fill="#ffd980" />
      </g>
    </>
  ),
  inspections: () => <Inspection />,
};

function Restoration() {
  const id = useId();
  return (
    <>
      <Tiles tones={["#b3aaa1", "#a79d93", "#bdb5ac"]} shade="#7d746b" w={64} h={50} />
      <clipPath id={id}><polygon points="0,0 262,0 262,300 0,300" /></clipPath>
      <g clipPath={`url(#${id})`}>
        <Tiles tones={["#434b52", "#3a4147", "#4c555c"]} shade="#1d2124" w={64} h={50} />
      </g>
      {/* roller */}
      <g>
        <rect x="250" y="86" width="44" height="140" rx="6" fill="#16181b" opacity=".25" />
        <rect x="240" y="76" width="44" height="140" rx="6" fill="#ffbc00" />
        <rect x="240" y="76" width="12" height="140" rx="6" fill="#ffd980" />
        <path d="M262 76V58H330V146H420" fill="none" stroke="#16181b" strokeWidth="9" />
        <rect x="346" y="134" width="70" height="24" rx="4" fill="#16181b" />
      </g>
    </>
  );
}

function Inspection() {
  const id = useId();
  return (
    <>
      <Ribs tone={STEEL} pitch={25} />
      {[60, 210].map((y) => range(8).map((i) => (
        <circle key={`${y}-${i}`} cx={i * 50 + 12} cy={y} r="4" fill="#3a4147" />
      )))}
      <path d="M258 196 352 290" stroke="#16181b" strokeWidth="30" strokeLinecap="round" />
      <circle cx="190" cy="130" r="98" fill="#16181b" />
      <clipPath id={id}><circle cx="190" cy="130" r="84" /></clipPath>
      <g clipPath={`url(#${id})`}>
        <Ribs tone={["#ffd257", "#ffbc00", "#d99c00"]} pitch={62} />
        <circle cx="196" cy="134" r="24" fill="#7a4a12" opacity=".55" />
        <circle cx="190" cy="128" r="20" fill="#3a4147" />
        <path d="M178 128h24M190 116v24" stroke="#a9b4bb" strokeWidth="6" />
      </g>
    </>
  );
}

export default function ServiceArt({ kind, className = "" }: { kind: ArtKind; className?: string }) {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      {ART[kind]()}
    </svg>
  );
}
