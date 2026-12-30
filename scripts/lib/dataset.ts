import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import type { ZodType } from "zod";
import {
  AircraftSchema,
  CategoriesFileSchema,
  CountriesFileSchema,
  FamilySchema,
  OrganizationsFileSchema,
  WeaponsFileSchema,
  type Aircraft,
  type Category,
  type Country,
  type Family,
  type Organization,
  type Weapon,
} from "../../src/lib/schema";

export type Severity = "error" | "warning";

export interface Issue {
  severity: Severity;
  file: string;
  message: string;
}

export interface Dataset {
  aircraft: Aircraft[];
  families: Family[];
  categories: Category[];
  countries: Country[];
  organizations: Organization[];
  weapons: Weapon[];
  issues: Issue[];
}

const root = process.cwd();

function readJson(filePath: string): unknown {
  return JSON.parse(readFileSync(filePath, "utf8"));
}

function listJsonFiles(directory: string): string[] {
  const absolute = path.join(root, directory);
  if (!existsSync(absolute)) return [];
  return readdirSync(absolute, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".json"))
    .map((entry) => path.join(directory, entry.name))
    .sort();
}

function formatZodIssues(issues: { path: PropertyKey[]; message: string }[]): string[] {
  return issues.map((issue) => {
    const location = issue.path.map(String).join(".");
    return location ? `${location}: ${issue.message}` : issue.message;
  });
}

function addParseIssues(
  issues: Issue[],
  file: string,
  error: { issues: { path: PropertyKey[]; message: string }[] },
  prefix: string,
): void {
  for (const message of formatZodIssues(error.issues)) {
    issues.push({ severity: "error", file, message: `${prefix}${message}` });
  }
}

export function loadDataset(): Dataset {
  const issues: Issue[] = [];
  const dataset: Dataset = {
    aircraft: [],
    families: [],
    categories: [],
    countries: [],
    organizations: [],
    weapons: [],
    issues,
  };

  const loadFile = <T,>(
    file: string,
    schema: ZodType<T, unknown>,
    apply: (data: T) => void,
  ): void => {
    if (!existsSync(path.join(root, file))) {
      issues.push({ severity: "error", file, message: "文件不存在" });
      return;
    }
    try {
      const parsed = schema.safeParse(readJson(file));
      if (!parsed.success) {
        addParseIssues(issues, file, parsed.error, "");
      } else {
        apply(parsed.data);
      }
    } catch (error) {
      issues.push({ severity: "error", file, message: `JSON 解析失败：${String(error)}` });
    }
  };

  loadFile("data/taxonomy/categories.json", CategoriesFileSchema, (data) => {
    dataset.categories = data.categories;
  });
  loadFile("data/taxonomy/countries.json", CountriesFileSchema, (data) => {
    dataset.countries = data.countries;
  });
  loadFile("data/taxonomy/organizations.json", OrganizationsFileSchema, (data) => {
    dataset.organizations = data.organizations;
  });
  loadFile("data/taxonomy/weapons.json", WeaponsFileSchema, (data) => {
    dataset.weapons = data.weapons;
  });

  for (const file of listJsonFiles("data/families")) {
    try {
      const parsed = FamilySchema.safeParse(readJson(file));
      if (!parsed.success) {
        addParseIssues(issues, file, parsed.error, "");
      } else {
        dataset.families.push(parsed.data);
      }
    } catch (error) {
      issues.push({ severity: "error", file, message: `JSON 解析失败：${String(error)}` });
    }
  }

  for (const file of listJsonFiles("data/aircraft")) {
    try {
      const parsed = AircraftSchema.safeParse(readJson(file));
      if (!parsed.success) {
        addParseIssues(issues, file, parsed.error, "");
      } else {
        dataset.aircraft.push(parsed.data);
      }
    } catch (error) {
      issues.push({ severity: "error", file, message: `JSON 解析失败：${String(error)}` });
    }
  }

  return dataset;
}

function collectSourceIds(value: unknown, output: Set<string>): void {
  if (Array.isArray(value)) {
    for (const item of value) collectSourceIds(item, output);
    return;
  }
  if (!value || typeof value !== "object") return;
  for (const [key, child] of Object.entries(value)) {
    if (key === "sourceIds" && Array.isArray(child)) {
      for (const sourceId of child) {
        if (typeof sourceId === "string") output.add(sourceId);
      }
    } else {
      collectSourceIds(child, output);
    }
  }
}

function checkDuplicateIds(
  issues: Issue[],
  file: string,
  items: { id: string }[],
  label: string,
): void {
  const seen = new Set<string>();
  for (const item of items) {
    if (seen.has(item.id)) {
      issues.push({ severity: "error", file, message: `${label} ID 重复：${item.id}` });
    }
    seen.add(item.id);
  }
}

