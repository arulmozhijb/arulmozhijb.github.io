import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, Check, Expand, Play } from "lucide-react";
import { cx } from "../ui";
import { asset, Figure, LabelPill, PhoneFrame, tone } from "./primitives";

type Screen = { id: string; title: string; caption: string; sample?: boolean };

const screens: Screen[] = [
  {
    id: "home",
    title: "Zia home screen",
    caption:
      "A single “Ask Zia” entry point with attachment and voice input, plus tabs for Search, Integrations and Zia Agents.",
  },
  {
    id: "chat",
    title: "Conversational AI interface",
    caption: "Typing a request to Zia, with an integration shortcut right above the input.",
  },
  {
    id: "history",
    title: "Zia interaction history",
    caption: "A searchable history of past requests, grouped by day.",
  },
  {
    id: "settings",
    title: "User settings",
    caption: "Account details, notifications, appearance, language and data privacy.",
  },
  {
    id: "integrations",
    title: "Zoho app integrations",
    caption: "Browse Zoho apps by category and switch on the integrations Zia can use.",
  },
  {
    id: "data-access",
    title: "Application data access controls",
    caption:
      "Per-app control over which data Zia can read and which actions it may take, shown here for Zoho CRM.",
  },
  {
    id: "agents",
    title: "Zia Agents dashboard",
    caption: "An overview of custom agents with status counts, search and filters.",
    sample: true,
  },
  {
    id: "create-agent",
    title: "Create new Zia agent",
    caption: "Name an agent, link it to a Zoho app and set read, write and execute permissions.",
  },
];

const screenSrc = (id: string) => asset(`projects/zia/${id}.webp`);

/** Cover composition built only from original prototype screens. */
export function ZiaCover({ className }: { className?: string }) {
  const phones = [
    { id: "integrations", h: "78%", t: "translateX(-108%) translateY(-46%) rotate(-7deg)" },
    { id: "agents", h: "78%", t: "translateX(8%) translateY(-46%) rotate(7deg)" },
    { id: "home", h: "86%", t: "translate(-50%, -50%)", front: true },
  ];
  return (
    <div className={cx("relative", className)} aria-hidden>
      {phones.map((p) => (
        <PhoneFrame
          key={p.id}
          className={cx("absolute top-1/2 left-1/2 aspect-[404/858]", p.front && "z-10")}
          style={{ height: p.h, transform: p.t }}
        >
          <img src={screenSrc(p.id)} alt="" className="size-full object-cover" loading="lazy" />
        </PhoneFrame>
      ))}
    </div>
  );
}

