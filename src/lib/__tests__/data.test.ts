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
    expect(dataset.aircraft.length).toBe(374);
    expect(dataset.families.length).toBe(275);
    expect(dataset.countries.length).toBe(28);
    expect(dataset.organizations.length).toBe(98);
    expect(dataset.weapons.length).toBe(107);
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
      "an-2",
      "an-8",
      "an-12",
      "an-22",
      "an-24",
      "an-26",
      "an-32",
      "an-72",
      "an-74",
      "an-225",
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

  it("links the Antonov transport families", () => {
    const dataset = loadDataset();
    const links = (familyId: string) =>
      new Set(
        dataset.families
          .find((family) => family.id === familyId)
          ?.timeline.map((variant) => variant.aircraftId)
          .filter(Boolean) ?? [],
      );

    for (const id of ["an-26", "an-32"]) {
      expect(links("an-26-family").has(id), `an-26-family should link ${id}`).toBe(true);
    }
    for (const id of ["an-72", "an-74"]) {
      expect(links("an-72-family").has(id), `an-72-family should link ${id}`).toBe(true);
    }
    for (const id of ["an-124", "an-225"]) {
      expect(links("an-124-family").has(id), `an-124-family should link ${id}`).toBe(true);
    }
  });

  it("contains the v0.4 MiG lineage and global audit additions", () => {
    const dataset = loadDataset();
    const ids = new Set(dataset.aircraft.map((item) => item.id));
    for (const id of [
      "mig-1",
      "mig-3",
      "mig-9",
      "mig-15",
      "mig-15uti",
      "mig-17f",
      "mig-19s",
      "mig-21f-13",
      "mig-21mf",
      "mig-23mld",
      "mig-23bn",
      "mig-27k",
      "mig-25p",
      "mig-25rb",
      "mig-31bm",
      "mig-29k",
      "mig-29smt",
      "mig-35",
      "su-25",
      "su-27s",
      "su-30sm",
      "su-34",
      "su-57",
      "tu-22m3",
      "tu-144",
      "yak-9",
      "yak-38",
      "il-2m3",
      "il-28",
      "il-62m",
      "mi-28n",
      "ka-50",
      "ka-27",
      "la-7",
      "pe-2",
      "jas-39c",
      "ja-37",
      "mirage-2000-5",
      "hurricane-iic",
      "harrier-gr9",
      "fw-190a-8",
      "avro-vulcan-b2",
      "gloster-meteor-f8",
    ]) {
      expect(ids.has(id), `missing ${id}`).toBe(true);
    }
  });

  it("links the v0.4 MiG, Soviet and global expansion families", () => {
    const dataset = loadDataset();
    const links = (familyId: string) =>
      new Set(
        dataset.families
          .find((family) => family.id === familyId)
          ?.timeline.map((variant) => variant.aircraftId)
          .filter(Boolean) ?? [],
      );

    const expected: Array<[string, string[]]> = [
      ["mig-1-family", ["mig-1", "mig-3"]],
      ["mig-9-family", ["mig-9"]],
      ["mig-15-family", ["mig-15", "mig-15bis", "mig-15uti"]],
      ["mig-17-family", ["mig-17f"]],
      ["mig-19-family", ["mig-19s"]],
      ["mig-21-family", ["mig-21f-13", "mig-21mf", "mig-21bis"]],
      ["mig-23-family", ["mig-23mld", "mig-23bn", "mig-27k"]],
      ["mig-25-family", ["mig-25p", "mig-25rb", "mig-31bm"]],
      ["mig-29-family", ["mig-29a", "mig-29k", "mig-29smt", "mig-35"]],
      ["flanker-family", ["su-27s", "su-30sm", "su-34"]],
      ["su-25-family", ["su-25"]],
      ["su-57-family", ["su-57"]],
      ["tu-22m-family", ["tu-22m3"]],
      ["tu-144-family", ["tu-144"]],
      ["yak-9-family", ["yak-9"]],
      ["yak-38-family", ["yak-38"]],
      ["il-2-family", ["il-2m3"]],
      ["il-28-family", ["il-28"]],
      ["il-62-family", ["il-62m"]],
      ["mi-28-family", ["mi-28n"]],
      ["ka-50-family", ["ka-50", "ka-52"]],
      ["ka-27-family", ["ka-27"]],
      ["la-7-family", ["la-7"]],
      ["pe-2-family", ["pe-2"]],
      ["jas-39-family", ["jas-39c"]],
      ["ja-37-family", ["ja-37"]],
      ["mirage-2000-family", ["mirage-2000-5"]],
      ["hurricane-family", ["hurricane-iic"]],
      ["harrier-family", ["harrier-gr9"]],
      ["fw-190-family", ["fw-190a-8"]],
      ["vulcan-family", ["avro-vulcan-b2"]],
      ["meteor-family", ["gloster-meteor-f8"]],
    ];

    for (const [familyId, expectedIds] of expected) {
      for (const id of expectedIds) {
        expect(links(familyId).has(id), `${familyId} should link ${id}`).toBe(true);
      }
    }
  });

  it("contains the v0.5 JH-7 and China/Pakistan coverage additions", () => {
    const dataset = loadDataset();
    const ids = new Set(dataset.aircraft.map((item) => item.id));
    for (const id of [
      "jh-7",
      "jh-7a",
      "jf-17-block-3",
      "j-5",
      "j-6c",
      "q-5e",
      "y-8c",
      "y-9",
      "ag600m",
      "z-8g",
      "z-9",
      "z-19",
      "jl-9g",
      "ch-5",
    ]) {
      expect(ids.has(id), `missing ${id}`).toBe(true);
    }

    const links = (familyId: string) =>
      new Set(
        dataset.families
          .find((family) => family.id === familyId)
          ?.timeline.map((variant) => variant.aircraftId)
          .filter(Boolean) ?? [],
      );
    const expected: Array<[string, string[]]> = [
      ["jh-7-family", ["jh-7", "jh-7a"]],
      ["jf-17-family", ["jf-17-block-3"]],
      ["j-5-family", ["j-5"]],
      ["j-6-family", ["j-6c"]],
      ["q-5-family", ["q-5e"]],
      ["y-8-family", ["y-8c"]],
      ["y-9-family", ["y-9"]],
      ["ag600-family", ["ag600m"]],
      ["z-8-family", ["z-8g"]],
      ["z-9-family", ["z-9"]],
      ["z-19-family", ["z-19"]],
      ["jl-9-family", ["jl-9g"]],
      ["ch-5-family", ["ch-5"]],
    ];
    for (const [familyId, expectedIds] of expected) {
      for (const id of expectedIds) {
        expect(links(familyId).has(id), `${familyId} should link ${id}`).toBe(true);
      }
    }
  });

  it("contains the v0.6 Soviet design bureau expansion", () => {
    const dataset = loadDataset();
    const ids = new Set(dataset.aircraft.map((item) => item.id));
    for (const id of [
      "su-7b",
      "su-15",
      "su-17m4",
      "su-24m",
      "su-27ub",
      "su-30mki",
      "su-33",
      "su-47",
      "tu-2",
      "tu-4",
      "tu-22",
      "tu-104",
      "tu-114",
      "tu-128",
      "tu-134",
      "tu-214",
      "yak-1",
      "yak-3",
      "yak-15",
      "yak-28p",
      "yak-40",
      "yak-42",
      "yak-52",
      "yak-141",
      "il-4",
      "il-10",
      "il-18",
      "il-38",
      "il-78",
      "il-96",
      "il-114",
      "be-6",
      "be-12",
      "be-200",
      "a-50",
      "m-4",
      "3m",
      "vm-t",
      "m-55",
      "mi-2",
      "mi-4",
      "mi-6",
      "mi-14",
      "mi-35m",
      "ka-25",
      "ka-26",
      "ka-31",
      "ka-32",
      "ka-226",
      "lagg-3",
      "la-5",
      "la-9",
      "po-2",
      "i-15",
      "i-153",
      "pe-3",
      "pe-8",
      "li-2",
      "an-10",
      "an-14",
      "an-28",
      "an-70",
      "an-140",
      "an-148",
    ]) {
      expect(ids.has(id), `missing ${id}`).toBe(true);
    }

    const links = (familyId: string) =>
      new Set(
        dataset.families
          .find((family) => family.id === familyId)
          ?.timeline.map((variant) => variant.aircraftId)
          .filter(Boolean) ?? [],
      );
    const expected: Array<[string, string[]]> = [
      ["su-7-family", ["su-7b"]],
      ["su-15-family", ["su-15"]],
      ["su-17-family", ["su-17m4"]],
      ["su-24-family", ["su-24m"]],
      ["flanker-family", ["su-27ub", "su-30mki", "su-33"]],
      ["su-47-family", ["su-47"]],
      ["tu-2-family", ["tu-2"]],
      ["tu-4-family", ["tu-4"]],
      ["tu-22-family", ["tu-22"]],
      ["tu-104-family", ["tu-104"]],
      ["tu-114-family", ["tu-114"]],
      ["tu-128-family", ["tu-128"]],
      ["tu-134-family", ["tu-134"]],
      ["tu-204-family", ["tu-214"]],
      ["yak-1-family", ["yak-1"]],
      ["yak-3-family", ["yak-3"]],
      ["yak-15-family", ["yak-15"]],
      ["yak-28-family", ["yak-28p"]],
      ["yak-40-family", ["yak-40"]],
      ["yak-42-family", ["yak-42"]],
      ["yak-52-family", ["yak-52"]],
      ["yak-141-family", ["yak-141"]],
      ["il-4-family", ["il-4"]],
      ["il-2-family", ["il-10"]],
      ["il-18-family", ["il-18"]],
      ["il-38-family", ["il-38"]],
      ["il-78-family", ["il-78"]],
      ["il-96-family", ["il-96"]],
      ["il-114-family", ["il-114"]],
      ["be-6-family", ["be-6"]],
      ["be-12-family", ["be-12"]],
      ["be-200-family", ["be-200"]],
      ["a-50-family", ["a-50"]],
      ["m-4-family", ["m-4", "3m", "vm-t"]],
      ["m-55-family", ["m-55"]],
      ["mi-2-family", ["mi-2"]],
      ["mi-4-family", ["mi-4"]],
      ["mi-6-family", ["mi-6"]],
      ["mi-14-family", ["mi-14"]],
      ["mi-24-family", ["mi-35m"]],
      ["ka-25-family", ["ka-25"]],
      ["ka-26-family", ["ka-26"]],
      ["ka-27-family", ["ka-31", "ka-32"]],
      ["ka-226-family", ["ka-226"]],
      ["lagg-3-family", ["lagg-3"]],
      ["la-5-family", ["la-5"]],
      ["la-9-family", ["la-9"]],
      ["po-2-family", ["po-2"]],
      ["i-15-family", ["i-15", "i-153"]],
      ["pe-2-family", ["pe-3"]],
      ["pe-8-family", ["pe-8"]],
      ["li-2-family", ["li-2"]],
      ["an-10-family", ["an-10"]],
      ["an-14-family", ["an-14"]],
      ["an-28-family", ["an-28"]],
      ["an-70-family", ["an-70"]],
      ["an-140-family", ["an-140"]],
      ["an-148-family", ["an-148"]],
    ];
    for (const [familyId, expectedIds] of expected) {
      for (const id of expectedIds) {
        expect(links(familyId).has(id), `${familyId} should link ${id}`).toBe(true);
      }
    }
  });

  it("allows gun-only fighters to keep an empty catalog weapon list", () => {
    for (const id of ["yak-3", "yak-15"]) {
      const raw = JSON.parse(
        readFileSync(path.resolve(process.cwd(), "data", "aircraft", `${id}.json`), "utf8"),
      ) as { armament?: { weapons?: unknown[] } };
      expect(raw.armament?.weapons).toEqual([]);
      expect(AircraftSchema.safeParse(raw).success).toBe(true);
    }
  });

  it("contains the v0.7 country-dimension expansion", () => {
    const dataset = loadDataset();
    const ids = new Set(dataset.aircraft.map((item) => item.id));
    for (const id of [
      "a-10c",
      "f-117a",
      "f-111f",
      "b-25j",
      "p-38l",
      "f-5e",
      "av-8b",
      "a-4e",
      "avro-lancaster-b1",
      "de-havilland-mosquito-fb6",
      "english-electric-canberra-b6",
      "english-electric-lightning-f6",
      "panavia-tornado-gr4",
      "mirage-iii-e",
      "mirage-f1-c",
      "super-etendard",
      "caravelle",
      "bf-110g-4",
      "ju-88a-4",
      "me-163b",
      "macchi-c202",
      "fiat-g91",
      "aermacchi-mb339",
      "casa-c295",
      "casa-c101",
      "saab-j35f-draken",
      "saab-j29f-tunnan",
      "saab-105",
      "pilatus-pc-21",
      "pilatus-pc-12",
      "fokker-f27",
      "fokker-f28",
      "vl-myrsky",
      "valmet-vinka",
      "mitsubishi-f-2a",
      "mitsubishi-f-15j",
      "kawasaki-t-4",
      "kawasaki-p-1",
      "kawasaki-c-2",
      "kai-fa-50",
      "kai-kf-21",
      "kai-surion",
      "hal-tejas",
      "hal-dhruv",
      "iai-kfir",
      "iai-lavi",
      "tai-kaan",
      "tai-t-129",
      "embraer-e190",
      "embraer-emb314-super-tucano",
      "embraer-kc-390",
      "avro-canada-cf-105",
      "bombardier-crj-700",
      "de-havilland-canada-dhc-6",
      "cac-ca-27-sabre",
      "gaf-nomad",
      "aero-l-39c",
      "aero-l-29-delfin",
      "aero-l-159",
      "pzl-ts-11-iskra",
      "pzl-m28-skytruck",
      "pzl-p-11c",
      "an-178",
      "an-71",
    ]) {
      expect(ids.has(id), `missing ${id}`).toBe(true);
    }

    const links = (familyId: string) =>
      new Set(
        dataset.families
          .find((family) => family.id === familyId)
          ?.timeline.map((variant) => variant.aircraftId)
          .filter(Boolean) ?? [],
      );
    const expected: Array<[string, string]> = [
      ["a-10-family", "a-10c"],
      ["f-117-family", "f-117a"],
      ["f-111-family", "f-111f"],
      ["b-25-family", "b-25j"],
      ["p-38-family", "p-38l"],
      ["f-5-family", "f-5e"],
      ["harrier-family", "av-8b"],
      ["a-4-family", "a-4e"],
      ["lancaster-family", "avro-lancaster-b1"],
      ["mosquito-family", "de-havilland-mosquito-fb6"],
      ["canberra-family", "english-electric-canberra-b6"],
      ["lightning-family", "english-electric-lightning-f6"],
      ["tornado-family", "panavia-tornado-gr4"],
      ["mirage-iii-family", "mirage-iii-e"],
      ["mirage-f1-family", "mirage-f1-c"],
      ["super-etendard-family", "super-etendard"],
      ["caravelle-family", "caravelle"],
      ["bf-110-family", "bf-110g-4"],
      ["ju-88-family", "ju-88a-4"],
      ["me-163-family", "me-163b"],
      ["c202-family", "macchi-c202"],
      ["g-91-family", "fiat-g91"],
      ["mb-339-family", "aermacchi-mb339"],
      ["c-295-family", "casa-c295"],
      ["c-101-family", "casa-c101"],
      ["saab-j-35-family", "saab-j35f-draken"],
      ["j-29-family", "saab-j29f-tunnan"],
      ["saab-105-family", "saab-105"],
      ["pc-21-family", "pilatus-pc-21"],
      ["pc-12-family", "pilatus-pc-12"],
      ["f27-family", "fokker-f27"],
      ["f28-family", "fokker-f28"],
      ["myrsky-family", "vl-myrsky"],
      ["vinka-family", "valmet-vinka"],
      ["f-2-family", "mitsubishi-f-2a"],
      ["f-15-family", "mitsubishi-f-15j"],
      ["kawasaki-t-4-family", "kawasaki-t-4"],
      ["p-1-family", "kawasaki-p-1"],
      ["c-2-family", "kawasaki-c-2"],
      ["fa-50-family", "kai-fa-50"],
      ["kf-21-family", "kai-kf-21"],
      ["surion-family", "kai-surion"],
      ["tejas-family", "hal-tejas"],
      ["dhruv-family", "hal-dhruv"],
      ["kfir-family", "iai-kfir"],
      ["lavi-family", "iai-lavi"],
      ["kaan-family", "tai-kaan"],
      ["t-129-family", "tai-t-129"],
      ["e190-family", "embraer-e190"],
      ["super-tucano-family", "embraer-emb314-super-tucano"],
      ["kc-390-family", "embraer-kc-390"],
      ["cf-105-family", "avro-canada-cf-105"],
      ["crj-family", "bombardier-crj-700"],
      ["dhc-6-family", "de-havilland-canada-dhc-6"],
      ["ca-27-family", "cac-ca-27-sabre"],
      ["nomad-family", "gaf-nomad"],
      ["l-39-family", "aero-l-39c"],
      ["l-29-family", "aero-l-29-delfin"],
      ["l-159-family", "aero-l-159"],
      ["ts-11-family", "pzl-ts-11-iskra"],
      ["m28-family", "pzl-m28-skytruck"],
      ["p-11-family", "pzl-p-11c"],
      ["an-178-family", "an-178"],
      ["an-71-family", "an-71"],
    ];
    for (const [familyId, id] of expected) {
      expect(links(familyId).has(id), `${familyId} should link ${id}`).toBe(true);
    }

    // v0.7 adds ten countries/regions to the taxonomy, all with at least one aircraft.
    for (const countryId of ["in", "kr", "br", "ca", "au", "pl", "cs", "cz", "nl", "fi"]) {
      expect(
        dataset.aircraft.some((item) => item.countryIds.includes(countryId)),
        `${countryId} should have at least one aircraft`,
      ).toBe(true);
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
