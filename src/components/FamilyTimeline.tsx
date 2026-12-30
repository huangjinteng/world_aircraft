import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Family } from "../lib/schema";
import { StatusBadge } from "./ui";

export function FamilyTimeline({
  family,
  currentAircraftId,
}: {
  family: Family;
  currentAircraftId?: string;
}) {
  return (
    <ol className="border border-line bg-paper-light/35">
      {family.timeline.map((variant, index) => {
        const isCurrent = variant.aircraftId === currentAircraftId;
        return (
          <li
            key={variant.id}
            className={`grid gap-3 border-b border-line p-4 last:border-b-0 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-5 sm:p-5 ${
              isCurrent ? "bg-orange/5" : ""
            }`}
          >
            <div className="flex items-start justify-between sm:block">
              <span className="font-mono text-xs tracking-wider text-ink-faint">
                {variant.year ? variant.year.slice(0, 4) : "—"}
              </span>
              <span className="font-mono text-[10px] text-ink-faint sm:mt-2 sm:block">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3
                  className={`text-lg font-bold leading-tight ${
                    isCurrent ? "text-orange-dark" : "text-ink"
                  }`}
                >
                  {variant.designation}
                </h3>
                <StatusBadge status={variant.status} />
                {isCurrent ? (
                  <span className="border border-orange/50 bg-orange/10 px-2 py-0.5 text-[10px] font-medium text-orange-dark">
                    当前档案
                  </span>
                ) : null}
              </div>
              {variant.designationEn ? (
                <p className="mt-0.5 font-display text-[13px] uppercase tracking-wide text-ink-faint">
                  {variant.designationEn}
                </p>
              ) : null}
              <p className="mt-2 text-sm leading-6 text-ink-soft">{variant.summary}</p>
              {variant.aircraftId && !isCurrent ? (
                <Link
                  to={`/aircraft/${variant.aircraftId}`}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-teal transition-colors hover:text-orange-dark"
                >
                  打开该型号的完整档案
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              ) : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
