import rawIndex from "../generated/aircraft-index.json";
import rawFamilies from "../generated/families.json";
import rawTaxonomy from "../generated/taxonomy.json";
import type { Aircraft, Family } from "./schema";
import type {
  AircraftIndexEntry,
  Category,
  Country,
  Organization,
  TaxonomyData,
  Weapon,
  WeaponRole,
} from "./types";
import { buildSearchDocuments } from "./search";

export const aircraftIndex = rawIndex as AircraftIndexEntry[];
export const taxonomy = rawTaxonomy as TaxonomyData;
export const families = rawFamilies as Family[];

export const categoryById = new Map(taxonomy.categories.map((item) => [item.id, item]));
export const countryById = new Map(taxonomy.countries.map((item) => [item.id, item]));
export const organizationById = new Map(taxonomy.organizations.map((item) => [item.id, item]));
export const weaponById = new Map(taxonomy.weapons.map((item) => [item.id, item]));
export const familyById = new Map(families.map((item) => [item.id, item]));
export const aircraftIndexById = new Map(aircraftIndex.map((item) => [item.id, item]));

export const categoryBySlug = new Map(taxonomy.categories.map((item) => [item.slug, item]));
export const categories = taxonomy.categories;
export const countries = taxonomy.countries;
export const organizations = taxonomy.organizations;
export const weapons = taxonomy.weapons;

export const searchDocuments = buildSearchDocuments(aircraftIndex, taxonomy);

const detailModules = import.meta.glob<{ default: Aircraft }>("../generated/aircraft/*.json");

export async function loadAircraft(id: string): Promise<Aircraft | null> {
  const loader = detailModules[`../generated/aircraft/${id}.json`];
  if (!loader) return null;
  const module = await loader();
  return module.default;
}

export function getCategory(id: string): Category | undefined {
  return categoryById.get(id);
}

export function getCountry(id: string): Country | undefined {
  return countryById.get(id);
}

export function getOrganization(id: string): Organization | undefined {
  return organizationById.get(id);
}

export function getWeapon(id: string): Weapon | undefined {
  return weaponById.get(id);
}

export function getFamily(id: string): Family | undefined {
  return familyById.get(id);
}

export function getCategoryCount(categoryId: string): number {
  return aircraftIndex.filter((entry) => entry.categoryId === categoryId).length;
}

export function getCountryCount(countryId: string): number {
  return aircraftIndex.filter((entry) => entry.countryIds.includes(countryId)).length;
}

export function getOrganizationCount(organizationId: string): number {
  return aircraftIndex.filter((entry) =>
    entry.organizationIdsWithAncestors.includes(organizationId),
  ).length;
}

export function getOrganizationParent(organization: Organization): Organization | undefined {
  return organization.parentId ? organizationById.get(organization.parentId) : undefined;
}

export function getOrganizationChildren(organizationId: string): Organization[] {
  return organizations.filter((organization) => organization.parentId === organizationId);
}

export function getEntriesByCategory(categoryId: string): AircraftIndexEntry[] {
  return aircraftIndex.filter((entry) => entry.categoryId === categoryId);
}

export function getEntriesByCountry(countryId: string): AircraftIndexEntry[] {
  return aircraftIndex.filter((entry) => entry.countryIds.includes(countryId));
}

export function getEntriesByOrganization(organizationId: string): AircraftIndexEntry[] {
  return aircraftIndex.filter((entry) =>
    entry.organizationIdsWithAncestors.includes(organizationId),
  );
}

export function getEntriesByFamily(familyId: string): AircraftIndexEntry[] {
  return aircraftIndex.filter((entry) => entry.familyId === familyId);
}

export function getFeaturedAircraft(preferredIds: string[], limit: number): AircraftIndexEntry[] {
  const seen = new Set<string>();
  const result: AircraftIndexEntry[] = [];
  for (const id of preferredIds) {
    const entry = aircraftIndexById.get(id);
    if (entry && !seen.has(id)) {
      result.push(entry);
      seen.add(id);
    }
    if (result.length >= limit) return result;
  }
  for (const entry of aircraftIndex) {
    if (!seen.has(entry.id)) {
      result.push(entry);
      seen.add(entry.id);
    }
    if (result.length >= limit) break;
  }
  return result;
}

export function countActiveCountries(): number {
  return new Set(aircraftIndex.flatMap((entry) => entry.countryIds)).size;
}

