import { useMemo, type ReactNode } from "react";
import { Check, RotateCcw } from "lucide-react";
import type { BrowseFilters } from "../lib/search";
import { hasActiveFilters } from "../lib/search";
import {
  aircraftIndex,
  categories,
  countries,
  organizations,
  STATUS_DESCRIPTIONS,
  STATUS_LABELS,
} from "../lib/catalog";

type FilterKey = "categories" | "countries" | "organizations" | "statuses" | "decades";

interface FilterPanelProps {
  filters: BrowseFilters;
  onChange: (next: BrowseFilters) => void;
  onClear: () => void;
}

function toggleValue(list: string[], value: string): string[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

function FilterGroup({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <fieldset className="border-t border-line pt-4">
      <legend className="sr-only">{label}</legend>
      <div className="flex items-center justify-between gap-3">
        <span className="tech-label text-[10px] text-ink-faint">{label}</span>
      </div>
      {hint ? <p className="mt-1.5 text-[11px] leading-4 text-ink-faint">{hint}</p> : null}
      <div className="mt-2.5">{children}</div>
    </fieldset>
  );
}

function CheckRow({
  checked,
  onChange,
  label,
  count,
  title,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
  count?: number;
  title?: string;
}) {
  return (
    <label
      className="group relative flex cursor-pointer items-center justify-between gap-3 py-1.5 text-[13px] text-ink-soft transition-colors hover:text-ink"
      title={title}
    >
      <span className="flex min-w-0 items-center gap-2.5">
        <input
          type="checkbox"
          className="peer sr-only"
          aria-label={label}
          checked={checked}
          onChange={onChange}
        />
        <span className="grid size-4 shrink-0 place-items-center border border-line-strong bg-paper-light text-transparent transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-orange">
          <Check className="size-3" strokeWidth={2.4} aria-hidden="true" />
        </span>
        <span className="truncate">{label}</span>
      </span>
      {count !== undefined ? (
        <span className="shrink-0 font-mono text-[10px] text-ink-faint">{count}</span>
      ) : null}
    </label>
  );
}

export function FilterPanel({ filters, onChange, onClear }: FilterPanelProps) {
  const counts = useMemo(() => {
    const categoryCounts = new Map<string, number>();
    const countryCounts = new Map<string, number>();
    const organizationCounts = new Map<string, number>();
    const statusCounts = new Map<string, number>();
    const decadeCounts = new Map<string, number>();

    for (const entry of aircraftIndex) {
      categoryCounts.set(entry.categoryId, (categoryCounts.get(entry.categoryId) ?? 0) + 1);
      for (const id of entry.countryIds) {
        countryCounts.set(id, (countryCounts.get(id) ?? 0) + 1);
      }
      for (const id of entry.organizationIdsWithAncestors) {
        organizationCounts.set(id, (organizationCounts.get(id) ?? 0) + 1);
      }
      statusCounts.set(entry.status, (statusCounts.get(entry.status) ?? 0) + 1);
      if (entry.firstFlightYear !== null) {
        const decade = String(Math.floor(entry.firstFlightYear / 10) * 10);
        decadeCounts.set(decade, (decadeCounts.get(decade) ?? 0) + 1);
      }
    }

    return { categoryCounts, countryCounts, organizationCounts, statusCounts, decadeCounts };
  }, []);

  const activeOrganizationIds = organizations
    .filter((organization) => (counts.organizationCounts.get(organization.id) ?? 0) > 0)
    .sort((a, b) => a.name.zh.localeCompare(b.name.zh, "zh-CN"));
  const activeCountryIds = countries
    .filter((country) => (counts.countryCounts.get(country.id) ?? 0) > 0)
    .sort(
      (a, b) =>
        (counts.countryCounts.get(b.id) ?? 0) - (counts.countryCounts.get(a.id) ?? 0) ||
        a.name.zh.localeCompare(b.name.zh, "zh-CN"),
    );
  const activeStatuses = Object.keys(STATUS_LABELS).filter(
    (status) => (counts.statusCounts.get(status) ?? 0) > 0,
  );
  const activeDecades = [...counts.decadeCounts.keys()]
    .map(Number)
    .sort((a, b) => b - a)
    .map(String);

  const update = (key: FilterKey, value: string) => {
    onChange({ ...filters, [key]: toggleValue(filters[key], value) });
  };

  const activeFilterCount =
    filters.categories.length +
    filters.countries.length +
    filters.organizations.length +
    filters.statuses.length +
    filters.decades.length;

  return (
    <div>
      <div className="flex items-center justify-between gap-3 pb-4">
        <div>
          <p className="tech-label text-[10px] text-ink-faint">Filters</p>
          <p className="mt-1 text-sm font-semibold">
            筛选条件{activeFilterCount > 0 ? ` · ${activeFilterCount}` : ""}
          </p>
        </div>
        {hasActiveFilters(filters) ? (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1.5 border border-line px-2 py-1.5 text-[11px] text-ink-soft transition-colors hover:border-ink hover:text-ink"
          >
            <RotateCcw className="size-3" aria-hidden="true" />
            清空
          </button>
        ) : null}
      </div>

      <FilterGroup label="类别 / Category">
        {categories.map((category) => (
          <CheckRow
            key={category.id}
            checked={filters.categories.includes(category.id)}
            onChange={() => update("categories", category.id)}
            label={category.name.zh}
            count={counts.categoryCounts.get(category.id) ?? 0}
          />
        ))}
      </FilterGroup>

      <FilterGroup label="国家 / 地区" hint="按原产或主要研制方统计，可多选。">
        {activeCountryIds.map((country) => (
          <CheckRow
            key={country.id}
            checked={filters.countries.includes(country.id)}
            onChange={() => update("countries", country.id)}
            label={country.name.zh}
            count={counts.countryCounts.get(country.id) ?? 0}
          />
        ))}
      </FilterGroup>

      <FilterGroup label="制造商 / 设计局" hint="选择集团时默认包含下属部门；如“臭鼬”隶属洛马。">
        <div className="hide-scrollbar max-h-64 overflow-y-auto pr-1">
          {activeOrganizationIds.map((organization) => (
            <CheckRow
              key={organization.id}
              checked={filters.organizations.includes(organization.id)}
              onChange={() => update("organizations", organization.id)}
              label={organization.name.zh}
              title={organization.name.en}
              count={counts.organizationCounts.get(organization.id) ?? 0}
            />
          ))}
        </div>
      </FilterGroup>

      <FilterGroup label="状态">
        {activeStatuses.map((status) => (
          <CheckRow
            key={status}
            checked={filters.statuses.includes(status)}
            onChange={() => update("statuses", status)}
            label={STATUS_LABELS[status] ?? status}
            title={STATUS_DESCRIPTIONS[status]}
            count={counts.statusCounts.get(status) ?? 0}
          />
        ))}
      </FilterGroup>

      <FilterGroup label="首飞年代">
        {activeDecades.map((decade) => (
          <CheckRow
            key={decade}
            checked={filters.decades.includes(decade)}
            onChange={() => update("decades", decade)}
            label={`${decade}s`}
            count={counts.decadeCounts.get(decade) ?? 0}
          />
        ))}
      </FilterGroup>

      <div className="mt-5 border-t border-line pt-4">
        <p className="text-[11px] leading-5 text-ink-faint">
          当前共 {aircraftIndex.length} 款档案。搜索结果与筛选条件会同步到地址栏，可以直接分享。
        </p>
      </div>
    </div>
  );
}
