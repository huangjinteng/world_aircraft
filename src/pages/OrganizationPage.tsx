import { Link, useParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { AircraftCard } from "../components/AircraftCard";
import { HeroBand } from "../components/HeroBand";
import { EmptyState, SectionHeading } from "../components/ui";
import {
  getCountry,
  getEntriesByOrganization,
  getOrganization,
  getOrganizationChildren,
  getOrganizationCount,
  getOrganizationParent,
  ORGANIZATION_KIND_LABELS,
} from "../lib/catalog";
import { sortAircraft } from "../lib/search";
import { usePageTitle } from "../lib/usePageTitle";
import { NotFoundPage } from "./NotFoundPage";

export function OrganizationPage() {
  const { id } = useParams();
  const organization = id ? getOrganization(id) : undefined;
  usePageTitle(organization ? organization.name.zh : "组织未找到");

  if (!organization) return <NotFoundPage />;

  const parent = getOrganizationParent(organization);
  const children = getOrganizationChildren(organization.id);
  const entries = sortAircraft(
    getEntriesByOrganization(organization.id),
    "first-flight-desc",
    null,
  );
  const countryNames = organization.countryIds
    .map((countryId) => getCountry(countryId)?.name.zh)
    .filter(Boolean);
  const kindLabel = ORGANIZATION_KIND_LABELS[organization.kind] ?? organization.kind;
  const childCount = children.filter((child) => getOrganizationCount(child.id) > 0).length;

  return (
    <div>
      <HeroBand
        crumbs={[
          { label: "首页", to: "/" },
          { label: "制造商", to: "/manufacturers" },
          { label: organization.name.zh },
        ]}
        kicker={`Organization file / ${kindLabel}`}
        title={organization.name.zh}
        titleEn={organization.name.en}
        description={
          <p>
            {organization.notes ??
              `${organization.name.zh} 的机型档案。这里按主承包商、设计方与部门层级归档；选择上级组织时会包含其下属部门。`}
          </p>
        }
        meta={
          <div className="flex flex-wrap gap-x-9 gap-y-4">
            <div>
              <p className="tech-label text-[9px] text-ice/45">在录机型</p>
              <p className="mt-1 font-display text-4xl font-semibold leading-none text-paper">
                {entries.length}
              </p>
            </div>
            <div>
              <p className="tech-label text-[9px] text-ice/45">下属部门</p>
              <p className="mt-1 font-display text-4xl font-semibold leading-none text-paper">
                {childCount}
              </p>
            </div>
            <div>
              <p className="tech-label text-[9px] text-ice/45">国家 / 地区</p>
              <p className="mt-1 font-display text-4xl font-semibold leading-none text-paper">
                {countryNames.length}
              </p>
            </div>
          </div>
        }
        actions={
          <Link
            to={`/browse?org=${organization.id}`}
            className="btn btn-primary bg-paper-light text-navy hover:bg-orange"
          >
            在筛选器中打开
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        }
      />

      <div className="site-frame py-12 sm:py-16">
        <div className="grid gap-4 border border-line bg-paper-light/45 p-5 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="tech-label text-[9px] text-ink-faint">类型</p>
            <p className="mt-2 text-sm text-ink">{kindLabel}</p>
          </div>
          <div>
            <p className="tech-label text-[9px] text-ink-faint">国家 / 地区</p>
            <p className="mt-2 text-sm text-ink">{countryNames.join(" · ") || "—"}</p>
          </div>
          <div>
            <p className="tech-label text-[9px] text-ink-faint">成立</p>
            <p className="mt-2 font-mono text-sm text-ink">{organization.founded ?? "—"}</p>
          </div>
          <div>
            <p className="tech-label text-[9px] text-ink-faint">上级组织</p>
            {parent ? (
              <Link
                to={`/manufacturer/${parent.id}`}
                className="mt-2 inline-flex items-center gap-1 text-sm text-teal transition-colors hover:text-orange-dark"
              >
                {parent.name.zh}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            ) : (
              <p className="mt-2 text-sm text-ink">—</p>
            )}
          </div>
          {organization.aliases.length > 0 ? (
            <div className="sm:col-span-2 lg:col-span-4">
              <p className="tech-label text-[9px] text-ink-faint">检索别名</p>
              <p className="mt-2 text-sm text-ink-soft">{organization.aliases.join(" · ")}</p>
            </div>
          ) : null}
        </div>

        {children.length > 0 ? (
          <div className="mt-4">
            <p className="tech-label mb-3 text-[10px] text-ink-faint">下属部门 / 关联组织</p>
            <div className="flex flex-wrap gap-2">
              {children.map((child) => (
                <Link
                  key={child.id}
                  to={`/manufacturer/${child.id}`}
                  className="inline-flex items-center gap-2 border border-line bg-paper-light/55 px-3 py-2 text-xs text-ink-soft transition-colors hover:border-ink hover:text-ink"
                >
                  {child.name.zh}
                  <span className="font-mono text-[10px] text-ink-faint">
                    {getOrganizationCount(child.id)}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ) : null}

        <div className="mt-12">
          <SectionHeading
            kicker="Archive list"
            title={`${organization.name.zh} 机型`}
            description={
              children.length > 0
                ? "此列表包含该组织及其下属部门研制的已建档机型。同一架飞机可能同时关联多个合作方。"
                : "该组织直接参与研制的已建档机型。"
            }
          />

          {entries.length > 0 ? (
            <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {entries.map((entry) => (
                <AircraftCard key={entry.id} entry={entry} />
              ))}
            </div>
          ) : (
            <div className="mt-7">
              <EmptyState
                title="暂无已发布的关联机型"
                description="可以回到制造商目录，或者在图鉴中按其他国家与类别浏览。"
                action={
                  <Link to="/manufacturers" className="btn btn-primary">
                    返回制造商目录
                  </Link>
                }
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
