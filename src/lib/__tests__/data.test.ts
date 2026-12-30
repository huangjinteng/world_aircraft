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
    expect(dataset.aircraft.length).toBe(64);
  });

  it("contains the required Chinese current-generation variants and iteration links", () => {
    const dataset = loadDataset();
    const ids = new Set(dataset.aircraft.map((item) => item.id));
    for (const id of [
      "j-10c",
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

  it("rejects a record missing occupancy", () => {
    const raw = JSON.parse(
      readFileSync(path.resolve(process.cwd(), "data", "aircraft", "f-22a.json"), "utf8"),
    ) as Record<string, unknown>;
    delete raw.occupancy;
    expect(AircraftSchema.safeParse(raw).success).toBe(false);
  });
});
