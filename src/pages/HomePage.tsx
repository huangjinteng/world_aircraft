import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Globe,
  Images,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { AircraftCard } from "../components/AircraftCard";
import { CategoryGlyph } from "../components/CategoryGlyph";
import { SearchInput } from "../components/SearchInput";
import { ImageFallback, SectionHeading, StatusBadge } from "../components/ui";
import {
  aircraftIndex,
  aircraftIndexById,
  categories,
  countActiveCountries,
  countActiveOrganizations,
  families,
  getCategoryCount,
  getFeaturedAircraft,
  getOrganization,
  getOrganizationCount,
} from "../lib/catalog";
import { formatAltitudeNumber, formatKmhNumber, formatMassKg } from "../lib/units";
import { usePageTitle } from "../lib/usePageTitle";

const QUICK_SEARCHES = [
  { label: "歼-20S", query: "歼-20S" },
  { label: "运-20B", query: "运-20B" },
  { label: "臭鼬工厂", query: "臭鼬" },
  { label: "图波列夫", query: "图波列夫" },
  { label: "F-35B", query: "F-35B" },
];

const FEATURED_PRIORITY = [
  "b737-800",
  "j-10a",
  "j-11b",
  "c-5m",
  "b-2a-block-30",
  "b-17g",
  "j-20s",
  "j-20a",
  "y-20b",
  "j-35a",
  "kj-3000",
  "j-16d",
  "f-35b",
  "f-22a",
];

const HERO_PRIORITY = ["j-20s", "j-20a", "y-20b", "j-35a", "f-35b", "f-22a"];

const ORGANIZATION_SPOTLIGHT = [
  "chengdu-aircraft",
  "shenyang-aircraft",
  "xian-aircraft",
  "lockheed-martin-skunk-works",
  "boeing",
  "airbus",
  "tupolev",
  "sukhoi",
  "mikoyan-gurevich",
  "antonov",
  "dassault",
  "comac",
];

