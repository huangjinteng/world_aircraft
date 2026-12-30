import { existsSync, writeFileSync } from "node:fs";
import path from "node:path";

const id = process.argv[2];
const familyArg = process.argv.find((argument) => argument.startsWith("--family="));
const requestedFamily = familyArg?.slice("--family=".length);

if (!id) {
  console.log("用法：pnpm data:new <aircraft-id> [--family=<family-id>]");
  console.log("示例：pnpm data:new boeing-777-9 --family=777-family");
  process.exit(0);
}

if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) {
  console.error("机型 ID 只能使用小写字母、数字和连字符。");
  process.exit(1);
}

const root = process.cwd();
const aircraftPath = path.join(root, "data", "aircraft", `${id}.json`);
if (existsSync(aircraftPath)) {
  console.error(`文件已存在：data/aircraft/${id}.json`);
  process.exit(1);
}

const familyId = requestedFamily ?? `${id}-family`;
const familyPath = path.join(root, "data", "families", `${familyId}.json`);
const createFamily = !existsSync(familyPath);

if (!createFamily && !requestedFamily) {
  console.error("默认的新家族文件已存在，请确认是否应通过 --family 指定已有家族。");
  process.exit(1);
}

const sourceId = "s1";
const aircraft = {
  id,
  familyId,
  name: { zh: "TODO 中文名", en: "TODO English name", aliases: [] },
  categoryId: "trainer",
  countryIds: ["us"],
  organizations: [{ id: "boeing", role: "prime" }],
  status: "unknown",
  firstFlight: "2000",
  summary: "TODO",
  overview: [{ text: "TODO：填写至少十个字符的原创概述。", sourceIds: [sourceId] }],
  tags: [],
  occupancy: {
    crew: { min: 1, max: 1 },
    passengers: { typical: 0, max: 0, note: "TODO" },
    sourceIds: [sourceId],
  },
  dimensions: {
    length: { value: 1, unit: "m", basis: "estimated", sourceIds: [sourceId] },
    wingspan: { value: 1, unit: "m", basis: "estimated", sourceIds: [sourceId] },
  },
  weights: {
    maxTakeoff: { value: 1, unit: "kg", basis: "estimated", sourceIds: [sourceId] },
  },
  performance: {
    maxSpeed: { value: 1, unit: "km/h", basis: "estimated", sourceIds: [sourceId] },
    serviceCeiling: { value: 1, unit: "m", basis: "estimated", sourceIds: [sourceId] },
  },
  flightEnvelope: {
    mode: "unavailable",
    note: "TODO：补全公开性能数据后改为 derived 或 sourced。",
  },
  powerplant: [
    {
      count: 1,
      designation: "TODO",
      type: "TODO",
      sourceIds: [sourceId],
    },
  ],
  flightControl: {
    system: "TODO",
    features: ["TODO"],
    sourceIds: [sourceId],
  },
  landingGear: {
    layout: "tricycle",
    retractable: true,
    notes: "TODO",
    sourceIds: [sourceId],
  },
  media: [],
  sources: [
    {
      id: sourceId,
      title: "TODO",
      url: "https://example.com/",
      accessedAt: "2026-12-30",
      type: "other",
    },
  ],
  lastReviewed: "2026-12-30",
};

writeFileSync(aircraftPath, `${JSON.stringify(aircraft, null, 2)}\n`, "utf8");
console.log(`已创建：data/aircraft/${id}.json`);

if (createFamily) {
  const family = {
    id: familyId,
    name: { zh: "TODO 家族名", en: "TODO family" },
    aliases: [],
    summary: "TODO",
    timeline: [
      {
        id,
        designation: "TODO",
        designationEn: "TODO",
        status: "unknown",
        aircraftId: id,
        summary: "TODO",
        sourceIds: ["f1"],
      },
    ],
    sources: [
      {
        id: "f1",
        title: "TODO",
        url: "https://example.com/",
        accessedAt: "2026-12-30",
        type: "other",
      },
    ],
  };
  writeFileSync(familyPath, `${JSON.stringify(family, null, 2)}\n`, "utf8");
  console.log(`已创建：data/families/${familyId}.json`);
} else {
  console.log(
    `家族文件已存在：data/families/${familyId}.json。请手动在该家族的 timeline 中追加本机型（aircraftId: ${id}）。`,
  );
}
console.log("下一步：填写全部 TODO、替换来源、添加本地媒体，然后运行 pnpm data:validate。");
