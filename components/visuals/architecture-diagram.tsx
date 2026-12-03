/**
 * Hero illustration: the shape of the systems I build — a client talking to an
 * API layer, domain services behind it, and the stores/integrations they use.
 * Pure SVG, no images. Packets travel along edges (hidden with reduced motion).
 */

type Node = { x: number; y: number; w: number; h: number; label: string; sub: string; tone?: "accent" | "amber" };

const W = 116;
const H = 48;
const cols = [20, 152, 284, 416];

const client: Node = { x: 190, y: 18, w: 180, h: 46, label: "Web & Admin Clients", sub: "Next.js · React · HBS" };
const gateway: Node = { x: 160, y: 108, w: 240, h: 54, label: "API Layer", sub: "Express · FastAPI · REST", tone: "accent" };

const services: Node[] = [
  { x: cols[0], y: 214, w: W, h: H, label: "Auth & Admin", sub: "roles · sessions" },
  { x: cols[1], y: 214, w: W, h: H, label: "CRM & Leads", sub: "forms · inventory" },
  { x: cols[2], y: 214, w: W, h: H, label: "Sync Worker", sub: "cron */15", tone: "amber" },
  { x: cols[3], y: 214, w: W, h: H, label: "RAG Service", sub: "embed · retrieve" },
];

const stores: Node[] = [
  { x: cols[0], y: 324, w: W, h: H, label: "MongoDB", sub: "documents" },
  { x: cols[1], y: 324, w: W, h: H, label: "Redis", sub: "cache · queue" },
  { x: cols[2], y: 324, w: W, h: H, label: "ChromaDB", sub: "vectors · 384-d" },
  { x: cols[3], y: 324, w: W, h: H, label: "External APIs", sub: "Shopify · OpenAI" },
];

const cx = (n: Node) => n.x + n.w / 2;
const top = (n: Node) => n.y;
const bottom = (n: Node) => n.y + n.h;

function curve(x1: number, y1: number, x2: number, y2: number) {
  const my = (y1 + y2) / 2;
  return `M${x1} ${y1} C${x1} ${my}, ${x2} ${my}, ${x2} ${y2}`;
}

const edges: { d: string; hot?: boolean; dur: number }[] = [
  { d: curve(cx(client), bottom(client), cx(gateway), top(gateway)), hot: true, dur: 2.2 },
  ...services.map((s, i) => ({ d: curve(cx(gateway), bottom(gateway), cx(s), top(s)), hot: i === 2 || i === 3, dur: 2.6 + i * 0.3 })),
  { d: curve(cx(services[0]), bottom(services[0]), cx(stores[0]), top(stores[0])), dur: 2.4 },
  { d: curve(cx(services[1]), bottom(services[1]), cx(stores[0]), top(stores[0])), dur: 2.8 },
  { d: curve(cx(services[1]), bottom(services[1]), cx(stores[1]), top(stores[1])), dur: 3.1 },
  { d: curve(cx(services[2]), bottom(services[2]), cx(stores[1]), top(stores[1])), hot: true, dur: 2.5 },
  { d: curve(cx(services[2]), bottom(services[2]), cx(stores[3]), top(stores[3])), hot: true, dur: 2.9 },
  { d: curve(cx(services[3]), bottom(services[3]), cx(stores[2]), top(stores[2])), hot: true, dur: 2.3 },
  { d: curve(cx(services[3]), bottom(services[3]), cx(stores[3]), top(stores[3])), dur: 3.3 },
];

