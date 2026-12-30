import { CircleDot, Crosshair, ExternalLink, Package, Weight } from "lucide-react";
import type { Source } from "../lib/schema";
import type { Armament } from "../lib/schema";
import type { WeaponRole } from "../lib/types";
import {
  getWeapon,
  WEAPON_INTEGRATION_LABELS,
  WEAPON_KIND_LABELS,
  WEAPON_ROLE_LABELS,
} from "../lib/catalog";
import { formatMass } from "../lib/units";
import { BasisBadge, SourceRefs } from "./ui";

const ROLE_ORDER: WeaponRole[] = [
  "air-to-air",
  "air-to-ground",
  "anti-ship",
  "land-attack",
  "anti-radiation",
  "close-air-support",
  "anti-submarine",
  "other",
];

const INTEGRATION_TONE: Record<string, string> = {
  integrated: "border-emerald-700/40 bg-emerald-700/10 text-emerald-800",
  tested: "border-gold/60 bg-gold/10 text-orange-dark",
  planned: "border-teal/40 bg-teal/10 text-teal",
  unconfirmed: "border-line-strong bg-paper-deep/60 text-ink-soft",
};

export function WeaponPanel({
  armament,
  sources,
}: {
  armament: Armament;
  sources: Source[];
}) {
  const groups = ROLE_ORDER.map((role) => ({
    role,
    items: armament.weapons.filter((weapon) => weapon.roles.includes(role)),
  })).filter((group) => group.items.length > 0);

  return (
    <div>
      <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-paper-light/70 p-4">
          <div className="flex items-center gap-2 text-ink-faint">
            <Weight className="size-4" aria-hidden="true" />
            <span className="tech-label text-[9px]">最大载弹量</span>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="font-display text-3xl font-semibold leading-none text-ink">
              {formatMass(armament.maxPayload)}
            </span>
            <BasisBadge basis={armament.maxPayload.basis} />
          </div>
          {armament.maxPayload.note ? (
            <p className="mt-2 text-[11px] leading-5 text-ink-faint">{armament.maxPayload.note}</p>
          ) : null}
        </div>

        <div className="bg-paper-light/70 p-4">
          <div className="flex items-center gap-2 text-ink-faint">
            <Crosshair className="size-4" aria-hidden="true" />
            <span className="tech-label text-[9px]">外部挂点</span>
          </div>
          <p className="mt-2 font-display text-3xl font-semibold leading-none text-ink">
            {armament.hardpoints ?? "—"}
          </p>
          <p className="mt-2 text-[11px] leading-5 text-ink-faint">硬点/挂架数量，按公开资料</p>
        </div>

        <div className="bg-paper-light/70 p-4">
          <div className="flex items-center gap-2 text-ink-faint">
            <Package className="size-4" aria-hidden="true" />
            <span className="tech-label text-[9px]">内部弹舱挂点</span>
          </div>
          <p className="mt-2 font-display text-3xl font-semibold leading-none text-ink">
            {armament.internalStations ?? "—"}
          </p>
          <p className="mt-2 text-[11px] leading-5 text-ink-faint">无内部弹舱时为“—”，不等于无武器</p>
        </div>

        <div className="bg-paper-light/70 p-4">
          <div className="flex items-center gap-2 text-ink-faint">
            <CircleDot className="size-4" aria-hidden="true" />
            <span className="tech-label text-[9px]">固定武器</span>
          </div>
          <p className="mt-2 text-sm leading-6 text-ink">{armament.gun ?? "无机炮/固定武器资料"}</p>
        </div>
      </div>

      <div className="mt-7 grid gap-7 lg:grid-cols-2">
        {groups.map((group) => (
          <section key={group.role} aria-label={`${WEAPON_ROLE_LABELS[group.role]}武器`}>
            <div className="flex items-center gap-3">
              <h3 className="text-xl font-bold">{WEAPON_ROLE_LABELS[group.role]}</h3>
              <span className="font-mono text-[11px] text-ink-faint">
                {group.items.length} 条挂载记录
              </span>
              <span className="h-px flex-1 bg-line" aria-hidden="true" />
            </div>

            <div className="mt-4 grid gap-3">
              {group.items.map((item) => {
                const weapon = getWeapon(item.weaponId);
                const firstSource = weapon?.sources[0];
                return (
                  <article
                    key={`${group.role}-${item.weaponId}`}
                    className="border border-line bg-paper-light/45 p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h4 className="text-base font-bold leading-tight text-ink">
                          {weapon?.name.zh ?? item.weaponId}
                        </h4>
                        <p className="mt-0.5 font-display text-[13px] uppercase tracking-wide text-ink-faint">
                          {weapon?.name.en ?? "Unknown weapon"}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 border px-2 py-0.5 text-[10px] font-medium ${
                          INTEGRATION_TONE[item.integration] ?? INTEGRATION_TONE.unconfirmed
                        }`}
                      >
                        {WEAPON_INTEGRATION_LABELS[item.integration] ?? item.integration}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {weapon ? (
                        <span className="border border-line bg-paper-light px-2 py-0.5 text-[10px] text-ink-soft">
                          {WEAPON_KIND_LABELS[weapon.kind] ?? weapon.kind}
                        </span>
                      ) : null}
                      {item.roles.map((role) => (
                        <span
                          key={role}
                          className="border border-teal/30 bg-teal/5 px-2 py-0.5 text-[10px] text-teal"
                        >
                          {WEAPON_ROLE_LABELS[role] ?? role}
                        </span>
                      ))}
                    </div>

                    {weapon?.summary ? (
                      <p className="mt-3 text-sm leading-6 text-ink-soft">{weapon.summary}</p>
                    ) : null}
                    {weapon?.guidance ? (
                      <p className="mt-2 text-[11px] leading-5 text-ink-faint">
                        制导：{weapon.guidance}
                      </p>
                    ) : null}
                    {item.notes ? (
                      <p className="mt-3 border-l-2 border-orange/50 pl-3 text-xs leading-6 text-ink-soft">
                        {item.notes}
                      </p>
                    ) : null}

                    {firstSource ? (
                      <a
                        href={firstSource.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-ink-faint transition-colors hover:text-orange-dark"
                      >
                        武器资料：{firstSource.title}
                        <ExternalLink className="size-3" aria-hidden="true" />
                      </a>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {armament.notes ? (
        <p className="mt-6 border border-dashed border-line p-4 text-sm leading-7 text-ink-soft">
          {armament.notes}
        </p>
      ) : null}

      <div className="mt-4">
        <SourceRefs ids={armament.sourceIds} sources={sources} />
      </div>
    </div>
  );
}
