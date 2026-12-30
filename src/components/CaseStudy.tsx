import { useEffect, useMemo, useRef, useState, type ComponentType } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronDown, Gauge, Info, Lightbulb } from "lucide-react";
import {
  labelInfo,
  lifecycle,
  projects,
  type Block,
  type Label,
  type Phase,
  type Project,
  type VisualId,
} from "../projects";
import { ProjectCover } from "./ProjectArt";
import { Chip, ConceptBadge, cx, Dialog } from "./ui";
import { LabelPill } from "./case/primitives";
import { ZiaGallery, ZiaJourney, ZiaPositioning, ZiaPrioritization } from "./case/ZiaVisuals";
import { NineLayers, QiCompare, QiJourney, QiPrinciples } from "./case/QuantumVisuals";
import {
  MetaBoundary,
  MetaBudget,
  MetaDashboard,
  MetaLoop,
  MetaModes,
  MetaRoadmap,
  MetaRoles,
} from "./case/AdsVisuals";

const visuals: Record<VisualId, ComponentType> = {
  "zia-positioning": ZiaPositioning,
  "zia-prioritization": ZiaPrioritization,
  "zia-gallery": ZiaGallery,
  "zia-journey": ZiaJourney,
  "qi-compare": QiCompare,
  "qi-principles": QiPrinciples,
  "qi-nine-layers": NineLayers,
  "qi-journey": QiJourney,
  "meta-roles": MetaRoles,
  "meta-modes": MetaModes,
  "meta-budget": MetaBudget,
  "meta-loop": MetaLoop,
  "meta-boundary": MetaBoundary,
  "meta-dashboard": MetaDashboard,
  "meta-roadmap": MetaRoadmap,
};

const phaseName = (id: string) => lifecycle.find((l) => l.id === id)?.name ?? id;
const phaseNumber = (id: string) =>
  String(lifecycle.findIndex((l) => l.id === id) + 1).padStart(2, "0");

export function CaseStudy({
  slug,
  onClose,
  onNavigate,
}: {
  slug: Project["slug"] | null;
  onClose: () => void;
  onNavigate: (slug: Project["slug"]) => void;
}) {
  const index = projects.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? projects[index] : null;

  return (
    <Dialog open={!!project} onClose={onClose} labelledBy="case-title">
      {project && (
        <CaseStudyPanel
          key={project.slug}
          project={project}
          prev={projects[(index - 1 + projects.length) % projects.length]}
          next={projects[(index + 1) % projects.length]}
          onClose={onClose}
          onNavigate={onNavigate}
        />
      )}
    </Dialog>
  );
}

