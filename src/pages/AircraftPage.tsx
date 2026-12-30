import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  Clock,
  Cpu,
  Flame,
  Image as ImageIcon,
  MapPin,
  PlaneLanding,
  ShieldCheck,
  Users,
} from "lucide-react";
import { AircraftGallery } from "../components/AircraftGallery";
import { AircraftCard } from "../components/AircraftCard";
import { FamilyTimeline } from "../components/FamilyTimeline";
import { FlightEnvelopeChart } from "../components/FlightEnvelopeChart";
import { SourceList } from "../components/SourceList";
import { WeaponPanel } from "../components/WeaponPanel";
import {
  BasisBadge,
  Breadcrumbs,
  ImageFallback,
  Metric,
  SectionHeading,
  SourceRefs,
  StatusBadge,
} from "../components/ui";
import {
  aircraftIndexById,
  getCategory,
  getCountry,
  getFamily,
  getOrganization,
  getRelatedAircraft,
  LANDING_GEAR_LABELS,
  loadAircraft,
  ORGANIZATION_ROLE_LABELS,
} from "../lib/catalog";
import type { Aircraft, Quantity } from "../lib/schema";
import {
  formatAltitude,
  formatMass,
  formatQuantity,
  formatRange,
  formatSpeed,
} from "../lib/units";
import { usePageTitle } from "../lib/usePageTitle";
import { NotFoundPage } from "./NotFoundPage";

type LoadState =
  | { status: "loading" }
  | { status: "not-found" }
  | { status: "error" }
  | { status: "ready"; aircraft: Aircraft };

interface HeroStat {
  label: string;
  value: string;
  hint?: string;
}

function displayDate(date: string | undefined): string {
  return date ? date.replace(/-/g, ".") : "—";
}

function formatRangeOfNumbers(range: { min: number; max: number } | undefined): string {
  if (!range) return "—";
  return range.min === range.max ? String(range.max) : `${range.min}–${range.max}`;
}

function quantitySourceIds(...quantities: (Quantity | undefined)[]): string[] {
  return [...new Set(quantities.flatMap((quantity) => quantity?.sourceIds ?? []))];
}

function buildHeroStats(aircraft: Aircraft): HeroStat[] {
  const stats: HeroStat[] = [];
  const { performance, occupancy, armament, cargo, categoryId } = aircraft;

  if (performance.maxSpeed) {
    stats.push({ label: "最大速度", value: formatSpeed(performance.maxSpeed) });
  }
  if (performance.serviceCeiling) {
    stats.push({ label: "使用升限", value: formatAltitude(performance.serviceCeiling) });
  }
  if (performance.range) {
    stats.push({ label: "航程", value: formatRange(performance.range) });
  }
  stats.push({
    label: "乘员",
    value: `${formatRangeOfNumbers(occupancy.crew)} 人`,
  });

  const passengers = occupancy.passengers;
  if (passengers && (passengers.max ?? 0) > 0) {
    stats.push({
      label: "载客",
      value: `${passengers.max} 人`,
      hint: passengers.typical && passengers.typical > 0 ? `典型 ${passengers.typical} 人` : undefined,
    });
  } else if ((occupancy.troops?.max ?? 0) > 0) {
    stats.push({ label: "兵员", value: `${occupancy.troops?.max} 人` });
  }

  if (armament) {
    stats.push({ label: "载弹量", value: formatMass(armament.maxPayload) });
  } else if (cargo?.maxPayload) {
    stats.push({
      label: categoryId === "airliner" || categoryId === "transport" ? "货舱载荷" : "有效载荷",
      value: formatMass(cargo.maxPayload),
    });
  }

  stats.push({ label: "首飞", value: aircraft.firstFlight.slice(0, 4) });

  if (stats.length < 6) {
    const engineCount = aircraft.powerplant.reduce((total, item) => total + item.count, 0);
    stats.push({
      label: "动力",
      value: `${engineCount} 台`,
      hint: aircraft.powerplant[0]?.designation,
    });
  }
  if (stats.length < 6) {
    stats.push({ label: "资料来源", value: `${aircraft.sources.length} 条` });
  }

  return stats.slice(0, 6);
}