export function countActiveOrganizations(): number {
  return new Set(aircraftIndex.flatMap((entry) => entry.organizationIds)).size;
}

export function getRelatedAircraft(entry: AircraftIndexEntry, limit = 3): AircraftIndexEntry[] {
  const sameCategory = aircraftIndex.filter(
    (item) => item.id !== entry.id && item.categoryId === entry.categoryId,
  );
  const sameFamilyOrOrg = sameCategory.filter(
    (item) =>
      item.familyId === entry.familyId ||
      item.organizationIds.some((id) => entry.organizationIds.includes(id)),
  );
  const ordered = [...sameFamilyOrOrg, ...sameCategory.filter((item) => !sameFamilyOrOrg.includes(item))];
  return ordered.slice(0, limit);
}

export const STATUS_LABELS: Record<string, string> = {
  "in-service": "现役",
  testing: "试飞/测试",
  prototype: "原型机",
  planned: "计划中",
  retired: "已退役",
  cancelled: "已取消",
  unknown: "状态不详",
};

export const STATUS_DESCRIPTIONS: Record<string, string> = {
  "in-service": "已服役或在役使用",
  testing: "处于试飞、测试或初始交付阶段",
  prototype: "原型机/验证机阶段",
  planned: "已公开计划但尚未首飞",
  retired: "已退役或停止使用",
  cancelled: "计划取消",
  unknown: "公开状态不明确",
};

export const ORGANIZATION_KIND_LABELS: Record<string, string> = {
  company: "企业",
  design_bureau: "设计局",
  division: "下属部门",
  consortium: "联合体",
  state_entity: "国有集团",
  agency: "政府机构",
};

export const ORGANIZATION_ROLE_LABELS: Record<string, string> = {
  prime: "主承包商",
  designer: "设计方",
  manufacturer: "制造商",
  partner: "合作方",
  licensee: "许可生产方",
};

export const SOURCE_TYPE_LABELS: Record<string, string> = {
  wikipedia: "维基百科",
  official: "官方资料",
  commons: "维基共享资源",
  reference: "参考资料",
  news: "新闻报道",
  other: "其他来源",
};

export const MEDIA_TYPE_LABELS: Record<string, string> = {
  photo: "照片",
  cockpit: "座舱",
  cabin: "客舱/货舱",
  orthographic: "三视图",
  cutaway: "剖视图",
  blueprint: "蓝图/设计图",
  detail: "细节",
  other: "其他",
};

export const WEAPON_KIND_LABELS: Record<string, string> = {
  "air-to-air-missile": "空空导弹",
  "air-to-ground-missile": "空地导弹",
  "anti-ship-missile": "反舰导弹",
  "cruise-missile": "巡航导弹",
  "ballistic-missile": "弹道导弹",
  "guided-bomb": "制导炸弹",
  "unguided-bomb": "无制导炸弹",
  rocket: "火箭弹",
  gun: "机炮",
  torpedo: "鱼雷",
  other: "其他",
};

export const WEAPON_ROLE_LABELS: Record<WeaponRole, string> = {
  "air-to-air": "对空",
  "air-to-ground": "对地",
  "anti-ship": "反舰",
  "land-attack": "对陆打击",
  "anti-radiation": "反辐射",
  "close-air-support": "近距支援",
  "anti-submarine": "反潜",
  other: "其他",
};

export const WEAPON_INTEGRATION_LABELS: Record<string, string> = {
  integrated: "已集成",
  tested: "已试验",
  planned: "计划中",
  unconfirmed: "未证实",
};

export const LANDING_GEAR_LABELS: Record<string, string> = {
  tricycle: "前三点式",
  tailwheel: "后三点式",
  bicycle: "自行车式",
  tandem: "串列式",
  skid: "滑橇",
  float: "浮筒",
  other: "其他",
};

export const BASIS_LABELS: Record<string, string> = {
  official: "官方",
  reported: "公开报道",
  estimated: "估算",
  calculated: "推算",
};

export const ENVELOPE_MODE_LABELS: Record<string, string> = {
  sourced: "公开包线",
  derived: "参考示意",
  unavailable: "暂无数据",
};

export const DECADES = [2020, 2010, 2000, 1990, 1980, 1970, 1960, 1950] as const;

export function decadeFor(entry: AircraftIndexEntry): number | null {
  if (entry.firstFlightYear === null) return null;
  return Math.floor(entry.firstFlightYear / 10) * 10;
}
