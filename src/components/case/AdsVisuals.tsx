import { Fragment, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUp, Flag, RotateCcw, ShieldAlert } from "lucide-react";
import { cx } from "../ui";
import { Figure, LabelPill, tone, type Tone } from "./primitives";

/* ---------------- Roles ---------------- */

const roles: { who: string; verb: string; body: string; tone: Tone }[] = [
  {
    who: "AI",
    verb: "Predict",
    body: "Estimate potential advertising outcomes, such as click and conversion probabilities.",
    tone: "blue",
  },
  {
    who: "Quantum-Inspired Computing",
    verb: "Optimize",
    body: "Explore resource allocation and optimization decisions under shared constraints.",
    tone: "cyan",
  },
  {
    who: "Existing systems",
    verb: "Execute",
    body: "Apply only approved decisions through current advertising systems.",
    tone: "gray",
  },
];

export function MetaRoles() {
  return (
    <Figure>
      <div className="grid items-stretch gap-3 p-5 sm:p-8 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
        {roles.map((r, i) => {
          const t = tone[r.tone];
          return (
            <Fragment key={r.verb}>
              <div className={cx("rounded-2xl border p-5", t.border, t.bg)}>
                <p className={cx("font-mono text-[11px] tracking-[0.14em] uppercase", t.text)}>
                  {r.who}
                </p>
                <p className="mt-2 font-display text-2xl font-bold tracking-tight text-fg">
                  {r.verb}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{r.body}</p>
              </div>
              {i < roles.length - 1 && (
                <div className="flex items-center justify-center text-subtle" aria-hidden>
                  <ArrowDown className="size-4 lg:hidden" />
                  <ArrowRight className="hidden size-4 lg:block" />
                </div>
              )}
            </Fragment>
          );
        })}
      </div>
    </Figure>
  );
}

/* ---------------- Workload modes ---------------- */

const modes = [
  {
    mode: "Online inference",
    cadence: "< 100 ms, per impression",
    example: "Outcome prediction, live auction ranking",
    fit: 0,
    verdict: "Stays classical. Too slow for the live path.",
  },
  {
    mode: "Near-real-time",
    cadence: "Seconds to minutes",
    example: "Bid multiplier and pacing corrections",
    fit: 1,
    verdict: "Light QIC-assisted refinement",
  },
  {
    mode: "Batch",
    cadence: "Hourly to daily",
    example: "Cross-campaign budget reallocation",
    fit: 2,
    verdict: "Primary QIC zone · MVP focus",
  },
  {
    mode: "Offline / scheduled",
    cadence: "Weekly or longer",
    example: "Campaign planning, experiment design",
    fit: 2,
    verdict: "Primary QIC zone",
  },
];

