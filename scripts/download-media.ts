import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import path from "node:path";
import { loadDataset } from "./lib/dataset";
import type { Media } from "../src/lib/schema";

/**
 * Fetch media files referenced by aircraft JSON from Wikimedia Commons.
 *
 * The tool is intentionally build-independent: it reads the recorded Commons
 * file page URL, builds a Special:FilePath URL, and downloads through the
 * images.weserv.nl image proxy. It is useful when adding a new photo or when a
 * machine cannot reach upload.wikimedia.org directly.
 *
 *   pnpm media:download          # download missing files only
 *   pnpm media:download --force  # re-download every file
 *   pnpm media:download --only=b737-100,b737-200
 */

const root = process.cwd();
const force = process.argv.includes("--force");
const onlyIndex = process.argv.findIndex((arg) => arg === "--only" || arg.startsWith("--only="));
let only: Set<string> | null = null;
if (onlyIndex >= 0) {
  const onlyArg = process.argv[onlyIndex] ?? "";
  const ids: string[] = [];
  if (onlyArg.startsWith("--only=")) ids.push(onlyArg.slice("--only=".length));
  else {
    const next = process.argv[onlyIndex + 1];
    if (next && !next.startsWith("--")) ids.push(next);
  }
  // pnpm can split a comma-separated option into multiple positional tokens.
  // Treat those trailing tokens as more aircraft IDs.
  for (let index = onlyIndex + (onlyArg.startsWith("--only=") ? 1 : 2); index < process.argv.length; index += 1) {
    const token = process.argv[index];
    if (token && !token.startsWith("--")) ids.push(token);
  }
  only = new Set(ids.flatMap((value) => value.split(",")).map((id) => id.trim()).filter(Boolean));
}
const dataset = loadDataset();

function pickOutputExtension(src: string): "jpg" | "png" | "webp" {
  const lower = src.toLowerCase();
  if (lower.endsWith(".png")) return "png";
  if (lower.endsWith(".webp")) return "webp";
  return "jpg";
}

function fileTitleFromCommonsUrl(sourceUrl: string): string | null {
  try {
    const url = new URL(sourceUrl);
    if (!url.hostname.endsWith("wikimedia.org")) return null;
    const marker = "/wiki/File:";
    const index = url.pathname.indexOf(marker);
    if (index < 0) return null;
    const title = decodeURIComponent(url.pathname.slice(index + marker.length));
    return title.length > 0 ? title : null;
  } catch {
    return null;
  }
}

function sleep(milliseconds: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function downloadOne(aircraftId: string, media: Media): Promise<"downloaded" | "skipped" | "failed"> {
  const outputPath = path.join(root, "public", media.src.replace(/^\//, ""));
  if (!force && existsSync(outputPath) && statSync(outputPath).size > 0) {
    return "skipped";
  }

  const title = fileTitleFromCommonsUrl(media.sourceUrl);
  if (!title) {
    console.log(`  ! ${aircraftId}/${media.id}: 无法从 sourceUrl 解析 Commons 文件名`);
    return "failed";
  }

  const output = pickOutputExtension(media.src);
  const source = `commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(title)}`;
  const candidates = [
    `https://images.weserv.nl/?url=${encodeURIComponent(source)}&w=1600&output=${output}&q=82`,
  ];

  const normalized = title.replace(/ /g, "_");
  const hash = createHash("md5").update(normalized).digest("hex");
  const sourceExtension = title.split(".").pop()?.toLowerCase() ?? "";

  // Thumbnail URLs often stay reachable when the upload origin or
  // Special:FilePath is rate-limited. For vector files the rendered thumbnail
  // carries an additional .png suffix.
  const thumbnailName =
    ["svg", "tif", "tiff"].includes(sourceExtension) ? `${normalized}.png` : normalized;
  // Wikimedia only renders a fixed set of thumbnail widths. 1600px is not one
  // of them and returns 400/404 for files that are not already cached, so use
  // the next standard size up (1920px) and let the proxy resize it to 1600.
  const thumbnailTarget = `thumb.wikimedia.org/wikipedia/commons/thumb/${hash[0]}/${hash.slice(0, 2)}/${encodeURIComponent(normalized)}/1920px-${encodeURIComponent(thumbnailName)}`;
  candidates.push(
    `https://images.weserv.nl/?url=${encodeURIComponent(thumbnailTarget)}&w=1600&output=${output}&q=82`,
  );
  // The upload origin serves the canonical file path. Asking the image proxy
  // to fetch that path can succeed when Special:FilePath and the thumbnail
  // origin are rate-limited.
  const uploadTarget = `upload.wikimedia.org/wikipedia/commons/${hash[0]}/${hash.slice(0, 2)}/${encodeURIComponent(normalized)}`;
  candidates.push(
    `https://images.weserv.nl/?url=${encodeURIComponent(uploadTarget)}&w=1600&output=${output}&q=82`,
  );

  // Some Commons files are rejected by the image proxy (for example when the
  // proxy's own request to Wikimedia is rate-limited). If the original format
  // already matches the requested output format, try the original upload URL
  // directly as a fallback.
  const sameFormat =
    (output === "jpg" && ["jpg", "jpeg"].includes(sourceExtension)) ||
    output === sourceExtension;
  if (sameFormat) {
    candidates.push(
      `https://upload.wikimedia.org/wikipedia/commons/${hash[0]}/${hash.slice(0, 2)}/${encodeURIComponent(normalized)}`,
    );
  }

  for (let attempt = 0; attempt < 2; attempt += 1) {
    for (const url of candidates) {
      try {
        const response = await fetch(url, {
          headers: {
            "User-Agent": "WorldAircraftAtlas/0.6 (local educational project)",
            Accept: "image/webp,image/png,image/jpeg,image/*;q=0.8",
          },
        });
        if (!response.ok) {
          console.log(`  ! ${aircraftId}/${media.id}: HTTP ${response.status} (${title})`);
          continue;
        }
        const contentType = response.headers.get("content-type") ?? "";
        if (!contentType.startsWith("image/")) {
          console.log(`  ! ${aircraftId}/${media.id}: 返回内容不是图片（${contentType}）`);
          continue;
        }
        const bytes = Buffer.from(await response.arrayBuffer());
        if (bytes.length < 2_000) {
          console.log(`  ! ${aircraftId}/${media.id}: 下载文件过小（${bytes.length} bytes）`);
          continue;
        }
        mkdirSync(path.dirname(outputPath), { recursive: true });
        writeFileSync(outputPath, bytes);
        console.log(`  ✓ ${aircraftId}/${media.id}: ${(bytes.length / 1024).toFixed(0)} KB`);
        return "downloaded";
      } catch (error) {
        console.log(`  ! ${aircraftId}/${media.id}: ${String(error)}`);
      }
    }
    if (attempt === 0) await sleep(1_500);
  }
  return "failed";
}

const counts = { downloaded: 0, skipped: 0, failed: 0 };

for (const aircraft of dataset.aircraft) {
  if (only && !only.has(aircraft.id)) continue;
  if (aircraft.media.length === 0) continue;
  console.log(`${aircraft.id} (${aircraft.media.length})`);
  for (const media of aircraft.media) {
    const result = await downloadOne(aircraft.id, media);
    counts[result] += 1;
    await sleep(400);
  }
}

console.log(
  `\n完成：下载 ${counts.downloaded}，已存在跳过 ${counts.skipped}，失败 ${counts.failed}`,
);

if (counts.failed > 0) {
  process.exitCode = 1;
}
