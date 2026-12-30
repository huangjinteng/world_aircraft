import { Link, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { AircraftCard } from "../components/AircraftCard";
import { FamilyTimeline } from "../components/FamilyTimeline";
import { HeroBand } from "../components/HeroBand";
import { SourceList } from "../components/SourceList";
import { SectionHeading, SourceRefs } from "../components/ui";
import {
  categoryById,
  getEntriesByFamily,
  getFamily,
} from "../lib/catalog";
import { sortAircraft } from "../lib/search";
import { usePageTitle } from "../lib/usePageTitle";
import { NotFoundPage } from "./NotFoundPage";

export function FamilyPage() {
  const { id } = useParams();
  const family = id ? getFamily(id) : undefined;
  usePageTitle(family ? family.name.zh : "家族未找到");

  if (!family) return <NotFoundPage />;

  const entries = sortAircraft(getEntriesByFamily(family.id), "first-flight-asc", null);
  const imageCount = entries.reduce((total, entry) => total + entry.imageCount, 0);
  const category = entries[0] ? categoryById.get(entries[0].categoryId) : undefined;

  return (
    <div>
      <HeroBand
        crumbs={[
          { label: "首页", to: "/" },
          { label: "机型图鉴", to: "/browse" },
          { label: family.name.zh },
        ]}
        kicker="Family file"
        title={family.name.zh}
        titleEn={family.name.en}
        glyph={category?.icon}
        description={<p>{family.summary}</p>}
        meta={
          <div className="flex flex-wrap gap-x-9 gap-y-4">
            <div>
              <p className="tech-label text-[9px] text-ice/45">时间线条目</p>
              <p className="mt-1 font-display text-4xl font-semibold leading-none text-paper">
                {family.timeline.length}
              </p>
            </div>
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
          </div>
        }
        actions={
          <Link to="/browse" className="btn btn-primary bg-paper-light text-navy hover:bg-orange">
            打开机型图鉴
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        }
      />

      <div className="site-frame py-12 sm:py-16">
        <SectionHeading
          kicker="Lineage"
          title="迭代时间线"
          description="从原型、验证机、量产改进型到未采用的计划方案，尽量按时间顺序呈现。带“可打开档案”的条目已有完整技术档案。"
        />
        <div className="mt-7">
          <FamilyTimeline family={family} />
        </div>
        <div className="mt-4">
          <SourceRefs
            ids={family.sources.map((source) => source.id)}
            sources={family.sources}
            idPrefix="family-source-"
          />
        </div>

        {entries.length > 0 ? (
          <div className="mt-16">
            <SectionHeading kicker="Archive list" title="已建档机型" />
            <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {entries.map((entry) => (
                <AircraftCard key={entry.id} entry={entry} />
              ))}
            </div>
          </div>
        ) : null}

        <div className="mt-16">
          <SectionHeading kicker="Sources" title="家族沿革来源" />
          <div className="mt-6">
            <SourceList sources={family.sources} idPrefix="family-source-" />
          </div>
        </div>
      </div>
    </div>
  );
}