export function MetaModes() {
  return (
    <Figure label="proposed" caption="Workload classification framework from my research report.">
      <div className="p-5 sm:p-8">
        <div className="hidden grid-cols-[1.1fr_1fr_1.4fr_1.3fr] gap-4 px-4 pb-3 md:grid">
          {["Operating mode", "Cadence", "Example", "QIC fit"].map((h) => (
            <p key={h} className="eyebrow text-[10px]">
              {h}
            </p>
          ))}
        </div>
        <ul className="space-y-2">
          {modes.map((m) => (
            <li
              key={m.mode}
              className={cx(
                "grid gap-2 rounded-xl border p-4 md:grid-cols-[1.1fr_1fr_1.4fr_1.3fr] md:items-center md:gap-4",
                m.fit === 2 && m.mode === "Batch"
                  ? "border-accent-3/40 bg-accent-3/[0.07]"
                  : "border-line bg-surface",
              )}
            >
              <p className="font-semibold text-fg">{m.mode}</p>
              <p className="font-mono text-xs text-muted">{m.cadence}</p>
              <p className="text-sm text-muted">{m.example}</p>
              <div className="flex items-center gap-3">
                <span className="flex gap-1" aria-hidden>
                  {[0, 1].map((k) => (
                    <span
                      key={k}
                      className={cx(
                        "h-1.5 w-5 rounded-full",
                        k < m.fit ? "bg-accent-3" : "bg-surface-strong",
                      )}
                    />
                  ))}
                </span>
                <span className={cx("text-xs", m.fit === 0 ? "text-subtle" : "text-fg")}>
                  {m.verdict}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Figure>
  );
}

/* ---------------- Budget allocation (illustrative) ---------------- */

const groupTone: Record<string, Tone> = { A: "blue", B: "violet", C: "amber" };
// Simulated shares of one total budget (%). Both modes sum to 100 and respect every cap.
const campaigns = [
  { id: "C1", cap: 18, independent: 14, coordinated: 17, group: "A" },
  { id: "C2", cap: 14, independent: 12, coordinated: 8, group: "A" },
  { id: "C3", cap: 16, independent: 13, coordinated: 15, group: "A" },
  { id: "C4", cap: 12, independent: 10, coordinated: 12 },
  { id: "C5", cap: 10, independent: 9, coordinated: 6, group: "B" },
  { id: "C6", cap: 14, independent: 11, coordinated: 13, group: "B" },
  { id: "C7", cap: 12, independent: 9, coordinated: 10 },
  { id: "C8", cap: 10, independent: 8, coordinated: 9 },
  { id: "C9", cap: 8, independent: 7, coordinated: 4, group: "C" },
  { id: "C10", cap: 10, independent: 7, coordinated: 6, group: "C" },
];
const SCALE = 20;

export function MetaBudget() {
  const [mode, setMode] = useState<"independent" | "coordinated">("independent");
  return (
    <Figure
      label="illustrative"
      caption="Simulated values for explanation only. Not real campaign data and not a result."
    >
      <div className="p-5 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Allocation approach"
            className="inline-flex rounded-full border border-line bg-surface p-1"
          >
            {(
              [
                ["independent", "Independent pacing"],
                ["coordinated", "Coordinated (proposed)"],
              ] as const
            ).map(([id, text]) => (
              <button
                key={id}
                type="button"
                aria-pressed={mode === id}
                onClick={() => setMode(id)}
                className={cx(
                  "rounded-full px-4 py-1.5 text-xs font-semibold whitespace-nowrap transition",
                  mode === id
                    ? "bg-[linear-gradient(110deg,var(--accent),var(--accent-2))] text-white"
                    : "text-muted hover:text-fg",
                )}
              >
                {text}
              </button>
            ))}
          </div>
          <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted">
            {Object.entries(groupTone).map(([g, t]) => (
              <li key={g} className="flex items-center gap-1.5">
                <span className={cx("size-2 rounded-full", tone[t].dot)} aria-hidden />
                Shared audience {g}
              </li>
            ))}
            <li className="flex items-center gap-1.5">
              <span className="h-3 w-px bg-fg" aria-hidden />
              Budget cap
            </li>
          </ul>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-muted" aria-live="polite">
          {mode === "independent"
            ? "Each campaign is paced on its own, so campaigns that share an audience can compete for the same users."
            : "One joint problem across all ten campaigns: shares shift toward predicted value and away from overlapping reach, while every cap is respected."}
        </p>

        <ul className="mt-6 space-y-2.5">
          {campaigns.map((c) => {
            const value = c[mode];
            const delta = c.coordinated - c.independent;
            return (
              <li key={c.id} className="grid grid-cols-[2.5rem_1fr_3.25rem] items-center gap-3">
                <span className="flex items-center gap-1.5 font-mono text-xs text-muted">
                  <span
                    className={cx(
                      "size-1.5 rounded-full",
                      c.group ? tone[groupTone[c.group]].dot : "bg-transparent",
                    )}
                    aria-hidden
                  />
                  {c.id}
                </span>
                <div className="relative h-3 rounded-full bg-surface-strong">
                  <div
                    className="h-full rounded-full bg-[linear-gradient(90deg,var(--accent),var(--accent-3))] transition-[width] duration-700 ease-out"
                    style={{ width: `${(value / SCALE) * 100}%` }}
                  />
                  <span
                    className="absolute -top-1 -bottom-1 w-px bg-fg/70"
                    style={{ left: `${(c.cap / SCALE) * 100}%` }}
                    aria-hidden
                  />
                </div>
                <span className="text-right font-mono text-xs text-fg">
                  {value}%
                  {mode === "coordinated" && delta !== 0 && (
                    <span
                      className={cx(
                        "ml-1 text-[10px]",
                        delta > 0 ? "text-accent-3" : "text-subtle",
                      )}
                    >
                      {delta > 0 ? "▲" : "▼"}
                    </span>
                  )}
                </span>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          {[
            "Total budget = 100%",
            "Each campaign ≤ its cap",
            mode === "coordinated" ? "Overlap-aware" : "Paced in isolation",
          ].map((t) => (
            <span
              key={t}
              className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-[11px] text-muted"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </Figure>
  );
}

/* ---------------- Six-stage loop ---------------- */

const stages: {
  name: string;
  owner: string;
  tone: Tone;
  body: string;
  cadence: string;
  flag?: string;
}[] = [
  {
    name: "Predict",
    owner: "AI",
    tone: "blue",
    body: "Existing AI models estimate advertising performance, such as click and conversion probabilities.",
    cadence: "Existing cadence · unchanged",
  },
  {
    name: "Formulate",
    owner: "AI → QIC handoff",
    tone: "cyan",
    body: "Combine predictions, remaining budgets, pacing requirements and campaign constraints into an optimization problem.",
    cadence: "Batch · hourly or daily",
    flag: "Highest-risk step: formulation quality decides whether QIC adds value or only adds latency.",
  },
  {
    name: "Optimize",
    owner: "QIC",
    tone: "cyan",
    body: "Quantum-inspired algorithms running on classical computing infrastructure explore possible allocation configurations.",
    cadence: "Batch · classical CPUs / GPUs",
  },
  {
    name: "Decide",
    owner: "QIC output",
    tone: "violet",
    body: "Generate proposed budget shares, bid adjustments and campaign pacing recommendations.",
    cadence: "Proposals for approval",
  },
  {
    name: "Execute",
    owner: "Existing systems",
    tone: "gray",
    body: "Existing advertising systems apply approved adjustments.",
    cadence: "Real-time path · unchanged",
  },
  {
    name: "Observe",
    owner: "Feedback loop",
    tone: "amber",
    body: "Monitor advertising outcomes and use the results to improve future optimization decisions.",
    cadence: "Continuous",
  },
];
// Grid placement that turns six cards into a clockwise loop on sm+.
const loopPos = [
  "sm:col-start-1 sm:row-start-1",
  "sm:col-start-2 sm:row-start-1",
  "sm:col-start-3 sm:row-start-1",
  "sm:col-start-3 sm:row-start-2",
  "sm:col-start-2 sm:row-start-2",
  "sm:col-start-1 sm:row-start-2",
];

export function MetaLoop() {
  const [active, setActive] = useState(0);
  const s = stages[active];
  const t = tone[s.tone];
  return (
    <Figure
      label="proposed"
      caption="Redrawn from the hybrid AI + QIC architecture in my research report."
    >
      <div className="p-5 sm:p-8">
        <div className="relative grid gap-3 sm:grid-cols-3 sm:grid-rows-2 sm:gap-x-6 sm:gap-y-8">
          <div
            className="pointer-events-none absolute top-1/4 right-[16.6%] bottom-1/4 left-[16.6%] hidden rounded-[2rem] border border-dashed border-accent/40 sm:block"
            aria-hidden
          />
          {stages.map((st, i) => {
            const tt = tone[st.tone];
            const on = i === active;
            return (
              <button
                key={st.name}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={on}
                className={cx(
                  "relative flex items-center gap-3 rounded-2xl border bg-bg-elev p-4 text-left transition duration-300 sm:flex-col sm:items-start sm:gap-2",
                  loopPos[i],
                  on
                    ? cx(tt.border, "shadow-[0_16px_40px_-20px_var(--glow)]")
                    : "border-line hover:border-line-strong",
                )}
              >
                <span
                  className={cx(
                    "absolute inset-0 rounded-2xl transition",
                    on ? tt.bg : "bg-transparent",
                  )}
                  aria-hidden
                />
                <span className={cx("relative font-mono text-[10px]", tt.text)}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="relative font-display text-lg font-bold text-fg">{st.name}</span>
                <span className="relative ml-auto text-[11px] text-subtle sm:ml-0">{st.owner}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-3 flex items-center gap-2 text-xs text-subtle sm:hidden">
          <RotateCcw className="size-3.5" aria-hidden /> Observe feeds back into Predict
        </p>

        <div
          key={active}
          className="animate-fade-in mt-6 rounded-2xl border border-line bg-surface p-5 sm:p-6"
          aria-live="polite"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className={cx("font-mono text-[11px] tracking-[0.14em] uppercase", t.text)}>
              Stage {active + 1} · {s.owner}
            </span>
            <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[10px] text-muted">
              {s.cadence}
            </span>
          </div>
          <p className="mt-2 font-display text-xl font-bold text-fg">{s.name}</p>
          <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
          {s.flag && (
            <p className="mt-4 flex gap-2.5 rounded-xl border border-warn/30 bg-warn/[0.07] p-3 text-sm text-fg">
              <ShieldAlert className="mt-0.5 size-4 shrink-0 text-warn" aria-hidden />
              {s.flag}
            </p>
          )}
        </div>
      </div>
    </Figure>
  );
}

/* ---------------- Live auction boundary ---------------- */

function Lane({
  title,
  meta,
  steps,
  accent,
  tag,
}: {
  title: string;
  meta: string;
  steps: string[];
  accent?: boolean;
  tag: string;
}) {
  return (
    <div
      className={cx(
        "rounded-2xl border p-4 sm:p-5",
        accent ? "border-accent-3/35 bg-accent-3/[0.06]" : "border-line bg-surface",
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-semibold text-fg">{title}</p>
          <p className="mt-0.5 font-mono text-[11px] text-muted">{meta}</p>
        </div>
        <span
          className={cx(
            "rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase",
            accent ? "border-accent-3/40 text-accent-3" : "border-line-strong text-muted",
          )}
        >
          {tag}
        </span>
      </div>
      <ol className="mt-4 flex flex-col gap-2 md:flex-row md:items-center">
        {steps.map((st, i) => (
          <Fragment key={st}>
            <li className="flex-1 rounded-xl border border-line bg-bg-elev px-3 py-2.5 text-center text-[13px] text-fg">
              {st}
            </li>
            {i < steps.length - 1 && (
              <span className="flex justify-center text-subtle" aria-hidden>
                <ArrowDown className="size-3.5 md:hidden" />
                <ArrowRight className="hidden size-3.5 md:block" />
              </span>
            )}
          </Fragment>
        ))}
      </ol>
    </div>
  );
}

export function MetaBoundary() {
  return (
    <Figure>
      <div className="space-y-3 p-5 sm:p-8">
        <Lane
          title="Real-time path"
          meta="Per impression · latency-sensitive"
          tag="Unchanged"
          steps={["Ad request", "AI prediction & ranking", "Live auction", "Ad delivered"]}
        />
        <div className="flex flex-col items-center gap-2 py-1 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent-3/40 bg-accent-3/10 px-3 py-1 text-xs text-fg">
            <ArrowUp className="size-3.5 text-accent-3" aria-hidden />
            Approved budget, bid and pacing adjustments feed in as inputs
          </span>
          <div className="flex w-full items-center gap-3">
            <span className="h-px flex-1 border-t border-dashed border-warn/60" />
            <span className="font-mono text-[10px] tracking-[0.14em] text-warn uppercase">
              QIC stays outside the live auction
            </span>
            <span className="h-px flex-1 border-t border-dashed border-warn/60" />
          </div>
        </div>
        <Lane
          accent
          title="Batch / scheduled optimization"
          meta="Hourly or daily · classical CPUs and GPUs"
          tag="Proposed"
          steps={[
            "Predictions, budgets & constraints",
            "Formulate",
            "QIC optimize",
            "Proposed adjustments",
          ]}
        />
      </div>
    </Figure>
  );
}

/* ---------------- Dashboard concept ---------------- */

const tiles = [
  { m: "Conversion rate", g: "Ad outcome" },
  { m: "Cost per acquisition", g: "Ad outcome" },
  { m: "Return on ad spend", g: "Ad outcome" },
  { m: "Budget utilization", g: "Efficiency" },
  { m: "Optimization runtime", g: "Cost & reliability" },
  { m: "Compute cost", g: "Cost & reliability" },
  { m: "Constraint violations", g: "Compliance" },
];

export function MetaDashboard() {
  return (
    <Figure
      label="illustrative"
      caption="Concept wireframe with no data, because no pilot has been run."
    >
      <div className="p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
          <div>
            <p className="font-semibold text-fg">Pilot measurement view</p>
            <p className="font-mono text-[11px] text-subtle">
              Treatment vs. held-out control · concept
            </p>
          </div>
          <div className="flex gap-1.5">
            {["Treatment", "Control"].map((x, i) => (
              <span
                key={x}
                className="flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-[11px] text-muted"
              >
                <span
                  className={cx("size-1.5 rounded-full", i === 0 ? "bg-accent-3" : "bg-muted")}
                  aria-hidden
                />
                {x}
              </span>
            ))}
          </div>
        </div>
        <ul className="mt-5 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          {tiles.map((t) => (
            <li key={t.m} className="rounded-xl border border-line bg-surface p-3.5">
              <p className="font-mono text-[9px] tracking-wider text-subtle uppercase">{t.g}</p>
              <p className="mt-1 text-[13px] font-medium text-fg">{t.m}</p>
              <p className="mt-3 font-display text-2xl font-bold text-subtle" aria-label="No value">
                —
              </p>
              <p className="text-[10px] text-subtle">Awaiting pilot data</p>
            </li>
          ))}
          <li className="relative col-span-2 hidden min-h-[120px] overflow-hidden rounded-xl border border-dashed border-line-strong lg:col-span-1 lg:block">
            <div className="bg-grid absolute inset-0 [background-size:20px_20px]" aria-hidden />
            <p className="absolute inset-0 flex items-center justify-center font-mono text-[10px] tracking-wider text-subtle uppercase">
              No data · concept
            </p>
          </li>
        </ul>
      </div>
    </Figure>
  );
}

/* ---------------- Roadmap ---------------- */

const roadmap = [
  {
    title: "Internal validation",
    scope: "Historical or synthetic data, compared with a conventional baseline",
    gate: "Credible improvement over the baseline, with compute cost accounted for",
  },
  {
    title: "Limited controlled pilot",
    scope: "A small number of campaign segments, with a held-out control group",
    gate: "Statistically significant lift vs. control on at least one segment, with compute cost accounted for",
  },
  {
    title: "Segment expansion",
    scope: "Additional campaign segments, only if results support it",
    gate: "Results replicate across segments, and formulation tooling is reusable",
  },
  {
    title: "Broader adoption",
    scope: "Wider use only after repeated validation",
    gate: "Not defined yet. It would depend on evidence from earlier phases",
  },
];

export function MetaRoadmap() {
  return (
    <Figure
      label="proposed"
      caption="Hypothetical future rollout. Gates adapted from my report. No commercial launch has taken place."
    >
      <div className="p-5 sm:p-8">
        <ol className="relative grid gap-4 lg:grid-cols-4">
          <span
            className="absolute top-[18px] right-[12%] left-[12%] hidden h-px bg-[linear-gradient(90deg,var(--accent-3),var(--accent),var(--accent-2))] opacity-50 lg:block"
            aria-hidden
          />
          {roadmap.map((r, i) => (
            <li key={r.title} className="relative flex gap-4 lg:flex-col lg:gap-0">
              <span className="relative z-10 inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-bg-elev font-mono text-xs text-accent lg:mx-auto">
                {i + 1}
              </span>
              <div className="flex-1 rounded-2xl border border-line bg-surface p-4 lg:mt-4">
                <p className="font-display font-bold text-fg">{r.title}</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{r.scope}</p>
                <p className="mt-3 flex gap-2 border-t border-line pt-3 text-[12px] leading-relaxed text-subtle">
                  <Flag className="mt-0.5 size-3.5 shrink-0 text-accent-3" aria-hidden />
                  <span>
                    <span className="text-muted">Gate: </span>
                    {r.gate}
                  </span>
                </p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-col gap-2 rounded-xl border border-dashed border-line-strong p-4 text-sm text-muted sm:flex-row sm:items-start sm:gap-3">
          <LabelPill label="proposed" />
          <p>
            <span className="text-fg">Recommended first step from my report:</span> a 90-day scoping
            sprint to formulate one bounded budget-allocation problem as a QUBO and benchmark a
            GPU-based solver against the current heuristic on historical data.
          </p>
        </div>
      </div>
    </Figure>
  );
}
