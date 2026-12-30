import { ExternalLink } from "lucide-react";
import type { Source } from "../lib/schema";
import { SOURCE_TYPE_LABELS } from "../lib/catalog";

export function SourceList({
  sources,
  idPrefix = "source-",
}: {
  sources: Source[];
  idPrefix?: string;
}) {
  return (
    <ol className="border border-line bg-paper-light/45">
      {sources.map((source, index) => (
        <li
          key={source.id}
          id={`${idPrefix}${source.id}`}
          className="grid scroll-mt-28 gap-3 border-b border-line p-4 last:border-b-0 sm:grid-cols-[2.5rem_minmax(0,1fr)_auto] sm:gap-4"
        >
          <span className="font-mono text-xs text-orange">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-medium leading-6 text-ink">{source.title}</p>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-ink-faint">
              {source.publisher ? <span>{source.publisher}</span> : null}
              <span className="border border-line bg-paper-light px-1.5 py-0.5 text-[10px]">
                {SOURCE_TYPE_LABELS[source.type] ?? source.type}
              </span>
              <span className="font-mono">访问于 {source.accessedAt}</span>
              {source.revision ? <span className="font-mono">rev. {source.revision}</span> : null}
            </div>
          </div>
          <a
            href={source.url}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex h-fit items-center gap-1.5 text-xs text-ink-soft transition-colors hover:text-orange-dark"
          >
            打开来源
            <ExternalLink className="size-3" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ol>
  );
}