function CaseStudyPanel({
  project,
  prev,
  next,
  onClose,
  onNavigate,
}: {
  project: Project;
  prev: Project;
  next: Project;
  onClose: () => void;
  onNavigate: (slug: Project["slug"]) => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const pillsRef = useRef<HTMLOListElement>(null);

  const nav = useMemo(
    () => [
      { id: "overview", name: "Overview", proposed: false },
      ...project.phases.map((p) => ({
        id: p.id,
        name: phaseName(p.id),
        proposed: p.status === "proposed",
      })),
      { id: "outcome", name: "Contribution & learning", proposed: false },
    ],
    [project],
  );
  const [active, setActive] = useState(nav[0].id);

  // Track the visible section inside the modal's own scroll container.
  useEffect(() => {
    const root = scrollRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id.replace("cs-", ""));
      },
      { root, rootMargin: "-25% 0px -65% 0px" },
    );
    root.querySelectorAll("[data-cs-section]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [project]);

  // Keep the active mobile pill visible.
  useEffect(() => {
    const list = pillsRef.current;
    const pill = list?.querySelector<HTMLElement>(`[data-pill="${active}"]`);
    if (!list || !pill) return;
    list.scrollTo({
      left: pill.offsetLeft - list.clientWidth / 2 + pill.clientWidth / 2,
      behavior: "smooth",
    });
  }, [active]);

  const jump = (id: string) => {
    // Scroll only the case-study container; scrollIntoView would also shift the clipped panel.
    const root = scrollRef.current;
    const el = root?.querySelector<HTMLElement>(`#cs-${id}`);
    if (!root || !el) return;
    const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    const top =
      el.getBoundingClientRect().top - root.getBoundingClientRect().top + root.scrollTop - margin;
    root.scrollTo({ top, behavior: "smooth" });
  };

  const usedLabels = useMemo(() => {
    const set = new Set<Label>();
    project.phases.forEach((p) => p.blocks.forEach((b) => b.label && set.add(b.label)));
    return (Object.keys(labelInfo) as Label[]).filter((l) => set.has(l));
  }, [project]);

  return (
    <div className="animate-modal-in relative flex h-[100dvh] w-full flex-col overflow-hidden border-line bg-bg shadow-[var(--shadow)] sm:h-[94vh] sm:max-w-6xl sm:rounded-3xl sm:border">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-3 border-b border-line bg-bg/80 px-4 py-3 backdrop-blur-xl sm:px-8">
        <BackButton onClick={onClose} />
        <span className="hidden min-w-0 truncate text-sm font-medium text-muted md:block">
          {project.title}
        </span>
        <div className="flex items-center gap-2">
          <span className="mr-1 font-mono text-xs text-subtle">
            {project.index} / {String(projects.length).padStart(2, "0")}
          </span>
          <IconNav dir="prev" target={prev} onNavigate={onNavigate} />
          <IconNav dir="next" target={next} onNavigate={onNavigate} />
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto overscroll-contain">
        {/* Hero */}
        <header className="relative overflow-hidden border-b border-line">
          <div
            className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_30%,#000_15%,transparent_70%)]"
            aria-hidden
          />
          <div className="relative px-5 pt-10 pb-8 sm:px-10 sm:pt-14">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <ConceptBadge label="Independent project" />
                  <time
                    dateTime={project.dateTime}
                    className="rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-muted uppercase"
                  >
                    {project.date}
                  </time>
                </div>
                <p className="mt-6 text-sm font-medium text-accent">{project.domain}</p>
                <h2
                  id="case-title"
                  className="mt-2 font-display text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.03] font-bold tracking-[-0.035em] text-balance text-fg"
                >
                  {project.title}
                </h2>
                <p className="mt-3 font-display text-lg text-muted sm:text-xl">
                  {project.subtitle}
                </p>
                <p className="mt-5 max-w-xl leading-relaxed text-muted">{project.summary}</p>
              </div>
              <div className="relative hidden h-[360px] lg:col-span-5 lg:block">
                <ProjectCover slug={project.slug} className="absolute inset-0 m-auto" />
              </div>
            </div>

            <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Project type", project.category],
                ["Original date", project.date],
                ["Domain", project.domain],
                ["My role", project.role],
              ].map(([k, v]) => (
                <div key={k} className="bg-bg-elev p-4 sm:p-5">
                  <dt className="eyebrow text-[10px]">{k}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-fg">{v}</dd>
                </div>
              ))}
            </dl>

            <LifecycleStrip phases={project.phases} onJump={jump} />
          </div>
        </header>

        {/* Mobile section nav */}
        <nav
          aria-label="Case study sections"
          className="sticky top-0 z-20 border-b border-line bg-bg/85 backdrop-blur-xl lg:hidden"
        >
          <ol
            ref={pillsRef}
            className="flex gap-1.5 overflow-x-auto px-5 py-2.5 [scrollbar-width:none] sm:px-10"
          >
            {nav.map((n) => (
              <li key={n.id} className="shrink-0">
                <button
                  type="button"
                  data-pill={n.id}
                  onClick={() => jump(n.id)}
                  aria-current={active === n.id ? "true" : undefined}
                  className={cx(
                    "rounded-full border px-3.5 py-1.5 text-xs font-medium transition",
                    active === n.id
                      ? "border-accent/40 bg-accent/10 text-fg"
                      : "border-line text-muted hover:text-fg",
                  )}
                >
                  {n.name}
                  {n.proposed && <span className="ml-1 text-accent-2">·P</span>}
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <div className="px-5 py-12 sm:px-10 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-[190px_1fr] lg:gap-14">
            {/* Desktop section index */}
            <nav aria-label="Case study sections" className="hidden lg:block">
              <ol className="sticky top-6 space-y-1">
                {nav.map((n, i) => (
                  <li key={n.id}>
                    <button
                      type="button"
                      onClick={() => jump(n.id)}
                      aria-current={active === n.id ? "true" : undefined}
                      className={cx(
                        "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors",
                        active === n.id ? "bg-surface-strong text-fg" : "text-muted hover:text-fg",
                      )}
                    >
                      <span
                        className={cx(
                          "font-mono text-[10px]",
                          active === n.id ? "text-accent" : "text-subtle",
                        )}
                      >
                        {String(i).padStart(2, "0")}
                      </span>
                      <span className="flex-1">{n.name}</span>
                      {n.proposed && (
                        <span className="font-mono text-[9px] tracking-wider text-accent-2 uppercase">
                          Prop.
                        </span>
                      )}
                    </button>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="min-w-0 space-y-24">
              {/* Overview */}
              <section
                id="cs-overview"
                data-cs-section
                aria-labelledby="cs-overview-title"
                className="scroll-mt-20 lg:scroll-mt-8"
              >
                <p className="font-mono text-xs text-accent">00</p>
                <h3
                  id="cs-overview-title"
                  className="mt-2 font-display text-[clamp(1.8rem,3.6vw,2.5rem)] font-bold tracking-[-0.03em] text-fg"
                >
                  Project overview
                </h3>
                <p className="mt-4 max-w-3xl text-lg leading-relaxed text-fg/90">
                  {project.overview}
                </p>

                <div
                  role="note"
                  className="mt-8 rounded-2xl border border-accent/25 bg-accent/[0.06] p-5 sm:p-6"
                >
                  <div className="flex gap-3">
                    <Info className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                    <div>
                      <p className="font-semibold text-fg">{project.notice.title}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {project.notice.body}
                      </p>
                    </div>
                  </div>
                  {project.notice.timeline && (
                    <ol className="mt-5 grid gap-3 sm:grid-cols-2 sm:pl-7">
                      {project.notice.timeline.map((t) => (
                        <li
                          key={t.date}
                          className={cx(
                            "rounded-xl border p-4",
                            t.mine ? "border-accent/40 bg-bg-elev" : "border-line bg-bg-elev/60",
                          )}
                        >
                          <p
                            className={cx(
                              "font-mono text-[11px] tracking-wider uppercase",
                              t.mine ? "text-accent" : "text-subtle",
                            )}
                          >
                            {t.date}
                          </p>
                          <p className="mt-1 text-sm text-fg">{t.label}</p>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>

                <div className="mt-6 rounded-2xl border border-line bg-surface p-5 sm:p-6">
                  <p className="eyebrow">How to read this case study</p>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {usedLabels.map((l) => (
                      <li key={l} className="flex flex-col items-start gap-1.5">
                        <LabelPill label={l} />
                        <span className="text-[13px] leading-relaxed text-muted">
                          {labelInfo[l].meaning}
                        </span>
                      </li>
                    ))}
                    <li className="flex flex-col items-start gap-1.5">
                      <span className="inline-flex items-center rounded-full border border-line-strong px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-fg uppercase">
                        Measured results: none
                      </span>
                      <span className="text-[13px] leading-relaxed text-muted">
                        No real-world outcomes have been measured for this project.
                      </span>
                    </li>
                  </ul>
                </div>
              </section>

              {project.phases.map((phase) => (
                <PhaseSection key={phase.id} phase={phase} />
              ))}

              {/* Contribution & learning */}
              <section
                id="cs-outcome"
                data-cs-section
                aria-labelledby="cs-outcome-title"
                className="scroll-mt-20 lg:scroll-mt-8"
              >
                <h3 id="cs-outcome-title" className="sr-only">
                  My contribution and key learning
                </h3>
                <div className="card overflow-hidden">
                  <div className="grid lg:grid-cols-2">
                    <div className="p-6 sm:p-10">
                      <p className="eyebrow">My contribution</p>
                      <p className="mt-4 leading-relaxed text-fg sm:text-lg">
                        {project.contribution}
                      </p>
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {project.contributionPoints.map((c) => (
                          <li
                            key={c}
                            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted"
                          >
                            <Check className="size-3 text-accent-3" aria-hidden />
                            {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="relative border-t border-line bg-[linear-gradient(150deg,color-mix(in_srgb,var(--accent)_14%,transparent),color-mix(in_srgb,var(--accent-2)_9%,transparent)_60%,transparent)] p-6 sm:p-10 lg:border-t-0 lg:border-l">
                      <p className="eyebrow flex items-center gap-2">
                        <Lightbulb className="size-3.5 text-accent" aria-hidden /> Key learning
                      </p>
                      <blockquote className="mt-4 font-display text-[clamp(1.25rem,2.4vw,1.6rem)] leading-snug font-bold tracking-tight text-balance text-fg">
                        {project.learning}
                      </blockquote>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>

          {/* Footer navigation */}
          <div className="mt-16 border-t border-line pt-8">
            <div className="mb-4 flex justify-center">
              <BackButton onClick={onClose} large />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => onNavigate(prev.slug)}
                className="group flex min-w-0 items-center gap-4 rounded-2xl border border-line p-5 text-left transition hover:border-line-strong hover:bg-surface"
              >
                <ArrowLeft className="size-4 shrink-0 text-muted transition group-hover:-translate-x-1 group-hover:text-fg" />
                <span className="min-w-0">
                  <span className="eyebrow block">Previous case study</span>
                  <span className="mt-1 block truncate font-display font-bold text-fg">
                    {prev.title}
                  </span>
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate(next.slug)}
                className="group flex min-w-0 items-center justify-end gap-4 rounded-2xl border border-line p-5 text-right transition hover:border-line-strong hover:bg-surface"
              >
                <span className="min-w-0">
                  <span className="eyebrow block">Next case study</span>
                  <span className="mt-1 block truncate font-display font-bold text-fg">
                    {next.title}
                  </span>
                </span>
                <ArrowRight className="size-4 shrink-0 text-muted transition group-hover:translate-x-1 group-hover:text-fg" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BackButton({ onClick, large }: { onClick: () => void; large?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cx(
        "group inline-flex shrink-0 items-center gap-2 rounded-full border border-line bg-surface font-medium text-fg transition hover:border-line-strong hover:bg-surface-strong",
        large ? "h-12 px-6 text-sm" : "h-10 pr-4 pl-3 text-sm",
      )}
    >
      <ArrowLeft className="size-4 transition group-hover:-translate-x-0.5" aria-hidden />
      <span className={large ? "" : "sm:hidden"}>{large ? "Back to Projects" : "Projects"}</span>
      {!large && <span className="hidden sm:inline">Back to Projects</span>}
    </button>
  );
}

function IconNav({
  dir,
  target,
  onNavigate,
}: {
  dir: "prev" | "next";
  target: Project;
  onNavigate: (slug: Project["slug"]) => void;
}) {
  const Icon = dir === "prev" ? ArrowLeft : ArrowRight;
  return (
    <button
      type="button"
      onClick={() => onNavigate(target.slug)}
      aria-label={`${dir === "prev" ? "Previous" : "Next"} case study: ${target.title}`}
      title={target.title}
      className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition hover:border-line-strong hover:text-fg"
    >
      <Icon className="size-4" />
    </button>
  );
}

function LifecycleStrip({ phases, onJump }: { phases: Phase[]; onJump: (id: string) => void }) {
  return (
    <div className="mt-8">
      <p className="eyebrow mb-3">Product lifecycle coverage</p>
      <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
        {lifecycle.map((l, i) => {
          const phase = phases.find((p) => p.id === l.id);
          const state = phase ? phase.status : "none";
          const inner = (
            <>
              <span className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-bold text-fg">{l.name}</span>
                <span className="font-mono text-[9px] text-subtle">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </span>
              <span
                className={cx(
                  "mt-1 block text-[11px] leading-snug",
                  state === "done" && "text-accent-3",
                  state === "proposed" && "text-accent-2",
                  state === "none" && "text-subtle",
                )}
              >
                {phase ? phase.statusLabel : "Not in scope"}
              </span>
            </>
          );
          const cls = cx(
            "block h-full w-full rounded-xl border px-3 py-2.5 text-left",
            state === "done" && "border-accent-3/25 bg-accent-3/[0.06]",
            state === "proposed" && "border-dashed border-accent-2/45 bg-accent-2/[0.05]",
            state === "none" && "border-line opacity-55",
          );
          return (
            <li key={l.id}>
              {phase ? (
                <button
                  type="button"
                  onClick={() => onJump(l.id)}
                  className={cx(cls, "transition hover:border-line-strong")}
                >
                  {inner}
                </button>
              ) : (
                <div className={cls}>{inner}</div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function PhaseSection({ phase }: { phase: Phase }) {
  const proposed = phase.status === "proposed";
  return (
    <section
      id={`cs-${phase.id}`}
      data-cs-section
      aria-labelledby={`cs-${phase.id}-title`}
      className="scroll-mt-20 lg:scroll-mt-8"
    >
      <header className="mb-10 flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs text-accent">Phase {phaseNumber(phase.id)}</p>
          <h3
            id={`cs-${phase.id}-title`}
            className="mt-2 font-display text-[clamp(1.8rem,3.6vw,2.5rem)] font-bold tracking-[-0.03em] text-fg"
          >
            {phaseName(phase.id)}
          </h3>
          <p className="mt-2 max-w-xl leading-relaxed text-muted">{phase.summary}</p>
        </div>
        <span
          className={cx(
            "inline-flex shrink-0 items-center gap-2 self-start rounded-full border px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] uppercase sm:self-auto",
            proposed
              ? "border-dashed border-accent-2/50 bg-accent-2/10 text-accent-2"
              : "border-accent-3/30 bg-accent-3/10 text-accent-3",
          )}
        >
          {proposed ? (
            <span className="size-1.5 rounded-full border border-current" aria-hidden />
          ) : (
            <Check className="size-3" aria-hidden />
          )}
          {phase.statusLabel}
        </span>
      </header>
      <div className="space-y-16">
        {phase.blocks.map((b) => (
          <BlockView key={b.id} block={b} />
        ))}
      </div>
    </section>
  );
}

const cardCols = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
} as const;

function BlockView({ block: b }: { block: Block }) {
  const Visual = b.visual ? visuals[b.visual] : null;
  const hypothesis = b.label === "hypothesis";
  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <h4 className="font-display text-xl font-bold tracking-tight text-fg sm:text-[22px]">
          {b.title}
        </h4>
        {b.label && <LabelPill label={b.label} />}
      </div>

      {b.quote && (
        <blockquote className="relative mt-5 overflow-hidden rounded-2xl border border-line bg-[radial-gradient(ellipse_at_0%_0%,color-mix(in_srgb,var(--accent)_16%,transparent),transparent_60%)] p-6 sm:p-9">
          <span
            className="absolute -top-6 right-6 font-display text-[9rem] leading-none text-fg/[0.05]"
            aria-hidden
          >
            ”
          </span>
          <p className="text-gradient relative font-display text-[clamp(1.4rem,3vw,2.1rem)] leading-[1.15] font-bold tracking-[-0.02em] text-balance">
            “{b.quote}”
          </p>
        </blockquote>
      )}

      {b.lead && (
        <p className="mt-3 max-w-3xl leading-relaxed text-muted sm:text-[17px]">{b.lead}</p>
      )}

      {b.chips && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {b.chips.map((c) => (
            <li key={c}>
              <Chip className="px-3.5 py-1.5 text-sm text-fg">{c}</Chip>
            </li>
          ))}
        </ul>
      )}

      {b.stats && (
        <dl className="mt-5 grid gap-3 sm:grid-cols-2">
          {b.stats.map((s) => (
            <div key={s.value} className="rounded-2xl border border-line bg-surface p-5">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-3xl font-bold tracking-tight text-fg">{s.value}</dd>
              <dd className="mt-1.5 text-sm leading-relaxed text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      )}

      {b.cards && (
        <ul className={cx("mt-5 grid gap-3", cardCols[b.cardCols ?? 3])}>
          {b.cards.map((c) => {
            const compact = !c.body && !c.points;
            return (
              <li
                key={c.title}
                className={cx(
                  "rounded-2xl border bg-surface transition hover:border-line-strong",
                  hypothesis ? "border-dashed border-warn/35" : "border-line",
                  compact ? "flex items-start gap-3 p-4" : "p-5",
                )}
              >
                {compact ? (
                  <>
                    <span
                      className={cx(
                        "mt-1.5 size-1.5 shrink-0 rounded-full",
                        hypothesis ? "bg-warn" : "bg-accent",
                      )}
                      aria-hidden
                    />
                    <span className="text-sm font-medium text-fg">{c.title}</span>
                  </>
                ) : (
                  <>
                    {c.kicker && (
                      <p className="font-mono text-[10px] tracking-[0.12em] text-accent uppercase">
                        {c.kicker}
                      </p>
                    )}
                    <p className={cx("font-semibold text-fg", c.kicker && "mt-2")}>{c.title}</p>
                    {c.body && (
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{c.body}</p>
                    )}
                    {c.points && (
                      <ul className="mt-3 space-y-2">
                        {c.points.map((p) => (
                          <li key={p} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                            <Check className="mt-1 size-3.5 shrink-0 text-accent" aria-hidden />
                            {p}
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                )}
              </li>
            );
          })}
        </ul>
      )}

      {b.list && (
        <ol className="mt-5 grid gap-2 sm:grid-cols-2">
          {b.list.map((item, i) => (
            <li
              key={item}
              className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-sm text-fg"
            >
              {b.ordered ? (
                <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-line-strong font-mono text-[10px] text-muted">
                  {i + 1}
                </span>
              ) : (
                <Check className="size-4 shrink-0 text-accent" aria-hidden />
              )}
              {item}
            </li>
          ))}
        </ol>
      )}

      {b.metrics && (
        <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {b.metrics.map((m) => (
            <li
              key={m}
              className="flex items-start gap-3 rounded-xl border border-line bg-surface p-4"
            >
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent-2/10 text-accent-2">
                <Gauge className="size-4" aria-hidden />
              </span>
              <span>
                <span className="block text-sm font-medium text-fg">{m}</span>
                <span className="mt-0.5 block font-mono text-[10px] tracking-wider text-subtle uppercase">
                  Not yet measured
                </span>
              </span>
            </li>
          ))}
        </ul>
      )}

      {Visual && (
        <div className="mt-6">
          <Visual />
        </div>
      )}

      {b.details && (
        <div className="mt-5 space-y-2">
          {b.details.map((d) => (
            <details
              key={d.title}
              className="group rounded-xl border border-line bg-surface transition-colors open:border-line-strong open:bg-surface-strong"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 text-sm font-semibold text-fg [&::-webkit-details-marker]:hidden">
                {d.title}
                <ChevronDown
                  className="size-4 shrink-0 text-muted transition-transform duration-300 group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <div className="animate-fade-in px-5 pb-5 text-sm leading-relaxed text-muted">
                {d.body && <p>{d.body}</p>}
                {d.points && (
                  <ul className="space-y-2">
                    {d.points.map((p) => (
                      <li key={p} className="flex gap-2.5">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" aria-hidden />
                        {p}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </details>
          ))}
        </div>
      )}

      {b.source && <p className="mt-3 text-xs text-subtle">{b.source}</p>}

      {b.note && (
        <p className="mt-4 flex max-w-3xl gap-2.5 text-sm leading-relaxed text-subtle">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
          {b.note}
        </p>
      )}
    </div>
  );
}
