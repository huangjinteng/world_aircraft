# Research workspace

本目录用于检索日志、人工复核备注、图片候选和一次性 QA 脚本；**不进入站点构建**。

- `cache/` 与临时截图已在 `.gitignore` 中忽略。
- 正式可追溯的数据来源写入 `data/aircraft/<id>.json` 的 `sources` 与 `data/families/<familyId>.json` 的 `sources`。
- 图片来源与许可写入 `data/aircraft/<id>.json` 的 `media[].sourceUrl` / `author` / `license`。

`pnpm data:validate --strict` 是发布前的最终门槛；`pnpm test` 和 `pnpm test:e2e` 覆盖检索、数据与主要浏览路径。

`all-pages-check.mjs` 是发布前的页面级冒烟检查：在 `pnpm preview` 运行时执行
`node research/all-pages-check.mjs`，它会遍历当前全部 232 个详情页并检查全部图片加载、重复 id 与浏览器报错。

v0.3 扩充的检查清单与最终结果保存在 `expansion-targets-v03.json` 和 `expansion-v0.3.md` 中。

v0.4 的全球覆盖审计见 `coverage-audit.md`；米高扬完整谱系与 43 款新增机型见 `expansion-v0.4.md`。
