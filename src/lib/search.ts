import type { AircraftIndexEntry, TaxonomyData } from "./types";

function normalizeText(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/\p{M}+/gu, "")
    .toLowerCase()
    // Remove punctuation and separators so "J-20", "J 20" and "j20" all
    // reduce to the same search form. Multi-word queries are split before
    // this function is applied to each token.
    .replace(/[^\p{L}\p{N}]+/gu, "");
}

export interface SearchDocument {
  entry: AircraftIndexEntry;
  name: string;
  aliases: string;
  organizations: string;
  countries: string;
  categories: string;
  weapons: string;
  tags: string;
  summary: string;
  id: string;
  allText: string;
}

export function buildSearchDocuments(
  entries: AircraftIndexEntry[],
  taxonomy: TaxonomyData,
): SearchDocument[] {
  const organizations = new Map(taxonomy.organizations.map((item) => [item.id, item]));
  const countries = new Map(taxonomy.countries.map((item) => [item.id, item]));
  const categories = new Map(taxonomy.categories.map((item) => [item.id, item]));
  const weapons = new Map(taxonomy.weapons.map((item) => [item.id, item]));

  return entries.map((entry) => {
    const organizationText = entry.organizationIds
      .map((id) => {
        const organization = organizations.get(id);
        if (!organization) return id;
        return [organization.name.zh, organization.name.en, ...organization.aliases].join(" ");
      })
      .join(" ");
    const countryText = entry.countryIds
      .map((id) => {
        const country = countries.get(id);
        if (!country) return id;
        return [country.name.zh, country.name.en, ...country.aliases].join(" ");
      })
      .join(" ");
    const category = categories.get(entry.categoryId);
    const categoryText = category
      ? [category.name.zh, category.name.en, category.tagline].join(" ")
      : entry.categoryId;
    const weaponText = entry.weaponIds
      .map((id) => {
        const weapon = weapons.get(id);
        if (!weapon) return id;
        return [weapon.name.zh, weapon.name.en, ...weapon.name.aliases].join(" ");
      })
      .join(" ");

    const doc: Omit<SearchDocument, "allText"> = {
      entry,
      name: normalizeText(`${entry.nameZh} ${entry.nameEn}`),
      aliases: normalizeText(entry.aliases.join(" ")),
      organizations: normalizeText(organizationText),
      countries: normalizeText(countryText),
      categories: normalizeText(categoryText),
      weapons: normalizeText(weaponText),
      tags: normalizeText(entry.tags.join(" ")),
      summary: normalizeText(entry.summary),
      id: normalizeText(entry.id.replace(/-/g, " ")),
    };

    return {
      ...doc,
      allText: [
        doc.name,
        doc.aliases,
        doc.organizations,
        doc.countries,
        doc.categories,
        doc.weapons,
        doc.tags,
        doc.summary,
        doc.id,
      ].join(" "),
    };
  });
}

const FIELD_WEIGHTS: [keyof SearchDocument, number][] = [
  ["name", 14],
  ["aliases", 11],
  ["organizations", 6],
  ["weapons", 6],
  ["countries", 5],
  ["categories", 5],
  ["tags", 4],
  ["id", 6],
  ["summary", 1.5],
];

export interface SearchResult {
  entry: AircraftIndexEntry;
  score: number;
}

export function searchAircraft(documents: SearchDocument[], query: string): SearchResult[] {
  const rawTokens = query.trim().split(/\s+/).filter(Boolean);
  const tokens = rawTokens.map(normalizeText).filter(Boolean);
  const fullQuery = tokens.join("");
  if (!fullQuery) return [];
  if (tokens.length === 0) return [];

  const results: SearchResult[] = [];
  for (const document of documents) {
    let score = 0;
    let matchedAllTokens = true;

    for (const token of tokens) {
      const appearsInAnyField = document.allText.includes(token);
      if (!appearsInAnyField) {
        matchedAllTokens = false;
        break;
      }
      for (const [field, weight] of FIELD_WEIGHTS) {
        if (String(document[field]).includes(token)) {
          score += weight;
        }
      }
    }

    if (!matchedAllTokens) continue;

    if (document.name === fullQuery) score += 28;
    else if (document.name.includes(fullQuery)) score += 12;
    else if (document.aliases.includes(fullQuery)) score += 9;

    // Names should outrank descriptions even when a token appears in many fields.
    if (document.name.includes(fullQuery) || document.aliases.includes(fullQuery)) score += 4;

    results.push({ entry: document.entry, score });
  }

  return results.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.entry.nameZh.localeCompare(b.entry.nameZh, "zh-CN");
  });
}

