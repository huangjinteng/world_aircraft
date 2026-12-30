import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const index = JSON.parse(
  readFileSync(path.join(root, "src", "generated", "aircraft-index.json"), "utf8"),
) as {
  id: string;
  nameZh: string;
  nameEn: string;
  categoryId: string;
  countryIds: string[];
  organizationIds: string[];
  status: string;
  firstFlight: string;
  introduced: string | null;
  crewMax: number;
  passengerMax: number | null;
  maxSpeedKmh: number | null;
  serviceCeilingM: number | null;
  rangeKm: number | null;
  maxPayloadKg: number | null;
  cargoPayloadKg: number | null;
  imageCount: number;
  sourceCount: number;
}[];
const taxonomy = JSON.parse(
  readFileSync(path.join(root, "src", "generated", "taxonomy.json"), "utf8"),
) as {
  categories: { id: string; name: { zh: string } }[];
  countries: { id: string; name: { zh: string } }[];
  organizations: { id: string; name: { zh: string } }[];
};

const categoryName = new Map(taxonomy.categories.map((item) => [item.id, item.name.zh]));
const countryName = new Map(taxonomy.countries.map((item) => [item.id, item.name.zh]));
const organizationName = new Map(taxonomy.organizations.map((item) => [item.id, item.name.zh]));

function csvCell(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return "";
  const text = String(value);
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

const columns = [
  "id",
  "name_zh",
  "name_en",
  "category",
  "countries",
  "organizations",
  "status",
  "first_flight",
  "introduced",
  "crew_max",
  "passenger_max",
  "max_speed_kmh",
  "service_ceiling_m",
  "range_km",
  "max_payload_kg",
  "cargo_payload_kg",
  "image_count",
  "source_count",
];

const rows = index.map((entry) =>
  [
    entry.id,
    entry.nameZh,
    entry.nameEn,
    categoryName.get(entry.categoryId) ?? entry.categoryId,
    entry.countryIds.map((id) => countryName.get(id) ?? id).join("|"),
    entry.organizationIds.map((id) => organizationName.get(id) ?? id).join("|"),
    entry.status,
    entry.firstFlight,
    entry.introduced,
    entry.crewMax,
    entry.passengerMax,
    entry.maxSpeedKmh === null ? null : Math.round(entry.maxSpeedKmh),
    entry.serviceCeilingM === null ? null : Math.round(entry.serviceCeilingM),
    entry.rangeKm === null ? null : Math.round(entry.rangeKm),
    entry.maxPayloadKg,
    entry.cargoPayloadKg,
    entry.imageCount,
    entry.sourceCount,
  ]
    .map(csvCell)
    .join(","),
);

const outputDirectory = path.join(root, "exports");
mkdirSync(outputDirectory, { recursive: true });
const outputPath = path.join(outputDirectory, "aircraft.csv");
// UTF-8 BOM keeps Chinese text readable when opened directly in Excel.
writeFileSync(outputPath, `\uFEFF${columns.join(",")}\n${rows.join("\n")}\n`, "utf8");
console.log(`已导出 ${index.length} 条机型到 exports/aircraft.csv`);