export function HomePage() {
  usePageTitle("世界飞机大全 · 世界飞机技术档案");
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const heroEntry =
    HERO_PRIORITY.map((id) => aircraftIndexById.get(id)).find((entry) => entry?.hero) ??
    aircraftIndex.find((entry) => entry.hero) ??
    aircraftIndex[0];
  const heroCategory = heroEntry
    ? categories.find((category) => category.id === heroEntry.categoryId)
    : undefined;
  const featured = getFeaturedAircraft(FEATURED_PRIORITY, 6);
  const chineseCount = aircraftIndex.filter((entry) => entry.countryIds.includes("cn")).length;
  const imageCount = aircraftIndex.reduce((total, entry) => total + entry.imageCount, 0);

  const organizations = ORGANIZATION_SPOTLIGHT.map((id) => getOrganization(id)).filter(
    (organization): organization is NonNullable<typeof organization> =>
      Boolean(organization) && getOrganizationCount(organization!.id) > 0,
  );

  const onSearch = () => {
    const q = query.trim();
    navigate(q ? `/browse?q=${encodeURIComponent(q)}` : "/browse");
  };

  return (
    <div>
      <section className="relative isolate overflow-hidden bg-navy text-paper">
        <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-90" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-48 top-0 h-[42rem] w-[42rem] rounded-full bg-teal/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-orange/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="site-frame relative grid gap-12 py-14 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-14 lg:py-20">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 border border-ice/25 px-2.5 py-1.5">
                <span className="size-1.5 rounded-full bg-orange" aria-hidden="true" />
                <span className="tech-label text-[9px] text-ice/70">Archive edition 2026</span>
              </span>
              <span className="tech-label text-[9px] text-ice/40">
                {aircraftIndex.length} entries / {families.length} families
              </span>
            </div>

            <h1 className="mt-7 text-[clamp(3.4rem,9vw,6.9rem)] font-black leading-[0.88] tracking-[-0.045em]">
              世界飞机
              <br />
              <span className="text-orange">技术档案</span>
            </h1>

            <p className="mt-7 max-w-xl text-[15px] leading-8 text-paper/70 sm:text-base">
              从 1930 年代的 Bf 109、Ju 52 到 2020 年代的歼-20S、B-21A：以可追溯的公开资料，记录每一种飞机的设计、性能、结构与迭代。
            </p>

            <div className="mt-8 max-w-2xl">
              <SearchInput
                value={query}
                onChange={setQuery}
                onSubmit={onSearch}
                size="lg"
                placeholder="搜索机型、国家、制造商或武器，例如“图波列夫”"
                ariaLabel="搜索飞机档案"
              />
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="tech-label mr-1 text-[9px] text-ice/40">Try</span>
                {QUICK_SEARCHES.map((item) => (
                  <Link
                    key={item.label}
                    to={`/browse?q=${encodeURIComponent(item.query)}`}
                    className="border border-ice/20 px-2.5 py-1 text-[11px] text-paper/65 transition-colors hover:border-orange hover:text-paper"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/browse" className="btn btn-primary bg-paper-light text-navy hover:bg-orange">
                浏览全部机型
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link to="/method" className="btn btn-on-dark">
                数据与版权方法
              </Link>
            </div>
          </div>

          {heroEntry ? (
            <div className="relative">
              <span
                className="absolute -left-3 -top-3 size-14 border-l border-t border-orange/70"
                aria-hidden="true"
              />
              <span
                className="absolute -bottom-3 -right-3 size-14 border-b border-r border-orange/70"
                aria-hidden="true"
              />

              <Link
                to={`/aircraft/${heroEntry.id}`}
                className="group block border border-ice/25 bg-navy-deep/65 p-2.5 backdrop-blur-sm"
                aria-label={`查看本期档案：${heroEntry.nameZh}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-navy-deep">
                  {heroEntry.hero ? (
                    <img
                      src={heroEntry.hero.src}
                      alt={heroEntry.hero.alt}
                      fetchPriority="high"
                      className="img-cover transition-transform duration-700 group-hover:scale-[1.025]"
                    />
                  ) : (
                    <ImageFallback
                      icon={heroCategory?.icon ?? "fighter"}
                      label={heroEntry.nameEn}
                      dark
                      className="size-full"
                    />
                  )}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/10 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute left-4 top-4 flex items-center gap-2 border border-ice/25 bg-navy-deep/75 px-2.5 py-1.5">
                    <span className="size-1.5 rounded-full bg-orange" aria-hidden="true" />
                    <span className="tech-label text-[9px] text-paper/75">本期档案</span>
                  </div>
                  <div className="absolute right-4 top-4">
                    <StatusBadge status={heroEntry.status} tone="light" />
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                    <div className="flex items-center gap-2">
                      <CategoryGlyph icon={heroCategory?.icon ?? "fighter"} className="size-4 text-orange" />
                      <span className="tech-label text-[10px] text-paper/60">
                        {heroCategory?.name.zh} / {heroEntry.firstFlight.slice(0, 4)}
                      </span>
                    </div>
                    <div className="mt-2 flex items-end justify-between gap-4">
                      <div>
                        <h2 className="text-3xl font-bold leading-tight sm:text-4xl">{heroEntry.nameZh}</h2>
                        <p className="mt-1 font-display text-base uppercase tracking-wide text-paper/55">
                          {heroEntry.nameEn}
                        </p>
                      </div>
                      <span className="grid size-10 shrink-0 place-items-center border border-paper/20 bg-paper/10 text-paper transition-colors group-hover:border-orange group-hover:bg-orange">
                        <ArrowUpRight className="size-5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 divide-x divide-ice/15 border-t border-ice/15 px-2 pt-3 pb-1">
                  <div className="pr-3">
                    <p className="tech-label text-[9px] text-ice/45">最大速度</p>
                    <p className="mt-1 font-mono text-sm text-paper">
                      {formatKmhNumber(heroEntry.maxSpeedKmh)}
                    </p>
                  </div>
                  <div className="px-3">
                    <p className="tech-label text-[9px] text-ice/45">使用升限</p>
                    <p className="mt-1 font-mono text-sm text-paper">
                      {formatAltitudeNumber(heroEntry.serviceCeilingM)}
                    </p>
                  </div>
                  <div className="pl-3">
                    <p className="tech-label text-[9px] text-ice/45">
                      {heroEntry.maxPayloadKg ? "载弹量" : "乘员"}
                    </p>
                    <p className="mt-1 font-mono text-sm text-paper">
                      {heroEntry.maxPayloadKg
                        ? formatMassKg(heroEntry.maxPayloadKg)
                        : `${heroEntry.crewMax} 人`}
                    </p>
                  </div>
                </div>
              </Link>

              <p className="tech-label mt-3 text-right text-[9px] text-ice/35">
                Local archive / {heroEntry.id}
              </p>
            </div>
          ) : (
            <div className="panel-dark flex aspect-[4/3] items-center justify-center">
              <p className="max-w-xs text-center text-sm text-paper/55">
                正在整理第一批机型档案。请先浏览下方的类别与数据方法。
              </p>
            </div>
          )}
        </div>

        <div className="relative border-t border-ice/15 bg-navy-deep/70">
          <div className="site-frame grid grid-cols-2 gap-px bg-ice/15 sm:grid-cols-4">
            <div className="bg-navy-deep/90 px-5 py-6">
              <p className="tech-label text-[9px] text-ice/45">已建档机型</p>
              <p className="mt-2 font-display text-4xl font-semibold leading-none text-paper">
                {aircraftIndex.length}
              </p>
              <p className="mt-2 text-[11px] text-paper/45">覆盖 {categories.length} 个类别</p>
            </div>
            <div className="bg-navy-deep/90 px-5 py-6">
              <p className="tech-label text-[9px] text-ice/45">型号家族</p>
              <p className="mt-2 font-display text-4xl font-semibold leading-none text-paper">
                {families.length}
              </p>
              <p className="mt-2 text-[11px] text-paper/45">含原型、改型与计划型</p>
            </div>
            <div className="bg-navy-deep/90 px-5 py-6">
              <p className="tech-label text-[9px] text-ice/45">国家 / 地区</p>
              <p className="mt-2 font-display text-4xl font-semibold leading-none text-paper">
                {countActiveCountries()}
              </p>
              <p className="mt-2 text-[11px] text-paper/45">按原产 / 研制方统计</p>
            </div>
            <div className="bg-navy-deep/90 px-5 py-6">
              <p className="tech-label text-[9px] text-ice/45">制造商 / 设计局</p>
              <p className="mt-2 font-display text-4xl font-semibold leading-none text-paper">
                {countActiveOrganizations()}
              </p>
              <p className="mt-2 text-[11px] text-paper/45">含 {imageCount} 张本地图片</p>
            </div>
          </div>
        </div>
      </section>

      <section className="site-frame py-16 lg:py-24">
        <SectionHeading
          index="01"
          kicker="Categories"
          title="按飞机种类进入"
          description="客机、战斗机、运输机、轰炸机、直升机、航天飞机、教练机、特种任务机与无人机。每个类别都有独立的入口，也可以在机型图鉴里自由组合筛选。"
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/category/${category.slug}`}
              className="group relative flex min-h-[16rem] flex-col border border-line bg-paper-light/55 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-paper-light"
            >
              <div className="flex items-start justify-between gap-4">
                <CategoryGlyph
                  icon={category.icon}
                  className="size-14 text-ink-soft transition-colors group-hover:text-orange-dark"
                />
                <span className="font-mono text-xs tracking-widest text-ink-faint">
                  {String(category.order).padStart(2, "0")}
                </span>
              </div>
              <div className="mt-6">
                <h3 className="text-2xl font-bold leading-tight transition-colors group-hover:text-orange-dark">
                  {category.name.zh}
                </h3>
                <p className="mt-1 font-display text-sm uppercase tracking-wide text-ink-faint">
                  {category.name.en}
                </p>
              </div>
              <p className="mt-3 text-sm leading-6 text-ink-soft">{category.tagline}</p>
              <div className="mt-auto flex items-center justify-between border-t border-line pt-4 text-xs text-ink-soft">
                <span className="font-mono">{getCategoryCount(category.id)} 款档案</span>
                <ArrowUpRight
                  className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-paper-deep/45">
        <div className="site-frame py-16 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <SectionHeading
              index="02"
              kicker="Featured files"
              title="重点档案"
            description={`本次扩充的代表档案：737 与 747 家族、歼-10/歼-11/歼-16 谱系、C-5 运输机、B-2A/B-21A 以及 1930 年代以来的历史机型。已收录 ${chineseCount} 款中国机型。`}
            />
            <Link
              to="/browse"
              className="btn btn-ghost shrink-0 border-line-strong bg-transparent"
            >
              查看全部机型
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((entry) => (
              <AircraftCard key={entry.id} entry={entry} />
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink-faint">
            <span className="inline-flex items-center gap-2">
              <Images className="size-4" aria-hidden="true" />
              全部图片已下载到本地，图集中逐张署名
            </span>
            <span className="inline-flex items-center gap-2">
              <Layers className="size-4" aria-hidden="true" />
              每个型号都有独立的家族迭代时间线
            </span>
          </div>
        </div>
      </section>

      <section className="site-frame py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <SectionHeading
              index="03"
              kicker="Organizations"
              title="制造者与设计局"
              description="按主承包商、设计方与部门层级归档。搜索“臭鼬”可以找到洛马先进设计部门的作品，搜索“图波列夫”可以进入俄罗斯远程航空的谱系。"
            />
            <div className="mt-7 grid sm:grid-cols-2">
              {organizations.map((organization) => (
                <Link
                  key={organization.id}
                  to={`/manufacturer/${organization.id}`}
                  className="group flex items-center justify-between gap-4 border-b border-line py-3.5"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium text-ink transition-colors group-hover:text-orange-dark">
                      {organization.name.zh}
                    </span>
                    <span className="mt-0.5 block truncate font-display text-[13px] uppercase tracking-wide text-ink-faint">
                      {organization.name.en}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-3 font-mono text-[11px] text-ink-faint">
                    {getOrganizationCount(organization.id)}
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
            <Link
              to="/manufacturers"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-orange-dark"
            >
              查看全部制造商与设计局
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <aside className="blueprint-grid relative flex flex-col justify-between overflow-hidden border border-ice/15 p-7 text-paper sm:p-9">
            <div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-orange" aria-hidden="true" />
                <span className="tech-label text-[10px] text-ice/55">Data method</span>
              </div>
              <h2 className="mt-5 max-w-md text-3xl font-bold leading-tight sm:text-4xl">
                每一条数据，
                <br />
                都应当能被追溯。
              </h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-paper/60">
                来源分级、估算标记、乘员口径、飞行包线的“有出处 / 参考示意 / 暂无”三态，以及每张图片的作者与许可，都写在方法页里。
              </p>
              <div className="mt-7 grid grid-cols-2 gap-4 border-t border-ice/15 pt-5 sm:grid-cols-3">
                <div>
                  <Globe className="size-4 text-ice/50" aria-hidden="true" />
                  <p className="mt-2 text-xs text-paper/55">国家 / 历史实体</p>
                </div>
                <div>
                  <Building2 className="size-4 text-ice/50" aria-hidden="true" />
                  <p className="mt-2 text-xs text-paper/55">组织与部门层级</p>
                </div>
                <div>
                  <Images className="size-4 text-ice/50" aria-hidden="true" />
                  <p className="mt-2 text-xs text-paper/55">本地图片与署名</p>
                </div>
              </div>
            </div>
            <Link to="/method" className="btn btn-on-dark mt-9 w-fit">
              阅读数据与版权方法
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </section>
    </div>
  );
}
