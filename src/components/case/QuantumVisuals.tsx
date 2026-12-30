import { Fragment, useState, type ComponentType } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ChevronRight } from "lucide-react";
import { cx } from "../ui";
import { Figure, tone, type Tone } from "./primitives";

function FlowRow({ steps, accent }: { steps: string[]; accent?: boolean }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-2 gap-y-2.5">
      {steps.map((s, i) => (
        <Fragment key={s}>
          <li
            className={cx(
              "rounded-xl border px-3.5 py-2 text-sm",
              accent
                ? i === steps.length - 1
                  ? "border-transparent bg-[linear-gradient(110deg,var(--accent),var(--accent-2))] font-semibold text-white"
                  : "border-accent/30 bg-accent/[0.08] text-fg"
                : "border-line bg-surface text-muted",
            )}
          >
            {s}
          </li>
          {i < steps.length - 1 && (
            <ChevronRight
              className={cx("size-4 shrink-0", accent ? "text-accent" : "text-subtle")}
              aria-hidden
            />
          )}
        </Fragment>
      ))}
    </ol>
  );
}

export function QiCompare() {
  return (
    <Figure>
      <div className="space-y-6 p-5 sm:p-8">
        <div>
          <p className="eyebrow mb-3">Typical LLM assistant</p>
          <FlowRow steps={["Question", "Most probable answer"]} />
        </div>
        <div className="h-px bg-line" />
        <div>
          <p className="eyebrow mb-3 text-accent">Proposed architecture</p>
          <FlowRow
            accent
            steps={[
              "Question",
              "Multiple reasoning paths",
              "Context evaluation",
              "Optimization",
              "Best answer",
            ]}
          />
        </div>
      </div>
    </Figure>
  );
}

/* ---------------- Three principles ---------------- */