function NodeBox({ n }: { n: Node }) {
  const stroke = n.tone === "accent" ? "rgb(94 234 212 / 0.55)" : n.tone === "amber" ? "rgb(245 184 74 / 0.45)" : "rgb(255 255 255 / 0.12)";
  const dot = n.tone === "amber" ? "#f5b84a" : "#5eead4";
  return (
    <g>
      <rect x={n.x} y={n.y} width={n.w} height={n.h} rx={10} fill="#111318" stroke={stroke} />
      {n.tone === "accent" ? <rect x={n.x} y={n.y} width={n.w} height={n.h} rx={10} fill="url(#accent-glow)" /> : null}
      <circle cx={n.x + 14} cy={n.y + n.h / 2 - 7} r={2.5} fill={dot} opacity={n.tone ? 1 : 0.6} />
      <text x={n.x + 24} y={n.y + n.h / 2 - 3} fill="#e8eaed" fontSize={12} fontWeight={500}>
        {n.label}
      </text>
      <text x={n.x + 14} y={n.y + n.h / 2 + 13} fill="#8b929d" fontSize={9.5} className="font-mono">
        {n.sub}
      </text>
    </g>
  );
}

export function ArchitectureDiagram({ className }: { className?: string }) {
  return (
    <figure className={className}>
      <svg
        viewBox="0 0 552 440"
        role="img"
        aria-labelledby="arch-title arch-desc"
        className="h-auto w-full font-sans"
      >
        <title id="arch-title">Backend system architecture</title>
        <desc id="arch-desc">
          Web and admin clients call an API layer built with Express and FastAPI. Behind it sit auth, CRM, a scheduled sync
          worker and a RAG service, backed by MongoDB, Redis, ChromaDB and external APIs such as Shopify and OpenAI.
        </desc>
        <defs>
          <radialGradient id="accent-glow" cx="50%" cy="0%" r="90%">
            <stop offset="0%" stopColor="rgb(94 234 212 / 0.16)" />
            <stop offset="100%" stopColor="rgb(94 234 212 / 0)" />
          </radialGradient>
          <linearGradient id="edge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgb(94 234 212 / 0.55)" />
            <stop offset="100%" stopColor="rgb(94 234 212 / 0.12)" />
          </linearGradient>
        </defs>

        {/* Edges */}
        <g fill="none">
          {edges.map((e, i) => (
            <path key={i} d={e.d} stroke={e.hot ? "url(#edge)" : "rgb(255 255 255 / 0.1)"} strokeWidth={1.2} strokeDasharray={e.hot ? undefined : "3 5"} />
          ))}
        </g>

        {/* Packets */}
        <g className="motion-reduce:hidden">
          {edges
            .filter((e) => e.hot)
            .map((e, i) => (
              <circle key={i} r={2.6} fill="#5eead4" opacity={0}>
                <animateMotion dur={`${e.dur}s`} repeatCount="indefinite" path={e.d} begin={`${i * 0.35}s`} />
                <animate attributeName="opacity" values="0;1;1;0" dur={`${e.dur}s`} repeatCount="indefinite" begin={`${i * 0.35}s`} />
              </circle>
            ))}
        </g>

        <NodeBox n={client} />
        <NodeBox n={gateway} />
        {services.map((n) => (
          <NodeBox key={n.label} n={n} />
        ))}
        {stores.map((n) => (
          <NodeBox key={n.label} n={n} />
        ))}

        {/* Status strip */}
        <g className="font-mono" fontSize={10}>
          <rect x={20} y={396} width={512} height={30} rx={8} fill="rgb(255 255 255 / 0.025)" stroke="rgb(255 255 255 / 0.07)" />
          <circle cx={36} cy={411} r={3} fill="#5eead4" className="motion-safe:animate-pulse-soft" />
          <text x={46} y={414.5} fill="#9aa1ac">
            services healthy
          </text>
          <text x={168} y={414.5} fill="#5b626c">
            │
          </text>
          <text x={184} y={414.5} fill="#9aa1ac">
            sync: products ↻ every 15 min
          </text>
          <text x={384} y={414.5} fill="#5b626c">
            │
          </text>
          <text x={400} y={414.5} fill="#9aa1ac">
            top-k=5 · cosine
          </text>
        </g>
      </svg>
    </figure>
  );
}
