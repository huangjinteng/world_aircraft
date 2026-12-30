import { Link, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { AircraftCard } from "../components/AircraftCard";
import { HeroBand } from "../components/HeroBand";
import { EmptyState, SectionHeading } from "../components/ui";
import {
  aircraftIndex,
  categoryBySlug,
  getCategoryCount,
  getEntriesByCategory,
} from "../lib/catalog";
import { sortAircraft } from "../lib/search";
import { usePageTitle } from "../lib/usePageTitle";
import { NotFoundPage } from "./NotFoundPage";

export function CategoryPage() {
  const { slug } = useParams();
  const category = slug ? categoryBySlug.get(slug) : undefined;
  usePageTitle(category ? category.name.zh : "类别未找到");

  if (!category) return <NotFoundPage />;

  const entries = sortAircraft(getEntriesByCategory(category.id), "first-flight-desc", null);
  const imageCount = entries.reduce((total, entry) => total + entry.imageCount, 0);
  const countryCount = new Set(entries.flatMap((entry) => entry.countryIds)).size;
  const organizationCount = new Set(
    entries.flatMap((entry) => entry.organizationIdsWithAncestors),
  ).size;

  return (
    <div>
      <HeroBand
        crumbs={[
          { label: "首页", to: "/" },
          { label: "分类", to: "/categories" },
          { label: category.name.zh },
        ]}
        kicker={`Category file / ${String(category.order).padStart(2, "0")}`}
        title={category.name.zh}
        titleEn={category.name.en}
        glyph={category.icon}
        description={
          <>
            <p>{category.description}</p>
            <p className="mt-2 text-paper/45">{category.tagline}</p>
          </>
        }
        meta={
          <div className="flex flex-wrap gap-x-9 gap-y-4">
            <div>
              <p className="tech-label text-[9px] text-ice/45">已建档机型</p>
              <p className="mt-1 font-display text-4xl font-semibold leading-none text-paper">
                {entries.length}
              </p>
            </div>
            <div>
              <p className="tech-label text-[9px] text-ice/45">本地图片</p>
              <p className="mt-1 font-display text-4xl font-semibold leading-none text-paper">
                {imageCount}
              </p>
            </div>
            <div>
              <p className="tech-label text-[9px] text-ice/45">国家 / 地区</p>
              <p className="mt-1 font-display text-4xl font-semibold leading-none text-paper">
                {countryCount}
              </p>
            </div>
            <div>
              <p className="tech-label text-[9px] text-ice/45">组织层级</p>
              <p className="mt-1 font-display text-4xl font-semibold leading-none text-paper">
                {organizationCount}
              </p>
            </div>
          </div>
        }
        actions={
          <Link
            to={`/browse?cat=${category.id}`}
            className="btn btn-primary bg-paper-light text-navy hover:bg-orange"
          >
            在筛选器中打开
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        }
      />

      <div className="site-frame py-12 sm:py-16">
        <SectionHeading
          kicker="Archive list"
          title={`${category.name.zh}档案`}
          description="按首飞时间由新到旧排列。打开任意机型可查看性能包线、乘员、动力系统、武器、图集与完整家族时间线。"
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
              title="这个类别还没有已发布机型"
              description="可以先在图鉴中浏览其他类别，或者运行数据校验脚本补充档案。"
              action={
                <Link to="/browse" className="btn btn-primary">
                  浏览全部机型
                </Link>
              }
            />
          </div>
        )}

        <div className="mt-10 border-t border-line pt-5 text-[11px] leading-6 text-ink-faint">
          当前类别共有 {getCategoryCount(category.id)} 款档案，占全部 {aircraftIndex.length} 款机型的{" "}
          {aircraftIndex.length > 0
            ? Math.round((getCategoryCount(category.id) / aircraftIndex.length) * 100)
            : 0}
          %。
        </div>
      </div>
    </div>
  );
}