function SuperpositionArt() {
  const paths = [
    "Pricing problems",
    "Customer support issues",
    "Reduced product adoption",
    "Competitive pressure",
    "Market conditions",
  ];
  return (
    <div>
      <p className="rounded-xl border border-accent/30 bg-accent/[0.08] px-3.5 py-2.5 text-[13px] text-fg">
        “Why are enterprise customer renewals declining?”
      </p>
      <ul className="mt-1 ml-4 border-l border-dashed border-accent/40 pt-1">
        {paths.map((p, i) => (
          <li key={p} className="relative flex items-center gap-2 py-1 pl-5">
            <span className="absolute top-1/2 left-0 h-px w-4 bg-accent/40" aria-hidden />
            <span className="font-mono text-[10px] text-accent">{String.fromCharCode(65 + i)}</span>
            <span className="text-[13px] text-muted">{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function EntanglementArt() {
  const nodes = [
    { label: "Customer", x: 150, y: 28 },
    { label: "Subscription", x: 258, y: 92 },
    { label: "Usage", x: 214, y: 176 },
    { label: "Support", x: 86, y: 176 },
    { label: "Revenue", x: 42, y: 92 },
  ];
  return (
    <svg
      viewBox="0 0 300 204"
      className="h-auto w-full"
      role="img"
      aria-label="Customer connected to Subscription, Usage, Support and Revenue"
    >
      {nodes.slice(0, -1).map((n, i) => {
        const m = nodes[i + 1];
        return (
          <line
            key={n.label}
            x1={n.x}
            y1={n.y}
            x2={m.x}
            y2={m.y}
            stroke="var(--accent-2)"
            strokeOpacity="0.6"
            strokeWidth="1.5"
            strokeDasharray="4 5"
            className="animate-dash"
          />
        );
      })}
      {nodes.map((n) => (
        <g key={n.label}>
          <circle cx={n.x} cy={n.y} r="16" fill="var(--accent-2)" fillOpacity="0.12" />
          <circle cx={n.x} cy={n.y} r="5" fill="var(--accent-2)" />
          <text
            x={n.x}
            y={n.y + (n.y > 150 ? -22 : 30)}
            textAnchor="middle"
            fontSize="12"
            className="fill-[var(--fg)] font-sans"
          >
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function InterferenceArt() {
  const rows = [
    { label: "Support issues", w: 86, up: true },
    { label: "Product adoption", w: 70, up: true },
    { label: "Pricing", w: 38, up: false },
    { label: "Competition", w: 20, up: false },
  ];
  return (
    <div className="space-y-3">
      {rows.map((r) => (
        <div key={r.label}>
          <div className="mb-1.5 flex items-center justify-between text-[13px]">
            <span className="text-fg">{r.label}</span>
            <span
              className={cx(
                "inline-flex items-center gap-1 text-[11px]",
                r.up ? "text-warn" : "text-subtle",
              )}
            >
              {r.up ? (
                <ArrowUp className="size-3" aria-hidden />
              ) : (
                <ArrowDown className="size-3" aria-hidden />
              )}
              {r.up ? "Reinforced" : "Challenged"}
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-surface-strong">
            <div
              className={cx("h-full rounded-full", r.up ? "bg-warn" : "bg-muted/50")}
              style={{ width: `${r.w}%` }}
            />
          </div>
        </div>
      ))}
      <p className="pt-1 text-[11px] text-subtle">
        Evidence strength · illustrative, not real data
      </p>
    </div>
  );
}

const principles: { name: string; sub: string; body: string; tone: Tone; art: ComponentType }[] = [
  {
    name: "Superposition",
    sub: "Multiple reasoning paths",
    body: "Explore several explanations instead of committing to one conclusion immediately.",
    tone: "blue",
    art: SuperpositionArt,
  },
  {
    name: "Entanglement",
    sub: "Connected enterprise knowledge",
    body: "Represent the relationships between pieces of business information.",
    tone: "violet",
    art: EntanglementArt,
  },
  {
    name: "Interference",
    sub: "Evidence-based evaluation",
    body: "Strong evidence reinforces supported conclusions. Weak or contradictory evidence challenges them.",
    tone: "amber",
    art: InterferenceArt,
  },
];

export function QiPrinciples() {
  return (
    <Figure caption="Quantum-inspired computational analogies, not physical quantum processes.">
      <div className="grid gap-4 p-5 sm:p-8 lg:grid-cols-3">
        {principles.map((p) => {
          const t = tone[p.tone];
          const Art = p.art;
          return (
            <div
              key={p.name}
              className="flex flex-col rounded-2xl border border-line bg-surface p-5"
            >
              <p className={cx("font-mono text-[11px] tracking-[0.16em] uppercase", t.text)}>
                {p.name}
              </p>
              <p className="mt-1.5 font-display text-lg font-bold text-fg">{p.sub}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
              <div className="mt-5 flex flex-1 flex-col justify-end border-t border-line pt-5">
                <Art />
              </div>
            </div>
          );
        })}
      </div>
    </Figure>
  );
}

/* ---------------- Nine-layer architecture ---------------- */

type Layer = {
  name: string;
  role: string;
  group: string;
  tone: Tone;
  principle?: string;
  example: string[];
};

const layers: Layer[] = [
  {
    name: "User Query Understanding",
    role: "Understand user intent and identify the relevant business information sources.",
    group: "Understand",
    tone: "cyan",
    example: [
      "Question: “Why are customer renewals declining?”",
      "Intent: churn analysis · customer retention · revenue risk",
      "Sources: CRM · support desk · billing · analytics · campaigns",
    ],
  },
  {
    name: "Superposition Engine",
    role: "Generate multiple possible reasoning paths.",
    group: "Reason",
    tone: "blue",
    principle: "Superposition",
    example: [
      "Path A: pricing problem",
      "Path B: support problem",
      "Path C: product adoption problem",
      "Path D: competitive pressure",
      "Path E: market conditions",
    ],
  },
  {
    name: "Multi-Agent Reasoning",
    role: "Use specialized agents to independently investigate different hypotheses.",
    group: "Reason",
    tone: "blue",
    example: [
      "Pricing agent → pricing history",
      "Support agent → tickets and sentiment",
      "Product agent → usage patterns",
      "Finance agent → billing behaviour",
      "Competition agent → market intelligence",
    ],
  },
  {
    name: "Enterprise Knowledge Graph",
    role: "Connect business entities and relationships.",
    group: "Connect",
    tone: "violet",
    principle: "Entanglement",
    example: [
      "Customer ↔ Subscription ↔ Usage ↔ Support ↔ Revenue ↔ Projects",
      "Understands relationships rather than isolated facts",
    ],
  },
  {
    name: "Memory Retrieval Engine",
    role: "Retrieve relevant contextual and historical knowledge.",
    group: "Connect",
    tone: "violet",
    example: [
      "Traditional: question → top documents",
      "Proposed: question → many knowledge combinations → evaluation → most relevant knowledge state",
    ],
  },
  {
    name: "Interference and Verification",
    role: "Evaluate competing reasoning paths using supporting evidence.",
    group: "Verify & decide",
    tone: "amber",
    principle: "Interference",
    example: [
      "Paths compete on supporting evidence",
      "Strongly supported paths are reinforced",
      "Weak or contradicted paths are challenged",
    ],
  },
  {
    name: "Optimization Layer",
    role: "Explore suitable optimization techniques to prioritize explanations and recommendations.",
    group: "Verify & decide",
    tone: "amber",
    example: [
      "Goal: help determine the best explanation, recommendation and action plan",
      "Candidates: simulated annealing · quantum-inspired annealing · Bayesian optimization · constraint solvers",
    ],
  },
  {
    name: "Planning Layer",
    role: "Generate structured business action plans.",
    group: "Verify & decide",
    tone: "amber",
    example: [
      "Example goal: reduce customer churn",
      "1. Identify high-risk customers",
      "2. Prioritize accounts",
      "3. Schedule outreach",
      "4. Launch a retention campaign",
      "5. Measure results",
    ],
  },
  {
    name: "LLM Communication Layer",
    role: "Transform structured insights into understandable natural language responses.",
    group: "Communicate",
    tone: "cyan",
    example: [
      "Structured insights → natural-language response",
      "Separates reasoning from language generation",
    ],
  },
];

const groups: { name: string; tone: Tone }[] = [
  { name: "Understand", tone: "cyan" },
  { name: "Reason", tone: "blue" },
  { name: "Connect", tone: "violet" },
  { name: "Verify & decide", tone: "amber" },
  { name: "Communicate", tone: "cyan" },
];

function LayerDetail({ index, onStep }: { index: number; onStep: (d: number) => void }) {
  const l = layers[index];
  const t = tone[l.tone];
  return (
    <div className="animate-fade-in rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className={cx("font-mono text-[11px] tracking-[0.14em] uppercase", t.text)}>
          Layer {String(index + 1).padStart(2, "0")} / 09 · {l.group}
        </span>
        {l.principle && (
          <span
            className={cx(
              "rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase",
              t.border,
              t.text,
            )}
          >
            {l.principle}
          </span>
        )}
      </div>
      <p className="mt-3 font-display text-xl font-bold tracking-tight text-fg">{l.name}</p>
      <p className="mt-2 leading-relaxed text-muted">{l.role}</p>
      <div className="mt-5 rounded-xl border border-dashed border-line-strong bg-bg-elev p-4">
        <p className="eyebrow mb-2.5 text-[10px]">Illustrative example</p>
        <ul className="space-y-1.5 text-sm text-fg">
          {l.example.map((e) => (
            <li key={e} className="flex gap-2.5">
              <span className={cx("mt-2 size-1 shrink-0 rounded-full", t.dot)} aria-hidden />
              {e}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-5 flex items-center justify-between">
        <button
          type="button"
          onClick={() => onStep(-1)}
          disabled={index === 0}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition hover:text-fg disabled:opacity-30"
        >
          <ArrowLeft className="size-3.5" aria-hidden /> Previous layer
        </button>
        <button
          type="button"
          onClick={() => onStep(1)}
          disabled={index === layers.length - 1}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition hover:text-fg disabled:opacity-30"
        >
          Next layer <ArrowRight className="size-3.5" aria-hidden />
        </button>
      </div>
    </div>
  );
}

export function NineLayers() {
  const [active, setActive] = useState(0);
  const step = (d: number) => setActive((i) => Math.min(layers.length - 1, Math.max(0, i + d)));

  return (
    <Figure
      label="proposed"
      caption="My original nine-layer architecture, redrawn. Explored as research; not implemented."
    >
      <div className="p-5 sm:p-8">
        <ul className="mb-6 flex flex-wrap gap-x-5 gap-y-2" aria-label="Layer groups">
          {groups.map((g) => (
            <li key={g.name} className="flex items-center gap-2 text-xs text-muted">
              <span className={cx("size-2 rounded-full", tone[g.tone].dot)} aria-hidden />
              {g.name}
            </li>
          ))}
        </ul>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-8">
          <ol className="relative space-y-2">
            <span
              className="absolute top-5 bottom-5 left-[21px] w-px bg-[linear-gradient(var(--accent-3),var(--accent),var(--accent-2),var(--warn),var(--accent-3))] opacity-50"
              aria-hidden
            />
            {layers.map((l, i) => {
              const t = tone[l.tone];
              const on = i === active;
              return (
                <li key={l.name} className="relative">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-expanded={on}
                    className={cx(
                      "group flex w-full items-center gap-3.5 rounded-xl border p-2 pr-4 text-left transition duration-300",
                      on
                        ? cx(t.border, t.bg)
                        : "border-line bg-bg-elev hover:border-line-strong hover:bg-surface",
                    )}
                  >
                    <span
                      className={cx(
                        "relative inline-flex size-[30px] shrink-0 items-center justify-center rounded-lg border font-mono text-[11px] transition",
                        on ? cx(t.border, t.text, "bg-bg") : "border-line-strong bg-bg text-subtle",
                      )}
                    >
                      L{i + 1}
                    </span>
                    <span
                      className={cx(
                        "min-w-0 flex-1 text-sm font-semibold transition",
                        on ? "text-fg" : "text-muted group-hover:text-fg",
                      )}
                    >
                      {l.name}
                    </span>
                    {l.principle && (
                      <span
                        className={cx(
                          "hidden font-mono text-[9px] tracking-wider uppercase sm:inline",
                          t.text,
                        )}
                      >
                        {l.principle}
                      </span>
                    )}
                    <span
                      className={cx(
                        "size-1.5 shrink-0 rounded-full transition",
                        t.dot,
                        on ? "opacity-100" : "opacity-30",
                      )}
                      aria-hidden
                    />
                  </button>
                  {on && (
                    <div className="mt-2 lg:hidden">
                      <LayerDetail index={i} onStep={step} />
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
          <div className="hidden lg:block">
            <div className="sticky top-24" aria-live="polite">
              <LayerDetail key={active} index={active} onStep={step} />
            </div>
          </div>
        </div>
      </div>
    </Figure>
  );
}

/* ---------------- Reasoning journey ---------------- */

const journey = [
  { t: "User question", d: "“Why are enterprise renewals declining?”" },
  { t: "Multiple reasoning paths", d: "Pricing, support, adoption, competition, market" },
  { t: "Specialized agents", d: "Each agent investigates one hypothesis" },
  { t: "Enterprise knowledge", d: "Customer ↔ subscription ↔ usage ↔ support ↔ revenue" },
  { t: "Contextual retrieval", d: "Relevant history and context" },
  { t: "Evidence verification", d: "Supported paths reinforced, weak ones challenged" },
  { t: "Optimization", d: "Prioritize explanations and recommendations" },
  { t: "Planning", d: "A structured action plan" },
  { t: "Final response", d: "A natural-language answer with supporting sources" },
];

export function QiJourney() {
  return (
    <Figure
      label="illustrative"
      caption="Walk-through using the renewals example from my research."
    >
      <ol className="grid gap-3 p-5 sm:grid-cols-3 sm:p-8">
        {journey.map((s, i) => {
          const last = i === journey.length - 1;
          return (
            <li
              key={s.t}
              className={cx(
                "relative rounded-xl border p-4",
                last
                  ? "border-accent/40 bg-[linear-gradient(140deg,color-mix(in_srgb,var(--accent)_16%,transparent),color-mix(in_srgb,var(--accent-2)_10%,transparent))]"
                  : "border-line bg-surface",
              )}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {!last && <ArrowRight className="size-3.5 text-subtle" aria-hidden />}
              </div>
              <p className="mt-2 text-sm font-semibold text-fg">{s.t}</p>
              <p className="mt-1 text-[13px] leading-relaxed text-muted">{s.d}</p>
            </li>
          );
        })}
      </ol>
    </Figure>
  );
}