function referencedSourceIds(value: unknown): Set<string> {
  const ids = new Set<string>();
  collectSourceIds(value, ids);
  return ids;
}

function checkSourceReferences(
  issues: Issue[],
  file: string,
  value: unknown,
  sources: { id: string }[],
  label: string,
): void {
  const available = new Set(sources.map((source) => source.id));
  for (const sourceId of referencedSourceIds(value)) {
    if (!available.has(sourceId)) {
      issues.push({ severity: "error", file, message: `${label} 引用了不存在的来源 ${sourceId}` });
    }
  }
}

function checkDuplicateSourceIds(issues: Issue[], file: string, sources: { id: string }[]): void {
  checkDuplicateIds(issues, file, sources, "来源");
}

function checkOrganizationHierarchy(
  issues: Issue[],
  organizations: Organization[],
): void {
  const byId = new Map(organizations.map((organization) => [organization.id, organization]));
  for (const organization of organizations) {
    if (organization.parentId && !byId.has(organization.parentId)) {
      issues.push({
        severity: "error",
        file: "data/taxonomy/organizations.json",
        message: `组织 ${organization.id} 的父组织不存在：${organization.parentId}`,
      });
    }
    const seen = new Set<string>([organization.id]);
    let parentId = organization.parentId;
    while (parentId) {
      if (seen.has(parentId)) {
        issues.push({
          severity: "error",
          file: "data/taxonomy/organizations.json",
          message: `组织层级出现循环：${organization.id}`,
        });
        break;
      }
      seen.add(parentId);
      parentId = byId.get(parentId)?.parentId;
    }
  }
}

