import { Link } from "react-router-dom";
import { ArrowUpRight, Images, Users } from "lucide-react";
import type { AircraftIndexEntry } from "../lib/types";
import { categoryById, countryById, organizationById } from "../lib/catalog";
import {
  formatAltitudeNumber,
  formatKmhNumber,
  formatMassKg,
  formatRangeKm,
} from "../lib/units";
import { CategoryGlyph } from "./CategoryGlyph";
import { ImageFallback } from "./ui";

function thirdMetric(entry: AircraftIndexEntry): { label: string; value: string } {
  if (entry.maxPayloadKg) return { label: "载弹量", value: formatMassKg(entry.maxPayloadKg) };
  if (entry.passengerMax) return { label: "载客", value: `${entry.passengerMax} 人` };
  if (entry.cargoPayloadKg) return { label: "载重", value: formatMassKg(entry.cargoPayloadKg) };
  return { label: "航程", value: formatRangeKm(entry.rangeKm) };
}

export function AircraftCard({ entry }: { entry: AircraftIndexEntry }) {
  const category = categoryById.get(entry.categoryId);
  const organizations = entry.organizationIds
    .slice(0, 2)
    .map((id) => organizationById.get(id)?.name.zh ?? id)
    .join(" / ");
  const countryCodes = entry.countryIds
    .map((id) => countryById.get(id)?.iso ?? countryById.get(id)?.name.en.slice(0, 2).toUpperCase() ?? id)
    .slice(0, 3)
    .join(" · ");
  const metric = thirdMetric(entry);

  return (
    <article className="h-full">
      <Link
        to={`/aircraft/${entry.id}`}
        className="panel card-lift group flex h-full flex-col overflow-hidden"
        aria-label={`查看 ${entry.nameZh} 的完整档案`}
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-navy">
          {entry.hero ? (
            <img
              src={entry.hero.src}
              alt={entry.hero.alt}
              loading="lazy"
              decoding="async"
              className="img-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            />
          ) : (
            <ImageFallback icon={category?.icon ?? "fighter"} label={entry.nameEn} className="size-full" />
          )}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-navy-deep/5 to-transparent"
            aria-hidden="true"
          />

          <div className="absolute left-3 top-3 flex items-center gap-2 border border-paper/15 bg-navy-deep/80 px-2.5 py-1.5 text-paper backdrop-blur-sm">
            <CategoryGlyph icon={category?.icon ?? "fighter"} className="size-4 text-ice" />
            <span className="text-[11px] font-medium tracking-wide">{category?.name.zh}</span>
          </div>

          <span className="tech-label absolute right-3 top-3 border border-paper/10 bg-navy-deep/70 px-2 py-1.5 text-[9px] text-paper/70 backdrop-blur-sm">
            {countryCodes}
          </span>

          <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
            <span className="font-mono text-[10px] uppercase tracking-widest text-paper/55">
              首飞 {entry.firstFlight.slice(0, 4)}
            </span>
            <span className="grid size-8 place-items-center border border-paper/20 bg-paper/10 text-paper opacity-0 transition-all duration-300 group-hover:opacity-100">
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <span className="tech-label text-[9px] text-ink-faint">{category?.name.en}</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </div>

          <h3 className="mt-3 text-[1.55rem] font-bold leading-tight tracking-tight transition-colors group-hover:text-orange-dark">
            {entry.nameZh}
          </h3>
          <p className="mt-1.5 line-clamp-1 font-display text-[15px] uppercase tracking-wide text-ink-faint">
            {entry.nameEn}
          </p>
          <p className="mt-3 line-clamp-1 text-xs text-ink-soft">{organizations}</p>

          <div className="mt-auto pt-4">
            <dl className="grid grid-cols-3 divide-x divide-line border-y border-line py-3">
              <div className="pr-2">
                <dt className="tech-label text-[9px] text-ink-faint">最大速度</dt>
                <dd className="mt-1 font-mono text-[13px] font-medium text-ink">
                  {formatKmhNumber(entry.maxSpeedKmh)}
                </dd>
              </div>
              <div className="px-2">
                <dt className="tech-label text-[9px] text-ink-faint">使用升限</dt>
                <dd className="mt-1 font-mono text-[13px] font-medium text-ink">
                  {formatAltitudeNumber(entry.serviceCeilingM)}
                </dd>
              </div>
              <div className="pl-2">
                <dt className="tech-label text-[9px] text-ink-faint">{metric.label}</dt>
                <dd className="mt-1 font-mono text-[13px] font-medium text-ink">{metric.value}</dd>
              </div>
            </dl>

            <div className="mt-3 flex items-center justify-between gap-3 text-[11px] text-ink-faint">
              <span className="inline-flex items-center gap-1.5">
                <Users className="size-3.5" aria-hidden="true" />
                乘员 {entry.crewMax}
                {entry.passengerMax ? ` · 载客 ${entry.passengerMax}` : ""}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Images className="size-3.5" aria-hidden="true" />
                {entry.imageCount || "待补"}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
