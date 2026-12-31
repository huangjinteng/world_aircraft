import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowUpRight, SlidersHorizontal, X } from "lucide-react";
import { AircraftCard } from "../components/AircraftCard";
import { FilterPanel } from "../components/FilterPanel";
import { SearchInput } from "../components/SearchInput";
import { Breadcrumbs, EmptyState } from "../components/ui";
import {
  aircraftIndex,
  categoryById,
  countryById,
  organizationById,
  searchDocuments,
  STATUS_LABELS,
} from "../lib/catalog";
import {
  filterAircraft,
  searchAircraft,
  sortAircraft,
  type BrowseFilters,
  type SortKey,
} from "../lib/search";
import { usePageTitle } from "../lib/usePageTitle";

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "relevance", label: "相关度" },
  { value: "name", label: "名称 A–Z" },
  { value: "first-flight-desc", label: "首飞年份 · 新 → 旧" },
  { value: "first-flight-asc", label: "首飞年份 · 旧 → 新" },
  { value: "speed-desc", label: "最大速度 · 高 → 低" },
  { value: "ceiling-desc", label: "使用升限 · 高 → 低" },
  { value: "range-desc", label: "航程 · 远 → 近" },
  { value: "passengers-desc", label: "载客量 · 多 → 少" },
  { value: "payload-desc", label: "载弹量 · 多 → 少" },
];

const SORT_KEYS = new Set(SORT_OPTIONS.map((option) => option.value));

