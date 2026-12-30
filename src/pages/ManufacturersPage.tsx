import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { HeroBand } from "../components/HeroBand";
import { SearchInput } from "../components/SearchInput";
import { EmptyState, SectionHeading } from "../components/ui";
import {
  countActiveCountries,
  getCountry,
  getOrganizationCount,
  getOrganizationParent,
  ORGANIZATION_KIND_LABELS,
  organizations,
} from "../lib/catalog";
import { usePageTitle } from "../lib/usePageTitle";

function normalize(value: string) {
  return value
    .normalize("NFKD")
    .replace(/\p{M}+/gu, "")
    .toLowerCase();
}

export function ManufacturersPage() {
  usePageTitle("制造商与设计局");
  const [query, setQuery] = useState("");

  const activeOrganizations = organizations
    .filter((organization) => getOrganizationCount(organization.id) > 0)
    .sort((a, b) => a.name.zh.localeCompare(b.name.zh, "zh-CN"));

  const q = normalize(query.trim());
  const filtered = q
    ? activeOrganizations.filter((organization) => {
        const haystack = normalize(
          [
            organization.name.zh,
            organization.name.en,
            ...organization.aliases,
            ...organization.countryIds.map((id) => getCountry(id)?.name.zh ?? ""),
          ].join(" "),
        );
        return haystack.includes(q);
      })
    : activeOrganizations;

  return (
    <div>
      <HeroBand
        crumbs={[{ label: "首页", to: "/" }, { label: "制造商" }]}
        kicker="Organizations"
        title="制造商与设计局"
        titleEn="Manufacturers & design bureaus"
        description="按主承包商、设计方与部门层级归档。选择集团时默认包含下属部门：例如洛克希德·马丁包含“臭鼬工厂”，联合航空制造集团包含图波列夫、苏霍伊与伊留申。"
        meta={
          <div className="flex flex-wrap gap-x-9 gap-y-4">
            <div>
              <p className="tech-label text-[9px] text-ice/45">在录组织</p>
              <p className="mt-1 font-display text-4xl font-semibold leading-none text-paper">
                {activeOrganizations.length}
              </p>
            </div>
            <div>
              <p className="tech-label text-[9px] text-ice/45">关联国家 / 地区</p>
              <p className="mt-1 font-display text-4xl font-semibold leading-none text-paper">
                {countActiveCountries()}
              </p>
            </div>
          </div>
        }
        actions={
          <Link to="/browse" className="btn btn-primary bg-paper-light text-navy hover:bg-orange">
            在筛选器中检索
          </Link>
        }
      />

      <div className="site-frame py-12 sm:py-16">
        <SectionHeading
          kicker="Directory"
          title="组织目录"
          description="目录支持中文名、英文名与别名检索。打开组织页面可查看它（含下属部门）的全部在录机型。"
        />

        <div className="mt-6 max-w-xl">
          <SearchInput
            value={query}
            onChange={setQuery}
            showSubmit={false}
            placeholder="搜索组织，例如“臭鼬”“图波列夫”或“Lockheed”"
            ariaLabel="搜索制造商与设计局"
          />
        </div>

        <p className="mt-4 text-xs text-ink-faint">
          显示 {filtered.length} / {activeOrganizations.length} 个组织
        </p>

        {filtered.length > 0 ? (
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((organization) => {
              const parent = getOrganizationParent(organization);
              return (
                <Link
                  key={organization.id}
                  to={`/manufacturer/${organization.id}`}
                  className="group flex flex-col border border-line bg-paper-light/50 p-4 transition-all hover:-translate-y-0.5 hover:border-ink hover:bg-paper-light sm:p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="tech-label text-[9px] text-ink-faint">
                      {ORGANIZATION_KIND_LABELS[organization.kind] ?? organization.kind}
                    </p>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-faint">
                      {getOrganizationCount(organization.id)} 款
                      <ArrowUpRight
                        className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                  <h2 className="mt-3 text-lg font-bold leading-tight transition-colors group-hover:text-orange-dark">
                    {organization.name.zh}
                  </h2>
                  <p className="mt-1 font-display text-[13px] uppercase tracking-wide text-ink-faint">
                    {organization.name.en}
                  </p>
                  {organization.aliases.length > 0 ? (
                    <p className="mt-2 line-clamp-2 text-[11px] leading-5 text-ink-soft">
                      别名：{organization.aliases.slice(0, 3).join(" · ")}
                    </p>
                  ) : null}
                  <div className="mt-auto pt-4">
                    <p className="text-[11px] text-ink-faint">
                      {parent ? `隶属 ${parent.name.zh}` : "独立组织 / 集团"}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="mt-5">
            <EmptyState
              title="没有找到匹配的组织"
              description="可以尝试中文名、英文名或别名；也可以回到图鉴里按制造商筛选。"
              action={
                <button type="button" onClick={() => setQuery("")} className="btn btn-primary">
                  清空搜索
                </button>
              }
            />
          </div>
        )}
      </div>
    </div>
  );
}
