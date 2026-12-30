import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  buildSearchDocuments,
  filterAircraft,
  searchAircraft,
  EMPTY_FILTERS,
} from "../search";
import type { AircraftIndexEntry, TaxonomyData } from "../types";

const generated = path.resolve(process.cwd(), "src", "generated");
const entries = JSON.parse(
  readFileSync(path.join(generated, "aircraft-index.json"), "utf8"),
) as AircraftIndexEntry[];
const taxonomy = JSON.parse(
  readFileSync(path.join(generated, "taxonomy.json"), "utf8"),
) as TaxonomyData;
const documents = buildSearchDocuments(entries, taxonomy);

function idsFor(query: string): string[] {
  return searchAircraft(documents, query).map((result) => result.entry.id);
}

describe("search and filters", () => {
  it("finds aircraft through organisation aliases", () => {
    expect(idsFor("臭鼬")).toEqual(expect.arrayContaining(["f-22a", "f-35a"]));
    expect(idsFor("图波列夫")).toContain("tu-160m");
  });

  it("ranks the exact variant name first for model queries", () => {
    expect(idsFor("歼-20S")[0]).toBe("j-20s");
    expect(idsFor("J-20A")[0]).toBe("j-20a");
    expect(idsFor("运-20B")[0]).toBe("y-20b");
    expect(idsFor("j20s")).toContain("j-20s");
    expect(idsFor("f35")).toEqual(expect.arrayContaining(["f-35a", "f-35b", "f-35c"]));
  });

  it("filters by category, country, organisation and decade", () => {
    const fighters = filterAircraft(
      entries,
      { ...EMPTY_FILTERS, categories: ["fighter"] },
      documents,
      null,
    );
    expect(fighters.length).toBeGreaterThan(5);
    expect(fighters.every((entry) => entry.categoryId === "fighter")).toBe(true);

    const china = filterAircraft(
      entries,
      { ...EMPTY_FILTERS, countries: ["cn"] },
      documents,
      null,
    );
    expect(china.map((entry) => entry.id)).toEqual(
      expect.arrayContaining(["j-20s", "y-20b", "kj-500", "c919"]),
    );

    const lockheed = filterAircraft(
      entries,
      { ...EMPTY_FILTERS, organizations: ["lockheed-martin"] },
      documents,
      null,
    );
    expect(lockheed.map((entry) => entry.id)).toEqual(
      expect.arrayContaining(["f-22a", "f-35a"]),
    );

    const nineties = filterAircraft(
      entries,
      { ...EMPTY_FILTERS, decades: ["1990"] },
      documents,
      null,
    );
    expect(nineties.length).toBeGreaterThan(0);
    expect(nineties.every((entry) => entry.firstFlightYear !== null && entry.firstFlightYear < 2000)).toBe(
      true,
    );
  });

  it("combines full-text search with filters", () => {
    const matches = searchAircraft(documents, "隐身");
    const matchedIds = new Set(matches.map((result) => result.entry.id));
    const filtered = filterAircraft(
      entries,
      { ...EMPTY_FILTERS, categories: ["fighter"] },
      documents,
      matchedIds,
    );
    expect(filtered.length).toBeGreaterThan(0);
    expect(filtered.every((entry) => entry.categoryId === "fighter")).toBe(true);
  });
});