function parseList(params: URLSearchParams, key: string): string[] {
  return (params.get(key) ?? "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
}

function listLabel(key: keyof BrowseFilters, value: string): string {
  switch (key) {
    case "categories":
      return categoryById.get(value)?.name.zh ?? value;
    case "countries":
      return countryById.get(value)?.name.zh ?? value;
    case "organizations":
      return organizationById.get(value)?.name.zh ?? value;
    case "statuses":
      return STATUS_LABELS[value] ?? value;
    case "decades":
      return `${value}s`;
    default:
      return value;
  }
}

export function BrowsePage() {
  usePageTitle("机型图鉴");
  const [searchParams, setSearchParams] = useSearchParams();
  const [filterOpen, setFilterOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const q = searchParams.get("q") ?? "";
  const filters: BrowseFilters = {
    q,
    categories: parseList(searchParams, "cat"),
    countries: parseList(searchParams, "country"),
    organizations: parseList(searchParams, "org"),
    statuses: parseList(searchParams, "status"),
    decades: parseList(searchParams, "decade"),
  };
  const rawSort = searchParams.get("sort");
  const defaultSort: SortKey = q.trim() ? "relevance" : "name";
  const sort: SortKey = rawSort && SORT_KEYS.has(rawSort as SortKey) ? (rawSort as SortKey) : defaultSort;

  const queryResults = q.trim() ? searchAircraft(searchDocuments, q) : null;
  const matchedIds = queryResults ? new Set(queryResults.map((result) => result.entry.id)) : null;
  const relevance = queryResults ? new Map(queryResults.map((result) => [result.entry.id, result.score])) : null;
  const filtered = filterAircraft(aircraftIndex, filters, searchDocuments, matchedIds);
  const results = sortAircraft(filtered, sort, relevance);

  const listFilterCount =
    filters.categories.length +
    filters.countries.length +
    filters.organizations.length +
    filters.statuses.length +
    filters.decades.length;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (filterOpen && !dialog.open) dialog.showModal();
    if (!filterOpen && dialog.open) dialog.close();
  }, [filterOpen]);

  useEffect(() => {
    if (!filterOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [filterOpen]);

  const writeParams = (mutate: (params: URLSearchParams) => void, replace = false) => {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      mutate(next);
      return next;
    }, { replace });
  };

  const setQuery = (value: string) => {
    writeParams((params) => {
      if (value.trim()) params.set("q", value);
      else params.delete("q");
    }, true);
  };

  const setList = (key: keyof BrowseFilters, values: string[]) => {
    const paramKey = key === "categories" ? "cat" : key === "countries" ? "country" : key === "organizations" ? "org" : key === "statuses" ? "status" : "decade";
    writeParams((params) => {
      if (values.length > 0) params.set(paramKey, values.join(","));
      else params.delete(paramKey);
    });
  };

  const updateFilters = (nextFilters: BrowseFilters) => {
    writeParams((params) => {
      const mappings: [keyof BrowseFilters, string][] = [
        ["categories", "cat"],
        ["countries", "country"],
        ["organizations", "org"],
        ["statuses", "status"],
        ["decades", "decade"],
      ];
      for (const [key, paramKey] of mappings) {
        const values = nextFilters[key] as string[];
        if (values.length > 0) params.set(paramKey, values.join(","));
        else params.delete(paramKey);
      }
    });
  };

  const clearAll = () => {
    writeParams((params) => {
      for (const key of ["q", "cat", "country", "org", "status", "decade", "sort"]) {
        params.delete(key);
      }
    });
  };

  const setSort = (value: SortKey) => {
    writeParams((params) => {
      if (value === (q.trim() ? "relevance" : "name")) params.delete("sort");
      else params.set("sort", value);
    });
  };

  const removeValue = (key: keyof BrowseFilters, value: string) => {
    setList(key, (filters[key] as string[]).filter((item) => item !== value));
  };

  const activeChips: { key: keyof BrowseFilters; value: string; label: string }[] = [];
  for (const key of ["categories", "countries", "organizations", "statuses", "decades"] as const) {
    for (const value of filters[key]) {
      activeChips.push({ key, value, label: listLabel(key, value) });
    }
  }

  const conditionCount = listFilterCount + (q.trim() ? 1 : 0);

  return (
    <div>
      <div className="site-frame pt-7">
        <Breadcrumbs items={[{ label: "首页", to: "/" }, { label: "机型图鉴" }]} />

        <div className="mt-6 border-b border-line pb-8">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs tracking-widest text-orange">ARCHIVE INDEX</span>
                <span className="h-px w-16 bg-line" aria-hidden="true" />
              </div>
              <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">机型图鉴</h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-ink-soft">
                全局浏览全部机型，或按类别、国家/地区、制造商/设计局、状态与首飞年代组合筛选。搜索会同时匹配名称、别名、厂商与武器。
              </p>
            </div>

            <div className="w-full lg:max-w-md">
              <SearchInput
                value={q}
                onChange={setQuery}
                showSubmit={false}
                placeholder="搜索机型、别名、国家、制造商或武器……"
                ariaLabel="在图鉴中搜索"
              />
              <p className="mt-2 text-[11px] leading-5 text-ink-faint">
                试试“臭鼬”“图波列夫”“歼-20S”或“反舰”。
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="site-frame py-8">
        <div className="grid gap-8 lg:grid-cols-[17.5rem_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto border border-line bg-paper-light/55 p-5">
              <FilterPanel
                filters={filters}
                onChange={updateFilters}
                onClear={clearAll}
              />
            </div>
          </aside>

          <section aria-label="检索结果">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
              <p className="text-sm text-ink-soft">
                共 <span className="font-mono font-medium text-ink">{results.length}</span> 款
                {q.trim() ? (
                  <>
                    {" "}匹配 <span className="font-medium text-ink">“{q.trim()}”</span>
                  </>
                ) : (
                  " 机型"
                )}
              </p>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 border border-line-strong bg-paper-light px-3 py-2 text-xs font-medium lg:hidden"
                  onClick={() => setFilterOpen(true)}
                  aria-haspopup="dialog"
                >
                  <SlidersHorizontal className="size-3.5" aria-hidden="true" />
                  筛选{listFilterCount > 0 ? ` · ${listFilterCount}` : ""}
                </button>

                <label className="flex items-center gap-2 text-xs text-ink-faint">
                  <span className="tech-label text-[9px]">排序</span>
                  <select
                    value={sort}
                    onChange={(event) => setSort(event.target.value as SortKey)}
                    className="border border-line-strong bg-paper-light px-2.5 py-2 text-xs text-ink outline-none focus:border-ink"
                  >
                    {SORT_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            {activeChips.length > 0 || q.trim() ? (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {q.trim() ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="inline-flex items-center gap-1.5 border border-ink bg-ink px-2.5 py-1.5 text-[11px] text-paper transition-colors hover:border-orange hover:bg-orange"
                  >
                    搜索：{q.trim()}
                    <X className="size-3" aria-hidden="true" />
                  </button>
                ) : null}
                {activeChips.map((chip) => (
                  <button
                    key={`${chip.key}-${chip.value}`}
                    type="button"
                    onClick={() => removeValue(chip.key, chip.value)}
                    className="inline-flex items-center gap-1.5 border border-line-strong bg-paper-light/70 px-2.5 py-1.5 text-[11px] text-ink-soft transition-colors hover:border-orange hover:text-orange-dark"
                  >
                    {chip.label}
                    <X className="size-3" aria-hidden="true" />
                  </button>
                ))}
                {conditionCount > 0 ? (
                  <button
                    type="button"
                    onClick={clearAll}
                    className="ml-1 text-[11px] text-ink-faint underline decoration-line underline-offset-4 transition-colors hover:text-orange-dark"
                  >
                    清除全部
                  </button>
                ) : null}
              </div>
            ) : null}

            {results.length > 0 ? (
              <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {results.map((entry) => (
                  <AircraftCard key={entry.id} entry={entry} />
                ))}
              </div>
            ) : (
              <div className="mt-6">
                <EmptyState
                  title="没有符合条件的机型"
                  description="可以尝试减少筛选条件、换一个关键词，或者回到全部机型重新浏览。"
                  action={
                    <button type="button" onClick={clearAll} className="btn btn-primary">
                      清空全部条件
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </button>
                  }
                />
              </div>
            )}
          </section>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="m-0 ml-auto h-dvh max-h-none w-[min(100vw,25rem)] border-0 bg-paper p-0 text-ink shadow-2xl backdrop:bg-navy-deep/70"
        aria-labelledby="mobile-filter-title"
        onClose={() => setFilterOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setFilterOpen(false);
        }}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <div>
              <p className="tech-label text-[10px] text-ink-faint">Filters</p>
              <h2 id="mobile-filter-title" className="mt-1 text-xl font-bold">
                筛选机型
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setFilterOpen(false)}
              className="grid size-9 place-items-center border border-line text-ink-soft"
              aria-label="关闭筛选"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-4">
            <FilterPanel
              filters={filters}
              onChange={updateFilters}
              onClear={clearAll}
            />
          </div>

          <div className="border-t border-line bg-paper-light/60 p-4">
            <button
              type="button"
              className="btn btn-primary w-full"
              onClick={() => setFilterOpen(false)}
            >
              查看 {results.length} 款结果
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
