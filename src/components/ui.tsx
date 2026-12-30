import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, SearchX } from "lucide-react";
import type { Source } from "../lib/schema";
import { BASIS_LABELS, STATUS_LABELS } from "../lib/catalog";
import { CategoryGlyph } from "./CategoryGlyph";

export interface Crumb {
  label: string;
  to?: string;
}

export function Breadcrumbs({
  items,
  tone = "dark",
}: {
  items: Crumb[];
  tone?: "dark" | "light";
}) {
  const base = tone === "light" ? "text-paper/60" : "text-ink-faint";
  const current = tone === "light" ? "text-paper" : "text-ink";
  const hover = tone === "light" ? "hover:text-orange" : "hover:text-orange";
  return (
    <nav aria-label="面包屑" className={`flex flex-wrap items-center gap-1.5 ${base}`}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <span key={`${item.label}-${index}`} className="inline-flex items-center gap-1.5">
            {index > 0 ? <ChevronRight className="size-3 opacity-50" aria-hidden="true" /> : null}
            {item.to && !isLast ? (
              <Link to={item.to} className={`text-xs transition-colors ${hover}`}>
                {item.label}
              </Link>
            ) : (
              <span className={`text-xs ${isLast ? current : ""}`} aria-current={isLast ? "page" : undefined}>
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}

export function StatusBadge({
  status,
  tone = "dark",
  className,
}: {
  status: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  const inService = status === "in-service";
  const testing = status === "testing" || status === "prototype";
  const dotColor = inService
    ? "bg-emerald-500"
    : testing
      ? "bg-gold"
      : status === "cancelled" || status === "retired"
        ? "bg-ink-faint"
        : "bg-orange";
  const text = tone === "light" ? "text-paper" : "text-ink";
  const border = tone === "light" ? "border-ice/25" : "border-line";
  const bg = tone === "light" ? "bg-paper/5" : "bg-paper-light/60";
  return (
    <span
      className={`inline-flex items-center gap-2 border px-2.5 py-1 text-[11px] font-medium ${border} ${bg} ${text} ${className ?? ""}`}
    >
      <span className={`size-1.5 rounded-full ${dotColor}`} aria-hidden="true" />
      {STATUS_LABELS[status] ?? status}
    </span>
  );
}

export function BasisBadge({ basis }: { basis: string }) {
  if (basis === "official" || basis === "reported") return null;
  return (
    <span className="inline-flex border border-gold/50 bg-gold/10 px-1.5 py-0.5 text-[10px] font-medium text-orange-dark">
      {BASIS_LABELS[basis] ?? basis}
    </span>
  );
}

export function SourceRefs({
  ids,
  sources,
  tone = "dark",
  idPrefix = "source-",
}: {
  ids: string[];
  sources: Source[];
  tone?: "dark" | "light";
  idPrefix?: string;
}) {
  const uniqueIds = [...new Set(ids)];
  const refs = uniqueIds
    .map((id) => ({ id, index: sources.findIndex((source) => source.id === id) }))
    .filter((item) => item.index >= 0);

  if (refs.length === 0) return null;

  return (
    <span className="inline-flex flex-wrap items-center gap-x-1 gap-y-0.5 align-middle">
      <span
        className={`font-mono text-[10px] uppercase tracking-wider ${
          tone === "light" ? "text-paper/40" : "text-ink-faint"
        }`}
      >
        来源
      </span>
      {refs.map((item) => (
        <a
          key={item.id}
          href={`#${idPrefix}${item.id}`}
          className={`inline-flex h-4 min-w-4 items-center justify-center border px-1 font-mono text-[9px] leading-none transition-colors hover:border-orange hover:text-orange ${
            tone === "light"
              ? "border-ice/25 text-paper/60"
              : "border-line-strong/60 text-ink-soft"
          }`}
          aria-label={`查看来源 ${item.index + 1}`}
          title={`来源 ${item.index + 1}`}
        >
          {item.index + 1}
        </a>
      ))}
    </span>
  );
}

export function SectionHeading({
  index,
  kicker,
  title,
  description,
  tone = "dark",
  id,
}: {
  index?: string;
  kicker?: string;
  title: string;
  description?: string;
  tone?: "dark" | "light";
  id?: string;
}) {
  const titleColor = tone === "light" ? "text-paper" : "text-ink";
  const descColor = tone === "light" ? "text-paper/60" : "text-ink-soft";
  return (
    <div id={id} className="scroll-mt-28">
      <div className="flex items-center gap-3">
        {index ? (
          <span className="font-mono text-xs font-medium tracking-widest text-orange">{index}</span>
        ) : null}
        {kicker ? (
          <span
            className={`tech-label ${tone === "light" ? "text-ice/60" : "text-ink-faint"}`}
          >
            {kicker}
          </span>
        ) : null}
        <span
          className={`h-px flex-1 ${tone === "light" ? "bg-ice/20" : "bg-line"}`}
          aria-hidden="true"
        />
      </div>
      <h2 className={`mt-3 text-2xl font-bold tracking-tight sm:text-3xl ${titleColor}`}>{title}</h2>
      {description ? <p className={`mt-2 max-w-3xl text-sm leading-7 ${descColor}`}>{description}</p> : null}
    </div>
  );
}

export function ImageFallback({
  icon,
  label,
  dark = false,
  className,
}: {
  icon: string;
  label?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${
        dark ? "blueprint-grid text-ice" : "paper-grid bg-paper-deep text-ink-faint"
      } ${className ?? ""}`}
    >
      <div className="absolute inset-4 border border-current opacity-15" aria-hidden="true" />
      <CategoryGlyph icon={icon} className="relative size-28 opacity-45" />
      {label ? (
        <span
          className={`tech-label absolute bottom-4 left-4 text-[9px] ${dark ? "text-ice/50" : "text-ink-faint"}`}
        >
          {label}
        </span>
      ) : null}
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="panel flex flex-col items-center justify-center px-6 py-16 text-center">
      <span className="grid size-14 place-items-center border border-line text-ink-faint">
        <SearchX className="size-6" aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-xl font-bold">{title}</h3>
      {description ? <p className="mt-2 max-w-md text-sm leading-7 text-ink-soft">{description}</p> : null}
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}

export function Metric({
  label,
  value,
  hint,
  dark = false,
}: {
  label: string;
  value: ReactNode;
  hint?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div className={dark ? "text-paper" : "text-ink"}>
      <p className={`tech-label text-[10px] ${dark ? "text-ice/50" : "text-ink-faint"}`}>{label}</p>
      <p className="mt-1.5 font-display text-2xl font-semibold leading-none tracking-tight sm:text-3xl">
        {value}
      </p>
      {hint ? (
        <p className={`mt-2 text-[11px] leading-4 ${dark ? "text-paper/45" : "text-ink-faint"}`}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}