export function ZiaGallery() {
  const [active, setActive] = useState(0);
  const current = screens[active];
  const go = (delta: number) => setActive((i) => (i + delta + screens.length) % screens.length);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      go(-1);
    }
  };

  return (
    <Figure label="completed" caption="Original screens from my Zia mobile prototype.">
      <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[280px_1fr] lg:items-center lg:gap-12">
        <div className="mx-auto w-full max-w-[260px] lg:max-w-none">
          <PhoneFrame>
            {screens.map((s, i) => (
              <img
                key={s.id}
                src={screenSrc(s.id)}
                alt={i === active ? `${s.title}, from the original Zia prototype` : ""}
                aria-hidden={i !== active}
                loading="lazy"
                decoding="async"
                className={cx(
                  "absolute inset-0 size-full object-cover transition-[opacity,transform] duration-500 ease-out",
                  i === active ? "scale-100 opacity-100" : "scale-[1.03] opacity-0",
                )}
              />
            ))}
          </PhoneFrame>
          <div className="mt-5 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous screen"
              className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition hover:border-line-strong hover:text-fg"
            >
              <ArrowLeft className="size-4" />
            </button>
            <span className="font-mono text-xs text-subtle" aria-live="polite">
              <span className="text-fg">{String(active + 1).padStart(2, "0")}</span> /{" "}
              {String(screens.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next screen"
              className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition hover:border-line-strong hover:text-fg"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>

        <div className="min-w-0">
          <div
            role="group"
            aria-label="Prototype screens"
            onKeyDown={onKey}
            className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:gap-1 lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {screens.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                className={cx(
                  "group flex shrink-0 snap-start items-start gap-3 rounded-xl border px-3.5 py-2.5 text-left transition lg:px-4 lg:py-3",
                  i === active
                    ? "border-accent/40 bg-accent/[0.08]"
                    : "border-line bg-surface hover:border-line-strong lg:border-transparent lg:bg-transparent lg:hover:bg-surface",
                )}
              >
                <span
                  className={cx(
                    "mt-0.5 font-mono text-[10px]",
                    i === active ? "text-accent" : "text-subtle",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span
                    className={cx(
                      "block text-sm font-semibold whitespace-nowrap lg:whitespace-normal",
                      i === active ? "text-fg" : "text-muted group-hover:text-fg",
                    )}
                  >
                    {s.title}
                  </span>
                  <span
                    className={cx(
                      "hidden overflow-hidden text-[13px] leading-relaxed text-muted transition-[max-height,opacity] duration-500 lg:block",
                      i === active ? "mt-1 max-h-24 opacity-100" : "max-h-0 opacity-0",
                    )}
                  >
                    {s.caption}
                  </span>
                </span>
              </button>
            ))}
          </div>

          <div className="mt-4 lg:hidden">
            <p className="font-display font-bold text-fg">{current.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">{current.caption}</p>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 lg:pl-4">
            {current.sample && <LabelPill label="illustrative" />}
            {current.sample && (
              <span className="text-xs text-subtle">Agent counts are sample data</span>
            )}
            <a
              href={screenSrc(current.id)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition hover:text-fg"
            >
              <Expand className="size-3.5" aria-hidden />
              View full size
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </Figure>
  );
}

const journey = [
  {
    title: "Access Zia",
    body: "Open the app to a single “Ask Zia” entry point, with integrations and agents one tap away.",
    screen: "home",
  },
  {
    title: "Connect business apps",
    body: "Browse Zoho apps by category and switch on the integrations Zia may use.",
    screen: "integrations",
  },
  {
    title: "Configure permissions",
    body: "Choose, app by app, which data Zia can read and which actions it can perform.",
    screen: "data-access",
  },
  {
    title: "Ask by chat or voice",
    body: "Type or speak a business question, request a report or set a reminder.",
    screen: "chat",
  },
  {
    title: "Create & manage agents",
    body: "Define a custom agent, link it to an app, set its permissions and see it listed on the agents dashboard.",
    screen: "create-agent",
  },
];

export function ZiaJourney() {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const play = () => {
    setPlaying(true);
    void videoRef.current?.play().catch(() => undefined);
  };
  return (
    <div className="grid gap-8 lg:grid-cols-[260px_1fr] lg:gap-12">
      <figure className="mx-auto w-full max-w-[240px] lg:max-w-none">
        <PhoneFrame>
          <video
            src={asset("projects/zia/walkthrough.mp4")}
            poster={asset("projects/zia/walkthrough-poster.webp")}
            controls={playing}
            muted
            playsInline
            preload="none"
            aria-label="Original Zia prototype walkthrough video"
            className="absolute inset-0 size-full bg-white object-contain"
            ref={videoRef}
          />
          {!playing && (
            <button
              type="button"
              onClick={play}
              className="group absolute inset-0 flex items-center justify-center bg-black/25 transition hover:bg-black/35"
              aria-label="Play prototype walkthrough video"
            >
              <span className="inline-flex size-16 items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--accent),var(--accent-2))] text-white shadow-[0_10px_40px_-6px_var(--glow)] transition group-hover:scale-105">
                <Play className="ml-0.5 size-6 fill-current" aria-hidden />
              </span>
            </button>
          )}
        </PhoneFrame>
        <figcaption className="mt-4 flex items-center justify-center gap-2 text-xs text-subtle">
          <LabelPill label="completed" />
          Prototype walkthrough · 0:54
        </figcaption>
      </figure>

      <ol className="relative space-y-3">
        {journey.map((step, i) => (
          <li
            key={step.title}
            className="relative flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 sm:gap-5 sm:p-5"
          >
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-accent/10 font-mono text-xs text-accent">
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-display font-bold text-fg">{step.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{step.body}</p>
            </div>
            <img
              src={screenSrc(step.screen)}
              alt=""
              loading="lazy"
              className="hidden h-24 w-auto shrink-0 rounded-lg border border-line-strong bg-white object-cover object-top shadow-sm sm:block"
            />
          </li>
        ))}
      </ol>
    </div>
  );
}

const assistants = [
  "ChatGPT · OpenAI",
  "Gemini · Google",
  "Perplexity AI",
  "Meta AI",
  "Claude · Anthropic",
  "Grok · xAI",
];

export function ZiaPositioning() {
  return (
    <Figure>
      <div className="grid gap-4 p-5 sm:p-8 md:grid-cols-2">
        <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
          <p className="eyebrow">Assistants reviewed</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {assistants.map((a) => (
              <li
                key={a}
                className="rounded-full border border-line bg-surface-strong px-3 py-1 text-xs text-muted"
              >
                {a}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            Most of these tools are <span className="text-fg">general-purpose</span> assistants.
          </p>
        </div>
        <div className="relative overflow-hidden rounded-2xl border border-accent/35 bg-[linear-gradient(140deg,color-mix(in_srgb,var(--accent)_14%,transparent),color-mix(in_srgb,var(--accent-2)_8%,transparent))] p-5 sm:p-6">
          <p className="eyebrow text-accent">Zia mobile concept</p>
          <p className="mt-3 font-display text-lg leading-snug font-bold text-fg">
            Business-specific productivity inside a unified SaaS ecosystem.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {[
              "Connected to the business apps where data already lives",
              "Custom agents with explicit read, write and execute permissions",
              "One mobile entry point for chat and voice",
            ].map((t) => (
              <li key={t} className="flex gap-2.5">
                <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Figure>
  );
}

const board = [
  {
    title: "MVP · Build first",
    tone: "blue" as const,
    items: [
      { t: "Mobile conversational interface", core: true },
      { t: "Selected application integrations", core: true },
      { t: "Basic Zia Agent management", core: true },
      { t: "Business information retrieval" },
      { t: "Contextual business assistance" },
    ],
  },
  {
    title: "Outside the initial MVP",
    tone: "gray" as const,
    items: [{ t: "Advanced automation" }],
  },
  {
    title: "Planned next explorations",
    tone: "violet" as const,
    items: [
      { t: "Additional AI-driven features" },
      { t: "Interactive high-fidelity prototypes" },
      { t: "Responsive web app design" },
    ],
  },
];

export function ZiaPrioritization() {
  return (
    <Figure
      label="proposed"
      caption="“Priority” marks the three capabilities I chose to lead the MVP."
    >
      <div className="grid gap-4 p-5 sm:p-8 md:grid-cols-[1.35fr_1fr_1fr]">
        {board.map((col) => {
          const t = tone[col.tone];
          return (
            <div key={col.title} className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
              <div className="flex items-center gap-2">
                <span className={cx("size-2 rounded-full", t.dot)} aria-hidden />
                <p className="eyebrow">{col.title}</p>
              </div>
              <ul className="mt-4 space-y-2">
                {col.items.map((it) => (
                  <li
                    key={it.t}
                    className="flex items-center justify-between gap-3 rounded-xl border border-line bg-bg-elev px-3.5 py-2.5 text-sm text-fg"
                  >
                    {it.t}
                    {"core" in it && it.core && (
                      <span
                        className={cx(
                          "rounded-full px-2 py-0.5 font-mono text-[9px] tracking-wider uppercase",
                          t.bg,
                          t.text,
                        )}
                      >
                        Priority
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Figure>
  );
}
