/**
 * Small technical illustrations for the "What I specialize in" tiles.
 * Each is a 120×72 SVG drawn in the accent palette; decorative only.
 */

const A = "#5eead4";
const DIM = "rgb(255 255 255 / 0.14)";
const FAINT = "rgb(255 255 255 / 0.06)";

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 120 72" aria-hidden className="h-[72px] w-[120px]" fill="none">
      {children}
    </svg>
  );
}

/** Layered service stack: routes → services → data. */
export function BackendGlyph() {
  return (
    <Frame>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${14 + i * 6} ${10 + i * 18})`}>
          <rect width={80} height={14} rx={4} fill={i === 0 ? "rgb(94 234 212 / 0.12)" : FAINT} stroke={i === 0 ? A : DIM} />
          <circle cx={8} cy={7} r={2} fill={i === 0 ? A : DIM} />
          <rect x={14} y={5.5} width={i === 0 ? 34 : 26 + i * 8} height={3} rx={1.5} fill={DIM} />
        </g>
      ))}
    </Frame>
  );
}

/** Module graph with one highlighted dependency path. */
export function SystemDesignGlyph() {
  const nodes = [
    [20, 36],
    [52, 16],
    [52, 56],
    [86, 26],
    [100, 54],
  ] as const;
  const links = [
    [0, 1, true],
    [0, 2, false],
    [1, 3, true],
    [2, 4, false],
    [3, 4, true],
    [1, 2, false],
  ] as const;
  return (
    <Frame>
      {links.map(([a, b, hot], i) => (
        <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={hot ? A : DIM} strokeOpacity={hot ? 0.7 : 1} strokeWidth={1.2} />
      ))}
      {nodes.map(([x, y], i) => (
        <rect key={i} x={x - 7} y={y - 7} width={14} height={14} rx={4} fill="#16191f" stroke={i === 0 || i === 3 ? A : DIM} />
      ))}
    </Frame>
  );
}

/** Request / response exchange. */
export function ApiGlyph() {
  return (
    <Frame>
      <rect x={8} y={14} width={30} height={44} rx={6} fill={FAINT} stroke={DIM} />
      <rect x={82} y={14} width={30} height={44} rx={6} fill="rgb(94 234 212 / 0.08)" stroke={A} strokeOpacity={0.6} />
      <path d="M42 28h34" stroke={A} strokeWidth={1.2} markerEnd="url(#arr)" />
      <path d="M78 44H44" stroke={DIM} strokeWidth={1.2} strokeDasharray="3 3" />
      <text x={46} y={24} fontSize={7} fill={A} className="font-mono">
        POST
      </text>
      <text x={50} y={54} fontSize={7} fill="#8b929d" className="font-mono">
        200
      </text>
      <defs>
        <marker id="arr" viewBox="0 0 6 6" refX={5} refY={3} markerWidth={6} markerHeight={6} orient="auto">
          <path d="M0 0L6 3L0 6z" fill={A} />
        </marker>
      </defs>
    </Frame>
  );
}

/** A hub connecting to external platforms. */
export function IntegrationsGlyph() {
  const spokes = [
    [18, 14],
    [102, 14],
    [18, 58],
    [102, 58],
  ] as const;
  return (
    <Frame>
      {spokes.map(([x, y], i) => (
        <g key={i}>
          <line x1={60} y1={36} x2={x} y2={y} stroke={i < 2 ? A : DIM} strokeOpacity={i < 2 ? 0.6 : 1} strokeDasharray={i < 2 ? undefined : "3 3"} />
          <rect x={x - 9} y={y - 7} width={18} height={14} rx={3} fill="#16191f" stroke={DIM} />
        </g>
      ))}
      <circle cx={60} cy={36} r={11} fill="rgb(94 234 212 / 0.12)" stroke={A} />
      <circle cx={60} cy={36} r={3} fill={A} />
    </Frame>
  );
}

/** A clock face with a job timeline: scheduled work. */
export function AutomationGlyph() {
  return (
    <Frame>
      <circle cx={28} cy={36} r={18} fill={FAINT} stroke={A} strokeOpacity={0.7} />
      <path d="M28 24v12l8 5" stroke={A} strokeWidth={1.4} strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={56 + i * 15} y={i % 2 ? 40 : 28} width={11} height={8} rx={2} fill={i === 1 ? "rgb(245 184 74 / 0.25)" : FAINT} stroke={i === 1 ? "#f5b84a" : DIM} />
      ))}
      <line x1={54} y1={54} x2={116} y2={54} stroke={DIM} />
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1={56 + i * 15} y1={52} x2={56 + i * 15} y2={56} stroke={DIM} />
      ))}
    </Frame>
  );
}

/** Points in embedding space with a query and its nearest neighbours. */
export function AiGlyph() {
  const pts = [
    [22, 20],
    [34, 50],
    [48, 30],
    [70, 18],
    [78, 46],
    [94, 30],
    [102, 56],
    [58, 58],
  ] as const;
  const q = [74, 32] as const;
  const near = [3, 4, 5];
  return (
    <Frame>
      <circle cx={q[0]} cy={q[1]} r={20} stroke={A} strokeOpacity={0.35} strokeDasharray="3 3" />
      {near.map((i) => (
        <line key={i} x1={q[0]} y1={q[1]} x2={pts[i][0]} y2={pts[i][1]} stroke={A} strokeOpacity={0.5} />
      ))}
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.6} fill={near.includes(i) ? A : "rgb(255 255 255 / 0.3)"} />
      ))}
      <rect x={q[0] - 4} y={q[1] - 4} width={8} height={8} rx={1.5} fill="#f5b84a" transform={`rotate(45 ${q[0]} ${q[1]})`} />
    </Frame>
  );
}
