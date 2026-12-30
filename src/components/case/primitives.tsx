import type { CSSProperties, ReactNode } from "react";
import { labelInfo, type Label } from "../../projects";
import { cx } from "../ui";

export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

const labelTone: Record<Label, string> = {
  completed: "border-accent-3/30 bg-accent-3/10 text-accent-3",
  research: "border-accent/30 bg-accent/10 text-accent",
  proposed: "border-accent-2/35 bg-accent-2/10 text-accent-2",
  hypothesis: "border-warn/35 bg-warn/10 text-warn",
  illustrative: "border-line-strong bg-surface-strong text-muted",
};

export function LabelPill({ label, className }: { label: Label; className?: string }) {
  return (
    <span
      title={labelInfo[label].meaning}
      className={cx(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.12em] whitespace-nowrap uppercase",
        labelTone[label],
        className,
      )}
    >
      <span className="size-1 rounded-full bg-current" aria-hidden />
      {labelInfo[label].text}
    </span>
  );
}

/** Framed container for diagrams and galleries. */
export function Figure({
  children,
  caption,
  label,
  className,
}: {
  children: ReactNode;
  caption?: string;
  label?: Label;
  className?: string;
}) {
  return (
    <figure
      className={cx(
        "relative overflow-hidden rounded-2xl border border-line bg-bg-elev",
        className,
      )}
    >
      <div
        className="bg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_50%_0%,#000_10%,transparent_70%)]"
        aria-hidden
      />
      <div className="relative">{children}</div>
      {(caption || label) && (
        <figcaption className="relative flex flex-wrap items-center gap-2 border-t border-line px-5 py-3 text-xs text-subtle">
          {label && <LabelPill label={label} />}
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export function PhoneFrame({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      style={style}
      className={cx(
        !className?.includes("absolute") && "relative",
        "rounded-[2.1rem] border border-white/12 bg-[#0d0f14] p-[7px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.75),inset_0_0_0_1px_rgba(255,255,255,0.04)]",
        className,
      )}
    >
      <div className="relative aspect-[390/844] overflow-hidden rounded-[1.65rem] bg-white">
        {children}
      </div>
    </div>
  );
}

/** Owner / category colour tokens shared by the architecture diagrams. */
export const tone = {
  cyan: {
    text: "text-accent-3",
    border: "border-accent-3/40",
    bg: "bg-accent-3/10",
    dot: "bg-accent-3",
  },
  blue: { text: "text-accent", border: "border-accent/40", bg: "bg-accent/10", dot: "bg-accent" },
  violet: {
    text: "text-accent-2",
    border: "border-accent-2/40",
    bg: "bg-accent-2/10",
    dot: "bg-accent-2",
  },
  amber: { text: "text-warn", border: "border-warn/40", bg: "bg-warn/10", dot: "bg-warn" },
  gray: {
    text: "text-muted",
    border: "border-line-strong",
    bg: "bg-surface-strong",
    dot: "bg-muted",
  },
} as const;
export type Tone = keyof typeof tone;
