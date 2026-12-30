import { describe, expect, it } from "vitest";
import { loadDataset, summarize, validateDataset } from "../../../scripts/lib/dataset";
import { AircraftSchema } from "../schema";
import { readFileSync } from "node:fs";
import path from "node:path";

describe("published dataset", () => {
  it("passes all structural, reference and media checks", () => {
    const dataset = loadDataset();
    const issues = validateDataset(dataset);
    const { errors, warnings } = summarize(issues);
    expect(errors, issues.filter((issue) => issue.severity === "error").map((issue) => `${issue.file}: ${issue.message}`).join("\n")).toBe(0);
    expect(warnings, issues.filter((issue) => issue.severity === "warning").map((issue) => `${issue.file}: ${issue.message}`).join("\n")).toBe(0);
    expect(dataset.aircraft.length).toBe(179);
    expect(dataset.families.length).toBe(113);
  });

  it("contains the required Chinese current-generation variants and iteration links", () => {
    const dataset = loadDataset();
    const ids = new Set(dataset.aircraft.map((item) => item.id));
    for (const id of [
      "j-10c",
      "j-10",
      "j-10a",
      "j-10b",
      "j-11",
      "j-11b",
      "j-11bg",
      "j-15",
      "j-15d",
      "j-8b",
      "j-7e",
      "j-15t",
      "j-15dt",
      "j-16",
      "j-16d",
      "j-20",
      "j-20a",
      "j-20s",
      "j-35",
      "j-35a",
      "y-20",
      "y-20a",
      "y-20b",
      "yy-20a",
      "yy-20b",
      "kj-3000",
      "h-6k",
      "h-6n",
      "b737-100",
      "b737-200",
      "b737-800",
      "b737-900er",
      "b737-max-7",
      "b737-max-10",
      "b747-100",
      "b747-400",
      "b747-8f",
      "c-5a",
      "c-5m",
      "b-17g",
      "b-29a",
      "b-2a-block-30",
      "b-21a",
      "dc-3",
      "f-4e",
      "f-14a",
      "mig-15bis",
      "u-2s",
      "sr-71a",
      "bf-109e-3",
      "he-111h-6",
      "ju-52-3m",
      "i-16-type-24",
      "ju-87b-2",
    ]) {
      expect(ids.has(id), `missing ${id}`).toBe(true);
    }

    const j20Family = dataset.families.find((family) => family.id === "j-20-family");
    expect(j20Family).toBeDefined();
    const linked = new Set(
      j20Family?.timeline.map((variant) => variant.aircraftId).filter(Boolean) ?? [],
    );
    for (const id of ["j-20", "j-20a", "j-20s"]) {
      expect(linked.has(id), `j-20-family should link ${id}`).toBe(true);
    }

    const y20Family = dataset.families.find((family) => family.id === "y-20-family");
    const y20Ids = new Set(
      y20Family?.timeline.map((variant) => variant.aircraftId).filter(Boolean) ?? [],
    );
    for (const id of ["y-20", "y-20a", "y-20b", "yy-20a", "kj-3000"]) {
      expect(y20Ids.has(id), `y-20-family should link ${id}`).toBe(true);
    }
  });

  it("links the expanded 737, 747, J-10 and J-11/15 families", () => {
    const dataset = loadDataset();
    const links = (familyId: string) =>
      new Set(
        dataset.families
          .find((family) => family.id === familyId)
          ?.timeline.map((variant) => variant.aircraftId)
          .filter(Boolean) ?? [],
      );

    for (const id of ["b737-100", "b737-800", "b737-max-10", "b737-max-8"]) {
      expect(links("737-family").has(id), `737-family should link ${id}`).toBe(true);
    }
    for (const id of ["b747-100", "b747-400", "b747-8f", "b747-8"]) {
      expect(links("747-family").has(id), `747-family should link ${id}`).toBe(true);
    }
    for (const id of ["j-10", "j-10a", "j-10b", "j-10c", "j-10ce"]) {
      expect(links("j-10-family").has(id), `j-10-family should link ${id}`).toBe(true);
    }
    for (const id of ["j-11", "j-11b", "j-15", "j-16", "j-16d"]) {
      expect(links("flanker-family").has(id), `flanker-family should link ${id}`).toBe(true);
    }
  });

  it("rejects a record missing occupancy", () => {
    const raw = JSON.parse(
      readFileSync(path.resolve(process.cwd(), "data", "aircraft", "f-22a.json"), "utf8"),
    ) as Record<string, unknown>;
    delete raw.occupancy;
    expect(AircraftSchema.safeParse(raw).success).toBe(false);
  });
});