export interface BrowseFilters {
  q: string;
  categories: string[];
  countries: string[];
  organizations: string[];
  statuses: string[];
  decades: string[];
}

export const EMPTY_FILTERS: BrowseFilters = {
  q: "",
  categories: [],
  countries: [],
  organizations: [],
  statuses: [],
  decades: [],
};

export function hasActiveFilters(filters: BrowseFilters): boolean {
  return (
    filters.q.trim().length > 0 ||
    filters.categories.length > 0 ||
    filters.countries.length > 0 ||
    filters.organizations.length > 0 ||
    filters.statuses.length > 0 ||
    filters.decades.length > 0
  );
}

function matchesAny(selected: string[], actual: string[]): boolean {
  if (selected.length === 0) return true;
  return selected.some((value) => actual.includes(value));
}

export function filterAircraft(
  entries: AircraftIndexEntry[],
  filters: BrowseFilters,
  documents: SearchDocument[],
  matchedIds: Set<string> | null,
): AircraftIndexEntry[] {
  return entries.filter((entry) => {
    if (matchedIds && !matchedIds.has(entry.id)) return false;
    if (!matchesAny(filters.categories, [entry.categoryId])) return false;
    if (!matchesAny(filters.countries, entry.countryIds)) return false;
    if (!matchesAny(filters.organizations, entry.organizationIdsWithAncestors)) return false;
    if (!matchesAny(filters.statuses, [entry.status])) return false;
    if (filters.decades.length > 0) {
      if (entry.firstFlightYear === null) return false;
      const decade = String(Math.floor(entry.firstFlightYear / 10) * 10);
      if (!filters.decades.includes(decade)) return false;
    }
    return true;
  });
}

export type SortKey =
  | "relevance"
  | "name"
  | "first-flight-desc"
  | "first-flight-asc"
  | "speed-desc"
  | "ceiling-desc"
  | "range-desc"
  | "passengers-desc"
  | "payload-desc";

function compareNullableDesc(a: number | null, b: number | null): number {
  if (a === null && b === null) return 0;
  if (a === null) return 1;
  if (b === null) return -1;
  return b - a;
}

export function sortAircraft(
  entries: AircraftIndexEntry[],
  sort: SortKey,
  relevance: Map<string, number> | null,
): AircraftIndexEntry[] {
  const byName = (a: AircraftIndexEntry, b: AircraftIndexEntry) =>
    a.nameZh.localeCompare(b.nameZh, "zh-CN");

  return [...entries].sort((a, b) => {
    switch (sort) {
      case "name":
        return byName(a, b);
      case "first-flight-desc":
        return (
          compareNullableDesc(a.firstFlightYear, b.firstFlightYear) || byName(a, b)
        );
      case "first-flight-asc": {
        if (a.firstFlightYear === null && b.firstFlightYear === null) return byName(a, b);
        if (a.firstFlightYear === null) return 1;
        if (b.firstFlightYear === null) return -1;
        return a.firstFlightYear - b.firstFlightYear || byName(a, b);
      }
      case "speed-desc":
        return compareNullableDesc(a.maxSpeedKmh, b.maxSpeedKmh) || byName(a, b);
      case "ceiling-desc":
        return compareNullableDesc(a.serviceCeilingM, b.serviceCeilingM) || byName(a, b);
      case "range-desc":
        return compareNullableDesc(a.rangeKm, b.rangeKm) || byName(a, b);
      case "passengers-desc":
        return compareNullableDesc(a.passengerMax, b.passengerMax) || byName(a, b);
      case "payload-desc":
        return compareNullableDesc(a.maxPayloadKg, b.maxPayloadKg) || byName(a, b);
      case "relevance":
      default:
        if (relevance) {
          const scoreA = relevance.get(a.id) ?? -1;
          const scoreB = relevance.get(b.id) ?? -1;
          if (scoreA !== scoreB) return scoreB - scoreA;
        }
        return byName(a, b);
    }
  });
}