function LoadingView() {
  return (
    <div aria-busy="true" aria-label="正在加载机型档案">
      <div className="blueprint-grid">
        <div className="site-frame py-12">
          <div className="h-3 w-48 animate-pulse bg-ice/20" />
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1fr]">
            <div>
              <div className="h-3 w-28 animate-pulse bg-ice/20" />
              <div className="mt-6 h-16 w-3/4 animate-pulse bg-ice/20" />
              <div className="mt-4 h-8 w-1/2 animate-pulse bg-ice/10" />
              <div className="mt-8 h-20 w-full animate-pulse bg-ice/10" />
            </div>
            <div className="aspect-[4/3] animate-pulse border border-ice/15 bg-ice/10" />
          </div>
        </div>
      </div>
      <div className="site-frame py-14">
        <div className="h-6 w-48 animate-pulse bg-line" />
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="h-80 animate-pulse bg-line/60" />
          <div className="h-80 animate-pulse bg-line/60" />
        </div>
      </div>
      <span className="sr-only">正在加载机型档案……</span>
    </div>
  );
}

function ErrorView() {
  return (
    <div className="site-frame py-24">
      <div className="panel mx-auto max-w-2xl p-8 text-center">
        <p className="tech-label text-[10px] text-orange">Load error</p>
        <h1 className="mt-3 text-2xl font-bold">档案加载失败</h1>
        <p className="mt-3 text-sm leading-7 text-ink-soft">
          可能是本地静态资源尚未生成或地址发生了变化。请返回图鉴重新选择机型。
        </p>
        <Link to="/browse" className="btn btn-primary mt-6">
          返回机型图鉴
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export function AircraftPage() {
  const { id } = useParams();
  const [state, setState] = useState<LoadState>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;
    if (!id) {
      setState({ status: "not-found" });
      return;
    }
    setState({ status: "loading" });
    loadAircraft(id)
      .then((aircraft) => {
        if (cancelled) return;
        setState(aircraft ? { status: "ready", aircraft } : { status: "not-found" });
      })
      .catch(() => {
        if (!cancelled) setState({ status: "error" });
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  usePageTitle(
    state.status === "ready" ? `${state.aircraft.name.zh} · ${state.aircraft.name.en}` : "机型档案",
  );

  if (state.status === "loading") return <LoadingView />;
  if (state.status === "not-found") return <NotFoundPage />;
  if (state.status === "error") return <ErrorView />;

  const aircraft = state.aircraft;
  const category = getCategory(aircraft.categoryId);
  const family = getFamily(aircraft.familyId);
  const indexEntry = aircraftIndexById.get(aircraft.id);
  const related = indexEntry ? getRelatedAircraft(indexEntry, 3) : [];
  const heroMedia = aircraft.media.find((media) => media.type === "photo") ?? aircraft.media[0];
  const stats = buildHeroStats(aircraft);
  const hasArmament = Boolean(aircraft.armament);
  const hasFamilySources = Boolean(family?.sources.length);

  const sectionNumbers = {
    overview: "01",
    performance: "02",
    occupancy: "03",
    systems: "04",
    armament: hasArmament ? "05" : undefined,
    gallery: hasArmament ? "06" : "05",
    lineage: hasArmament ? "07" : "06",
    sources: hasArmament ? "08" : "07",
  };

  const navItems = [
    { id: "overview", label: "概述" },
    { id: "performance", label: "性能与包线" },
    { id: "occupancy", label: "乘员与载荷" },
    { id: "systems", label: "动力与系统" },
    ...(hasArmament ? [{ id: "armament", label: "武器" }] : []),
    { id: "gallery", label: "图集" },
    { id: "lineage", label: "型号沿革" },
    { id: "sources", label: "来源" },
  ];

  const performanceRows: { label: string; quantity: Quantity | undefined }[] = [
    { label: "最大速度", quantity: aircraft.performance.maxSpeed },
    { label: "巡航速度", quantity: aircraft.performance.cruiseSpeed },
    { label: "航程", quantity: aircraft.performance.range },
    { label: "转场航程", quantity: aircraft.performance.ferryRange },
    { label: "作战半径", quantity: aircraft.performance.combatRadius },
    { label: "使用升限", quantity: aircraft.performance.serviceCeiling },
    { label: "爬升率", quantity: aircraft.performance.rateOfClimb },
    { label: "推重比", quantity: aircraft.performance.thrustToWeight },
    { label: "翼载", quantity: aircraft.performance.wingLoading },
  ].filter((row) => row.quantity);

  const performanceSourceIds = [
    ...new Set([
      ...quantitySourceIds(...performanceRows.map((row) => row.quantity)),
      ...(aircraft.flightEnvelope.curves?.flatMap((curve) => curve.sourceIds) ?? []),
      ...(aircraft.flightEnvelope.sourceIds ?? []),
    ]),
  ];

  const systemSourceIds = [
    ...new Set([
      ...aircraft.powerplant.flatMap((item) => item.sourceIds),
      ...aircraft.flightControl.sourceIds,
      ...aircraft.landingGear.sourceIds,
    ]),
  ];

  const hasEstimated = [
    aircraft.performance.maxSpeed,
    aircraft.performance.serviceCeiling,
    aircraft.performance.range,
    aircraft.armament?.maxPayload,
  ].some((quantity) => quantity && (quantity.basis === "estimated" || quantity.basis === "calculated"));

  return (
    <div>
      <section className="blueprint-grid relative isolate overflow-hidden text-paper">
        <div
          className="pointer-events-none absolute -right-40 top-0 h-[32rem] w-[32rem] rounded-full bg-teal/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="site-frame relative pt-7">
          <Breadcrumbs
            tone="light"
            items={[
              { label: "首页", to: "/" },
              { label: "机型图鉴", to: "/browse" },
              ...(category
                ? [{ label: category.name.zh, to: `/category/${category.slug}` }]
                : []),
              { label: aircraft.name.zh },
            ]}
          />
        </div>

        <div className="site-frame relative grid gap-10 py-9 lg:grid-cols-[1.03fr_0.97fr] lg:items-center lg:gap-14 lg:py-12">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              {category ? (
                <Link
                  to={`/category/${category.slug}`}
                  className="inline-flex items-center gap-2 border border-ice/25 px-2.5 py-1 text-[11px] text-paper/65 transition-colors hover:border-orange hover:text-paper"
                >
                  <span className="size-1.5 rounded-full bg-orange" aria-hidden="true" />
                  {category.name.zh}
                </Link>
              ) : null}
              <StatusBadge status={aircraft.status} tone="light" />
              {hasEstimated ? (
                <span className="border border-gold/40 bg-gold/10 px-2.5 py-1 text-[11px] text-gold">
                  含估算/推算数据
                </span>
              ) : null}
            </div>

            <h1 className="mt-5 text-[clamp(2.8rem,6vw,4.9rem)] font-black leading-[0.94] tracking-[-0.035em]">
              {aircraft.name.zh}
            </h1>
            <p className="mt-4 font-display text-xl uppercase tracking-wide text-ice/55 sm:text-2xl">
              {aircraft.name.en}
            </p>

            <p className="mt-5 max-w-2xl text-sm leading-8 text-paper/68">{aircraft.summary}</p>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-xs text-paper/60">
              <span className="inline-flex items-start gap-2">
                <MapPin className="mt-0.5 size-3.5 shrink-0 text-ice/50" aria-hidden="true" />
                <span className="flex flex-wrap gap-x-2 gap-y-1">
                  {aircraft.countryIds.map((countryId) => {
                    const country = getCountry(countryId);
                    return country ? (
                      <Link
                        key={countryId}
                        to={`/country/${countryId}`}
                        className="transition-colors hover:text-orange"
                      >
                        {country.name.zh}
                      </Link>
                    ) : (
                      <span key={countryId}>{countryId}</span>
                    );
                  })}
                </span>
              </span>
              <span className="inline-flex items-start gap-2">
                <Building2 className="mt-0.5 size-3.5 shrink-0 text-ice/50" aria-hidden="true" />
                <span className="flex flex-wrap gap-x-3 gap-y-1">
                  {aircraft.organizations.map((organizationRef) => {
                    const organization = getOrganization(organizationRef.id);
                    return organization ? (
                      <Link
                        key={organizationRef.id}
                        to={`/manufacturer/${organization.id}`}
                        className="transition-colors hover:text-orange"
                        title={organization.name.en}
                      >
                        {organization.name.zh}
                        <span className="text-paper/35">
                          {" "}
                          / {ORGANIZATION_ROLE_LABELS[organizationRef.role] ?? organizationRef.role}
                        </span>
                      </Link>
                    ) : (
                      <span key={organizationRef.id}>{organizationRef.id}</span>
                    );
                  })}
                </span>
              </span>
            </div>

            {aircraft.name.aliases.length > 0 ? (
              <p className="mt-4 text-[11px] leading-5 text-paper/40">
                别名：{aircraft.name.aliases.join(" · ")}
              </p>
            ) : null}

            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#performance" className="btn btn-primary bg-paper-light text-navy hover:bg-orange">
                查看性能与包线
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a href="#gallery" className="btn btn-on-dark">
                打开图集
                <ImageIcon className="size-4" aria-hidden="true" />
                {aircraft.media.length > 0 ? ` · ${aircraft.media.length}` : ""}
              </a>
            </div>
          </div>

          <div className="relative">
            <span
              className="absolute -left-3 -top-3 size-12 border-l border-t border-orange/70"
              aria-hidden="true"
            />
            <span
              className="absolute -bottom-3 -right-3 size-12 border-b border-r border-orange/70"
              aria-hidden="true"
            />

            <Link
              to="#gallery"
              className="group relative block border border-ice/25 bg-navy-deep/60 p-2.5"
              aria-label={`打开 ${aircraft.name.zh} 的图集`}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-navy-deep">
                {heroMedia ? (
                  <img
                    src={heroMedia.src}
                    alt={heroMedia.alt}
                    fetchPriority="high"
                    className="img-cover transition-transform duration-700 group-hover:scale-[1.025]"
                  />
                ) : (
                  <ImageFallback
                    icon={category?.icon ?? "other"}
                    label={aircraft.name.en}
                    dark
                    className="size-full"
                  />
                )}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/5 to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute left-4 top-4 border border-ice/25 bg-navy-deep/75 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-widest text-paper/65">
                  {heroMedia
                    ? `Fig. 01 / ${heroMedia.type}`
                    : "Archive / visual pending"}
                </span>
                <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 border border-ice/25 bg-navy-deep/75 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-widest text-paper/65">
                  <ImageIcon className="size-3" aria-hidden="true" />
                  {String(aircraft.media.length).padStart(2, "0")} media
                </span>
                {heroMedia ? (
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                    <p className="text-sm font-medium text-paper">{heroMedia.caption}</p>
                    <p className="mt-1 text-[10px] text-paper/45">
                      {heroMedia.author} · {heroMedia.license.name}
                    </p>
                  </div>
                ) : null}
              </div>
            </Link>
            <p className="tech-label mt-3 text-right text-[9px] text-ice/30">
              Local media / {aircraft.id}
            </p>
          </div>
        </div>

        <div className="relative border-t border-ice/15 bg-navy-deep/65">
          <div className="site-frame grid grid-cols-2 gap-px bg-ice/15 sm:grid-cols-3 xl:grid-cols-6">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-navy-deep/90 px-4 py-5 sm:px-5">
                <Metric label={stat.label} value={stat.value} hint={stat.hint} dark />
              </div>
            ))}
          </div>
        </div>
      </section>

      <nav
        className="sticky top-[67px] z-30 border-b border-line bg-paper/95 backdrop-blur"
        aria-label="页内目录"
      >
        <div className="site-frame hide-scrollbar flex gap-1 overflow-x-auto py-2">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="shrink-0 px-3 py-1.5 text-xs text-ink-soft transition-colors hover:bg-paper-deep hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      <div className="site-frame space-y-20 py-14 sm:py-16">
        <section>
          <SectionHeading
            id="overview"
            index={sectionNumbers.overview}
            kicker="Overview"
            title="定位与设计"
          />
          <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-12">
            <div className="max-w-4xl">
              <div className="prose-cn space-y-5 text-[15px] leading-8 text-ink-soft">
                {aircraft.overview.map((paragraph, index) => (
                  <p key={`${aircraft.id}-overview-${index}`}>
                    {paragraph.text}
                    {paragraph.sourceIds?.length ? (
                      <>
                        {" "}
                        <SourceRefs ids={paragraph.sourceIds} sources={aircraft.sources} />
                      </>
                    ) : null}
                  </p>
                ))}
              </div>

              {aircraft.tags.length > 0 ? (
                <div className="mt-7 flex flex-wrap gap-2">
                  {aircraft.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-line bg-paper-light/60 px-2.5 py-1 text-[11px] text-ink-soft"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>

            <aside className="border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div className="flex items-center gap-2">
                <BookOpen className="size-4 text-orange" aria-hidden="true" />
                <p className="tech-label text-[10px] text-ink-faint">File facts</p>
              </div>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-xs text-ink-faint">首飞</dt>
                  <dd className="font-mono text-xs text-ink">{displayDate(aircraft.firstFlight)}</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-xs text-ink-faint">服役</dt>
                  <dd className="font-mono text-xs text-ink">{displayDate(aircraft.introduced)}</dd>
                </div>
                {aircraft.retired ? (
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-xs text-ink-faint">退役</dt>
                    <dd className="font-mono text-xs text-ink">{displayDate(aircraft.retired)}</dd>
                  </div>
                ) : null}
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-xs text-ink-faint">状态</dt>
                  <dd>
                    <StatusBadge status={aircraft.status} />
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-xs text-ink-faint">家族</dt>
                  <dd className="text-right">
                    {family ? (
                      <Link
                        to={`/family/${family.id}`}
                        className="text-xs font-medium text-teal transition-colors hover:text-orange-dark"
                      >
                        {family.name.zh}
                      </Link>
                    ) : (
                      "—"
                    )}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-xs text-ink-faint">来源</dt>
                  <dd className="font-mono text-xs text-ink">{aircraft.sources.length} 条</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-xs text-ink-faint">核验日期</dt>
                  <dd className="font-mono text-xs text-ink">{aircraft.lastReviewed}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section>
          <SectionHeading
            id="performance"
            index={sectionNumbers.performance}
            kicker="Performance"
            title="性能与飞行包线"
            description="数值以公开资料为准；估算、推算口径直接标在数值旁。飞行包线分为“公开包线”和“参考示意”，不会把两者混为一谈。"
          />
          <div className="mt-7 grid gap-5 lg:grid-cols-[0.82fr_1.18fr]">
            <div className="border border-line bg-paper-light/50">
              <div className="flex items-center justify-between border-b border-line px-4 py-3">
                <span className="tech-label text-[10px] text-ink-faint">Published figures</span>
                <span className="font-mono text-[10px] text-ink-faint">公制</span>
              </div>
              <dl className="px-4">
                {performanceRows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 border-b border-line py-3 last:border-b-0"
                  >
                    <dt className="text-xs text-ink-faint">{row.label}</dt>
                    <dd>
                      <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-ink">
                        {formatQuantity(row.quantity)}
                        {row.quantity ? <BasisBadge basis={row.quantity.basis} /> : null}
                      </div>
                      {row.quantity?.note ? (
                        <p className="mt-1 text-[11px] leading-5 text-ink-faint">{row.quantity.note}</p>
                      ) : null}
                    </dd>
                  </div>
                ))}
              </dl>
              {aircraft.performance.notes ? (
                <p className="border-t border-line px-4 py-3 text-[11px] leading-6 text-ink-faint">
                  {aircraft.performance.notes}
                </p>
              ) : null}
              <div className="border-t border-line px-4 py-3">
                <SourceRefs ids={performanceSourceIds} sources={aircraft.sources} />
              </div>
            </div>

            <FlightEnvelopeChart
              performance={aircraft.performance}
              envelope={aircraft.flightEnvelope}
            />
          </div>
        </section>

        <section>
          <SectionHeading
            id="occupancy"
            index={sectionNumbers.occupancy}
            kicker="Crew & Capacity"
            title="乘员、载客与载荷"
            description="战斗机的“乘客”为零并不代表载人信息缺失；每一项都会明确区分机组、旅客、兵员与货物。"
          />
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border border-line bg-paper-light/55 p-5">
              <div className="flex items-center gap-2 text-ink-faint">
                <Users className="size-4" aria-hidden="true" />
                <span className="tech-label text-[9px]">机组 / Crew</span>
              </div>
              <p className="mt-3 font-display text-5xl font-semibold leading-none text-ink">
                {formatRangeOfNumbers(aircraft.occupancy.crew)}
              </p>
              <p className="mt-1 text-xs text-ink-faint">人</p>
              {aircraft.occupancy.crew.note ? (
                <p className="mt-3 text-[11px] leading-5 text-ink-faint">
                  {aircraft.occupancy.crew.note}
                </p>
              ) : null}
            </div>

            {aircraft.occupancy.passengers ? (
              <div className="border border-line bg-paper-light/55 p-5">
                <p className="tech-label text-[9px] text-ink-faint">载客 / Passengers</p>
                <p className="mt-3 font-display text-5xl font-semibold leading-none text-ink">
                  {aircraft.occupancy.passengers.max ?? "—"}
                </p>
                <p className="mt-1 text-xs text-ink-faint">最大座位数</p>
                {aircraft.occupancy.passengers.typical ? (
                  <p className="mt-3 text-xs text-ink-soft">
                    典型布局：{aircraft.occupancy.passengers.typical} 座
                  </p>
                ) : null}
                {aircraft.occupancy.passengers.note ? (
                  <p className="mt-2 text-[11px] leading-5 text-ink-faint">
                    {aircraft.occupancy.passengers.note}
                  </p>
                ) : null}
              </div>
            ) : null}

            {aircraft.occupancy.troops && (aircraft.occupancy.troops.max ?? 0) > 0 ? (
              <div className="border border-line bg-paper-light/55 p-5">
                <p className="tech-label text-[9px] text-ink-faint">兵员 / Troops</p>
                <p className="mt-3 font-display text-5xl font-semibold leading-none text-ink">
                  {aircraft.occupancy.troops.max}
                </p>
                <p className="mt-1 text-xs text-ink-faint">最多搭载人数</p>
                {aircraft.occupancy.troops.note ? (
                  <p className="mt-3 text-[11px] leading-5 text-ink-faint">
                    {aircraft.occupancy.troops.note}
                  </p>
                ) : null}
              </div>
            ) : null}

            {aircraft.cargo ? (
              <div className="border border-line bg-paper-light/55 p-5">
                <p className="tech-label text-[9px] text-ink-faint">货物 / Cargo</p>
                <p className="mt-3 font-display text-5xl font-semibold leading-none text-ink">
                  {formatMass(aircraft.cargo.maxPayload)}
                </p>
                <p className="mt-1 text-xs text-ink-faint">最大货物载荷</p>
                {aircraft.cargo.volume ? (
                  <p className="mt-3 text-xs text-ink-soft">
                    货舱容积：{formatQuantity(aircraft.cargo.volume)}
                  </p>
                ) : null}
                {aircraft.cargo.notes ? (
                  <p className="mt-2 text-[11px] leading-5 text-ink-faint">{aircraft.cargo.notes}</p>
                ) : null}
              </div>
            ) : null}
          </div>

          {aircraft.occupancy.notes ? (
            <p className="mt-4 border border-dashed border-line p-4 text-sm leading-7 text-ink-soft">
              {aircraft.occupancy.notes}
            </p>
          ) : null}
          <div className="mt-4">
            <SourceRefs ids={aircraft.occupancy.sourceIds} sources={aircraft.sources} />
          </div>
        </section>

        <section>
          <SectionHeading
            id="systems"
            index={sectionNumbers.systems}
            kicker="Propulsion & Systems"
            title="动力、飞控与起落架"
          />
          <div className="mt-7 grid gap-4 lg:grid-cols-12">
            <section className="border border-line bg-paper-light/55 p-5 lg:col-span-6">
              <div className="flex items-center gap-2">
                <Flame className="size-4 text-orange" aria-hidden="true" />
                <h3 className="text-lg font-bold">动力装置</h3>
              </div>
              <div className="mt-4 grid gap-4">
                {aircraft.powerplant.map((powerplant, index) => (
                  <div
                    key={`${powerplant.designation}-${index}`}
                    className="border-t border-line pt-4 first:border-t-0 first:pt-0"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-orange">{powerplant.count} ×</span>
                      <h4 className="text-base font-bold leading-tight">{powerplant.designation}</h4>
                    </div>
                    <p className="mt-1.5 text-xs leading-5 text-ink-soft">{powerplant.type}</p>
                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-ink-soft">
                      {powerplant.thrustDry ? (
                        <span>
                          干推力 <span className="font-mono text-ink">{formatQuantity(powerplant.thrustDry)}</span>
                        </span>
                      ) : null}
                      {powerplant.thrustAfterburner ? (
                        <span>
                          加力推力{" "}
                          <span className="font-mono text-ink">
                            {formatQuantity(powerplant.thrustAfterburner)}
                          </span>
                        </span>
                      ) : null}
                      {powerplant.power ? (
                        <span>
                          功率 <span className="font-mono text-ink">{formatQuantity(powerplant.power)}</span>
                        </span>
                      ) : null}
                    </div>
                    {powerplant.notes ? (
                      <p className="mt-2 text-[11px] leading-5 text-ink-faint">{powerplant.notes}</p>
                    ) : null}
                  </div>
                ))}
              </div>
            </section>

            <section className="border border-line bg-paper-light/55 p-5 lg:col-span-3">
              <div className="flex items-center gap-2">
                <Cpu className="size-4 text-orange" aria-hidden="true" />
                <h3 className="text-lg font-bold">飞控</h3>
              </div>
              <p className="mt-4 text-sm font-medium leading-6 text-ink">{aircraft.flightControl.system}</p>
              <ul className="mt-3 grid gap-2">
                {aircraft.flightControl.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-xs leading-5 text-ink-soft">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-orange" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              {aircraft.flightControl.notes ? (
                <p className="mt-3 text-[11px] leading-5 text-ink-faint">{aircraft.flightControl.notes}</p>
              ) : null}
            </section>

            <section className="border border-line bg-paper-light/55 p-5 lg:col-span-3">
              <div className="flex items-center gap-2">
                <PlaneLanding className="size-4 text-orange" aria-hidden="true" />
                <h3 className="text-lg font-bold">起落架</h3>
              </div>
              <p className="mt-4 text-sm font-medium leading-6 text-ink">
                {LANDING_GEAR_LABELS[aircraft.landingGear.layout] ?? aircraft.landingGear.layout} ·{" "}
                {aircraft.landingGear.retractable ? "可收放" : "固定式"}
              </p>
              {aircraft.landingGear.wheelConfig ? (
                <p className="mt-2 text-xs leading-6 text-ink-soft">{aircraft.landingGear.wheelConfig}</p>
              ) : null}
              {aircraft.landingGear.notes ? (
                <p className="mt-3 border-t border-line pt-3 text-[11px] leading-5 text-ink-faint">
                  {aircraft.landingGear.notes}
                </p>
              ) : null}
            </section>
          </div>
          <div className="mt-4">
            <SourceRefs ids={systemSourceIds} sources={aircraft.sources} />
          </div>
        </section>

        {aircraft.armament ? (
          <section>
            <SectionHeading
              id="armament"
              index={sectionNumbers.armament}
              kicker="Armament"
              title="武器系统"
              description="按任务用途归类，保留每种武器的集成状态。未获证实的挂载不会被描述为确定能力。"
            />
            <div className="mt-7">
              <WeaponPanel armament={aircraft.armament} sources={aircraft.sources} />
            </div>
          </section>
        ) : null}

        <section id="gallery" className="scroll-mt-28">
          <SectionHeading
            index={sectionNumbers.gallery}
            kicker="Media & Drawings"
            title="图集与图纸"
            description="照片、三视图、剖视图与蓝图均存放在本地，不依赖外部图片服务器；逐张保留作者、许可与原始文件链接。"
          />
          <div className="mt-7">
            <AircraftGallery
              media={aircraft.media}
              aircraftName={aircraft.name.zh}
              categoryIcon={category?.icon ?? "other"}
            />
          </div>
        </section>

        <section>
          <SectionHeading
            id="lineage"
            index={sectionNumbers.lineage}
            kicker="Family Lineage"
            title="型号沿革"
            description="这架飞机所在的家族如何从原型、试验型走向现役改型；时间线同时包含未单独立档的型号。"
          />
          {family ? (
            <div className="mt-7">
              <div className="mb-5 flex flex-wrap items-start justify-between gap-4 border border-line bg-paper-light/55 p-5">
                <div className="max-w-3xl">
                  <p className="tech-label text-[10px] text-ink-faint">Family file</p>
                  <h3 className="mt-2 text-2xl font-bold">{family.name.zh}</h3>
                  <p className="mt-2 text-sm leading-7 text-ink-soft">{family.summary}</p>
                </div>
                <Link to={`/family/${family.id}`} className="btn btn-ghost shrink-0">
                  打开家族档案
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
              <FamilyTimeline family={family} currentAircraftId={aircraft.id} />
              <div className="mt-4">
                <SourceRefs
                  ids={family.sources.map((source) => source.id)}
                  sources={family.sources}
                  idPrefix="family-source-"
                />
              </div>
            </div>
          ) : (
            <p className="mt-7 text-sm text-ink-soft">暂无家族谱系资料。</p>
          )}
        </section>

        <section>
          <SectionHeading
            id="sources"
            index={sectionNumbers.sources}
            kicker="Provenance"
            title="数据来源与核验"
            description="本页所列数值、技术描述与图片来源均可回溯到下列资料。维基百科用于线索和交叉核对，关键数据尽量补充官方与权威来源。"
          />
          <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-10">
            <div>
              <p className="tech-label mb-3 text-[10px] text-ink-faint">本机型来源</p>
              <SourceList sources={aircraft.sources} />

              {hasFamilySources && family ? (
                <>
                  <p className="tech-label mb-3 mt-8 text-[10px] text-ink-faint">家族沿革来源</p>
                  <SourceList sources={family.sources} idPrefix="family-source-" />
                </>
              ) : null}
            </div>

            <aside className="space-y-4">
              <div className="border border-line bg-paper-light/55 p-5">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-orange" aria-hidden="true" />
                  <h3 className="text-sm font-bold">核验与口径</h3>
                </div>
                <p className="mt-3 text-xs leading-6 text-ink-soft">
                  最后核验：<span className="font-mono text-ink">{aircraft.lastReviewed}</span>。
                  列表中的“估算/推算”字段由公开资料推导，不代表厂家或官方的精确规格。
                </p>
                <p className="mt-3 text-xs leading-6 text-ink-soft">
                  飞行包线参考图仅用于展示性能量级，不可用于真实飞行、训练或作战。
                </p>
              </div>

              <div className="border border-line bg-paper-light/55 p-5">
                <div className="flex items-center gap-2">
                  <Clock className="size-4 text-orange" aria-hidden="true" />
                  <h3 className="text-sm font-bold">维护提示</h3>
                </div>
                <p className="mt-3 text-xs leading-6 text-ink-soft">
                  新增或修正数据请编辑 data/aircraft 与对应的家族文件，图片放入本机型的本地目录后重新校验、构建。
                </p>
              </div>
            </aside>
          </div>
        </section>

        {related.length > 0 ? (
          <section>
            <SectionHeading kicker="Keep exploring" title="同类别其他机型" />
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((entry) => (
                <AircraftCard key={entry.id} entry={entry} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
