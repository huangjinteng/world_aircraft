import { loadDataset, summarize, validateDataset } from "./lib/dataset";

const strict = process.argv.includes("--strict");
const dataset = loadDataset();
const issues = validateDataset(dataset);
const { errors, warnings } = summarize(issues);

for (const issue of issues) {
  const icon = issue.severity === "error" ? "✖" : "▲";
  console.log(`${icon} [${issue.severity}] ${issue.file}: ${issue.message}`);
}

console.log("");
console.log(
  `已加载：${dataset.aircraft.length} 款机型 / ${dataset.families.length} 个家族 / ${dataset.categories.length} 个类别 / ${dataset.weapons.length} 种武器`,
);
console.log(`校验结果：${errors} 个错误，${warnings} 个警告${strict ? "（严格模式：警告也视为失败）" : ""}`);

if (errors > 0 || (strict && warnings > 0)) {
  process.exitCode = 1;
}