export function validateDataset(dataset: Dataset): Issue[] {
  const issues: Issue[] = [...dataset.issues];
  const { aircraft, families, categories, countries, organizations, weapons } = dataset;

  const categoryIds = new Set(categories.map((category) => category.id));
  const countryIds = new Set(countries.map((country) => country.id));
  const organizationIds = new Set(organizations.map((organization) => organization.id));
  const weaponIds = new Set(weapons.map((weapon) => weapon.id));
  const familyIds = new Set(families.map((family) => family.id));

  if (categoryIds.size !== categories.length) {
    issues.push({ severity: "error", file: "data/taxonomy/categories.json", message: "存在重复的类别 ID" });
  }
  checkDuplicateIds(issues, "data/taxonomy/countries.json", countries, "国家/地区");
  checkDuplicateIds(issues, "data/taxonomy/organizations.json", organizations, "组织");
  checkDuplicateIds(issues, "data/taxonomy/weapons.json", weapons, "武器");
  checkDuplicateIds(issues, "data/families", families, "家族");

  checkOrganizationHierarchy(issues, organizations);
  for (const organization of organizations) {
    for (const countryId of organization.countryIds) {
      if (!countryIds.has(countryId)) {
        issues.push({
          severity: "error",
          file: "data/taxonomy/organizations.json",
          message: `组织 ${organization.id} 引用了未知国家/地区：${countryId}`,
        });
      }
    }
  }
  for (const weapon of weapons) {
    for (const countryId of weapon.originCountryIds) {
      if (!countryIds.has(countryId)) {
        issues.push({
          severity: "error",
          file: "data/taxonomy/weapons.json",
          message: `武器 ${weapon.id} 引用了未知国家/地区：${countryId}`,
        });
      }
    }
  }

  checkDuplicateIds(issues, "data/aircraft", aircraft, "机型");

  const byFamily = new Map(families.map((family) => [family.id, family]));
  const knownAircraft = new Map(aircraft.map((item) => [item.id, item]));

  for (const item of aircraft) {
    const file = `data/aircraft/${item.id}.json`;
    checkDuplicateSourceIds(issues, file, item.sources);
    checkSourceReferences(issues, file, item, item.sources, "机型");
    for (const source of item.sources) {
      if (source.type === "wikipedia" && !source.url.includes("wikipedia.org")) {
        issues.push({
          severity: "warning",
          file,
          message: `维基来源 ${source.id} 的 URL 不像是维基页面`,
        });
      }
    }

    if (!categoryIds.has(item.categoryId)) {
      issues.push({ severity: "error", file, message: `引用未知类别：${item.categoryId}` });
    }
    for (const countryId of item.countryIds) {
      if (!countryIds.has(countryId)) {
        issues.push({ severity: "error", file, message: `引用未知国家/地区：${countryId}` });
      }
    }
    for (const organization of item.organizations) {
      if (!organizationIds.has(organization.id)) {
        issues.push({ severity: "error", file, message: `引用未知组织：${organization.id}` });
      }
    }

    const family = byFamily.get(item.familyId);
    if (!familyIds.has(item.familyId) || !family) {
      issues.push({ severity: "error", file, message: `引用未知家族：${item.familyId}` });
    } else if (!family.timeline.some((variant) => variant.aircraftId === item.id)) {
      issues.push({
        severity: "error",
        file,
        message: `家族 ${family.id} 的时间线缺少对本机型的链接`,
      });
    }

    if (["fighter", "bomber"].includes(item.categoryId) && !item.armament) {
      issues.push({
        severity: "error",
        file,
        message: `${item.categoryId} 类机型必须提供 armament（载弹量与武器）`,
      });
    }
    if (item.categoryId === "airliner" && item.occupancy.passengers?.max === undefined) {
      issues.push({ severity: "error", file, message: "客机必须提供 passengers.max 载客人数" });
    }

    if (item.armament) {
      for (const weapon of item.armament.weapons) {
        if (!weaponIds.has(weapon.weaponId)) {
          issues.push({
            severity: "error",
            file,
            message: `armament 引用了不存在的武器：${weapon.weaponId}`,
          });
        }
      }
    }

    if (item.sources.length < 2) {
      issues.push({
        severity: "warning",
        file,
        message: "来源少于 2 条；发布前建议至少补充一条官方/权威来源",
      });
    }

    if (item.media.length === 0) {
      issues.push({ severity: "warning", file, message: "尚未添加本地图片" });
    } else if (item.media.length < 2) {
      issues.push({ severity: "warning", file, message: "本地图片少于 2 张，图集内容偏少" });
    }

    const mediaIds = new Set<string>();
    for (const media of item.media) {
      if (mediaIds.has(media.id)) {
        issues.push({ severity: "error", file, message: `媒体 ID 重复：${media.id}` });
      }
      mediaIds.add(media.id);
      if (!media.src.startsWith(`/media/aircraft/${item.id}/`)) {
        issues.push({
          severity: "error",
          file,
          message: `媒体 ${media.id} 的路径不属于本机型目录：${media.src}`,
        });
      }
      const resolved = path.join(root, "public", media.src);
      if (!existsSync(resolved)) {
        issues.push({ severity: "error", file, message: `本地媒体文件不存在：public${media.src}` });
      }
    }

    if (item.introduced) {
      const firstYear = Number(item.firstFlight.slice(0, 4));
      const introducedYear = Number(item.introduced.slice(0, 4));
      if (Number.isFinite(firstYear) && Number.isFinite(introducedYear) && introducedYear < firstYear) {
        issues.push({
          severity: "warning",
          file,
          message: `introduced（${item.introduced}）早于 firstFlight（${item.firstFlight}）`,
        });
      }
    }
  }

  for (const family of families) {
    const file = `data/families/${family.id}.json`;
    checkDuplicateSourceIds(issues, file, family.sources);
    checkSourceReferences(issues, file, family, family.sources, "家族");

    const variantIds = new Set<string>();
    for (const variant of family.timeline) {
      if (variantIds.has(variant.id)) {
        issues.push({ severity: "error", file, message: `变体 ID 重复：${variant.id}` });
      }
      variantIds.add(variant.id);
      if (variant.aircraftId) {
        const linked = knownAircraft.get(variant.aircraftId);
        if (!linked) {
          issues.push({
            severity: "error",
            file,
            message: `时间线变体 ${variant.id} 指向不存在的机型：${variant.aircraftId}`,
          });
        } else if (linked.familyId !== family.id) {
          issues.push({
            severity: "error",
            file,
            message: `时间线变体 ${variant.id} 指向的机型 ${variant.aircraftId} 不属于本家族`,
          });
        }
      }
    }
    if (!family.timeline.some((variant) => variant.aircraftId)) {
      issues.push({ severity: "warning", file, message: "家族时间线还没有链接任何已建档机型" });
    }
  }

  const categoryCounts = new Map<string, number>();
  for (const item of aircraft) {
    categoryCounts.set(item.categoryId, (categoryCounts.get(item.categoryId) ?? 0) + 1);
  }
  for (const category of categories) {
    if ((categoryCounts.get(category.id) ?? 0) === 0) {
      issues.push({
        severity: "warning",
        file: "data/taxonomy/categories.json",
        message: `类别 ${category.id} 暂无已发布机型`,
      });
    }
  }

  return issues;
}

export function summarize(issues: Issue[]): { errors: number; warnings: number } {
  return issues.reduce(
    (summary, issue) => {
      if (issue.severity === "error") summary.errors += 1;
      else summary.warnings += 1;
      return summary;
    },
    { errors: 0, warnings: 0 },
  );
}
