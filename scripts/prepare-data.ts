import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { loadDataset, summarize, validateDataset } from "./lib/dataset";
import type { Aircraft, Organization, Quantity } from "../src/lib/schema";
import type { AircraftIndexEntry, DatasetMeta, TaxonomyData } from "../src/lib/types";
import { toKilograms, toKilometres, toKmh, toMetres } from "../src/lib/units";

const root = process.cwd();
const generatedRoot = path.join(root, "src", "generated");
const aircraftRoot = path.join(generatedRoot, "aircraft");

function parseYear(date: string | undefined | null): number | null {
  if (!date) return null;
  const year = Number(date.slice(0, 4));
  return Number.isFinite(year) ? year : null;
}

function buildAncestorResolver(organizations: Organization[]): (ids: string[]) => string[] {
  const byId = new Map(organizations.map((organization) => [organization.id, organization]));
  return (ids: string[]) => {
    const result = new Set<string>();
    for (const id of ids) {
      let current: string | undefined = id;
      while (current) {
        if (result.has(current)) break;
        result.add(current);
        current = byId.get(current)?.parentId;
      }
    }
    return [...result].sort();
  };
}

function heroFor(aircraft: Aircraft): AircraftIndexEntry["hero"] {
  const media = aircraft.media.find((item) => item.type === "photo") ?? aircraft.media[0];
  if (!media) return null;
  return { src: media.src, alt: media.alt, caption: media.caption };
}

function buildIndexEntry(
  aircraft: Aircraft,
  withAncestors: (ids: string[]) => string[],
): AircraftIndexEntry {
  const armament = aircraft.armament;
  return {
    id: aircraft.id,
    familyId: aircraft.familyId,
    nameZh: aircraft.name.zh,
    nameEn: aircraft.name.en,
    aliases: aircraft.name.aliases,
    categoryId: aircraft.categoryId,
    countryIds: aircraft.countryIds,
    organizationIds: aircraft.organizations.map((organization) => organization.id),
    organizationIdsWithAncestors: withAncestors(
      aircraft.organizations.map((organization) => organization.id),
    ),
    status: aircraft.status,
    firstFlight: aircraft.firstFlight,
    firstFlightYear: parseYear(aircraft.firstFlight),
    introduced: aircraft.introduced ?? null,
    introducedYear: parseYear(aircraft.introduced),
    summary: aircraft.summary,
    tags: aircraft.tags,
    crewMax: aircraft.occupancy.crew.max,
    passengerMax: aircraft.occupancy.passengers?.max ?? null,
    passengerTypical: aircraft.occupancy.passengers?.typical ?? null,
    maxSpeedKmh: toKmh(aircraft.performance.maxSpeed),
    serviceCeilingM: toMetres(aircraft.performance.serviceCeiling),
    rangeKm: toKilometres(aircraft.performance.range),
    maxPayloadKg: toKilograms(armament?.maxPayload as Quantity | undefined),
    cargoPayloadKg: toKilograms(aircraft.cargo?.maxPayload),
    weaponIds: armament?.weapons.map((weapon) => weapon.weaponId) ?? [],
    weaponRoles: [...new Set(armament?.weapons.flatMap((weapon) => weapon.roles) ?? [])],
    hero: heroFor(aircraft),
    imageCount: aircraft.media.length,
    sourceCount: aircraft.sources.length,
  };
}

const dataset = loadDataset();
const issues = validateDataset(dataset);
const { errors, warnings } = summarize(issues);

for (const issue of issues) {
  console.log(`${issue.severity === "error" ? "✖" : "▲"} [${issue.severity}] ${issue.file}: ${issue.message}`);
}

if (errors > 0) {
  console.error(`\n数据校验失败：${errors} 个错误。未生成站点数据。`);
  process.exit(1);
}

rmSync(generatedRoot, { recursive: true, force: true });
mkdirSync(aircraftRoot, { recursive: true });

const withAncestors = buildAncestorResolver(dataset.organizations);
const index = dataset.aircraft
  .map((aircraft) => buildIndexEntry(aircraft, withAncestors))
  .sort((a, b) => a.nameZh.localeCompare(b.nameZh, "zh-CN"));

writeFileSync(
  path.join(generatedRoot, "aircraft-index.json"),
  `${JSON.stringify(index, null, 2)}\n`,
  "utf8",
);

for (const aircraft of dataset.aircraft) {
  writeFileSync(
    path.join(aircraftRoot, `${aircraft.id}.json`),
    `${JSON.stringify(aircraft, null, 2)}\n`,
    "utf8",
  );
}

const taxonomy: TaxonomyData = {
  categories: [...dataset.categories].sort((a, b) => a.order - b.order),
  countries: [...dataset.countries].sort((a, b) => a.name.zh.localeCompare(b.name.zh, "zh-CN")),
  organizations: [...dataset.organizations].sort((a, b) =>
    a.name.zh.localeCompare(b.name.zh, "zh-CN"),
  ),
  weapons: [...dataset.weapons].sort((a, b) => a.name.zh.localeCompare(b.name.zh, "zh-CN")),
};

writeFileSync(
  path.join(generatedRoot, "taxonomy.json"),
  `${JSON.stringify(taxonomy, null, 2)}\n`,
  "utf8",
);

writeFileSync(
  path.join(generatedRoot, "families.json"),
  `${JSON.stringify(
    [...dataset.families].sort((a, b) => a.id.localeCompare(b.id)),
    null,
    2,
  )}\n`,
  "utf8",
);

const meta: DatasetMeta = {
  generatedAt: new Date().toISOString(),
  aircraftCount: dataset.aircraft.length,
  familyCount: dataset.families.length,
};
writeFileSync(path.join(generatedRoot, "meta.json"), `${JSON.stringify(meta, null, 2)}\n`, "utf8");

console.log("");
console.log(
  `已生成：${dataset.aircraft.length} 款机型、${dataset.families.length} 个家族${warnings ? `（${warnings} 个警告）` : ""}`,
);
console.log(`输出目录：src/generated`);
