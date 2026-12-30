import { Link, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { AircraftCard } from "../components/AircraftCard";
import { HeroBand } from "../components/HeroBand";
import { EmptyState, SectionHeading } from "../components/ui";
import { countryById, getEntriesByCountry } from "../lib/catalog";
import { sortAircraft } from "../lib/search";
import { usePageTitle } from "../lib/usePageTitle";
import { NotFoundPage } from "./NotFoundPage";

export function CountryPage() {
  const { code } = useParams();
  const country = code ? countryById.get(code) : undefined;
  usePageTitle(country ? country.name.zh : "国家/地区未找到");

  if (!country) return <NotFoundPage />;

  const entries = sortAircraft(getEntriesByCountry(country.id), "first-flight-desc", null);
  const imageCount = entries.reduce((total, entry) => total + entry.imageCount, 0);
  const activeOrganizations = new Set(entries.flatMap((entry) => entry.organizationIds)).size;

  const description = (
    <>
      <p>
        原产或主要研制方为{country.name.zh}的机型档案。跨国联合项目可能同时出现在多个国家页面中；国家统计按公开资料标注，不等同于运营方清单。
      </p>
      {country.historical ? (
        <p className="mt-2 text-paper/45">
          历史国家/地区{country.period ? `（${country.period}）` : ""}：其航空工业遗产按当时国家实体归档。
        </p>
      ) : null}
    </>
  );

  return (
    <div>
      <HeroBand
        crumbs={[
          { label: "首页", to: "/" },
          { label: "机型图鉴", to: "/browse" },
          { label: country.name.zh },
        ]}
        kicker={country.historical ? "Historical country file" : "Country file"}
        title={country.name.zh}
        titleEn={country.name.en}
        description={description}
        meta={
          <div className="flex flex-wrap gap-x-9 gap-y-4">
            <div>
              <p className="tech-label text-[9px] text-ice/45">在录机型</p>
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
              <p className="tech-label text-[9px] text-ice/45">直接关联组织</p>
              <p className="mt-1 font-display text-4xl font-semibold leading-none text-paper">
                {activeOrganizations}
              </p>
            </div>
          </div>
        }
        actions={
          <Link
            to={`/browse?country=${country.id}`}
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
          title={`${country.name.zh}机型`}
          description="按首飞时间由新到旧排列。可以打开档案查看具体设计与迭代，或回到图鉴继续按类别与制造商组合筛选。"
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
              title="这个国家/地区暂无已发布机型"
              description="可以回到图鉴浏览全部机型，或者切换其他国家/地区。"
              action={
                <Link to="/browse" className="btn btn-primary">
                  浏览全部机型
                </Link>
              }
            />
          </div>
        )}
      </div>
    </div>
  );
}
