# v0.6 前苏联/俄罗斯设计局补录 · 协作说明

> 目标：按设计局/制造厂系统补全前苏联重要机型，一机一 JSON、一机一（或并入既有）家族时间线、至少 2 张本地 Commons 图片、至少 2 条来源，最终 `pnpm data:validate --strict` 0 错误 0 警告。

## 必读

1. `docs/DATA_GUIDE.md`、`src/lib/schema.ts`（唯一字段定义）、`data/aircraft/su-25.json`（完整样例）、`data/families/su-25-family.json`（家族样例）。
2. 已经存在的组织（`data/taxonomy/organizations.json`）：`sukhoi`、`tupolev`、`ilyushin`、`yakovlev`、`antonov`、`mil`、`kamov`、`lavochkin`、`petlyakov`、`polikarpov`、`beriev`（新增）、`myasishchev`（新增）、`lisunov`（新增）、`mikoyan-gurevich`、`irkut`、`kazan-aircraft-plant`、`russian-helicopters`、`united-aircraft-corporation`、`npo-energia`、`npo-molniya`。不要修改 taxonomy；如需新组织/新武器，在最终报告中告诉 lead。
3. 可用的苏联/俄罗斯武器 ID（`armament.weapons[].weaponId`，只能从这里选）：
   `r-3`、`r-4`（新增）、`r-8`（新增）、`r-24`、`r-27`、`r-33`、`r-37`、`r-40`、`r-60`、`r-73`、`r-77-1`、`kh-22`、`kh-25`、`kh-29`、`kh-31`、`kh-59`、`kh-101`、`kh-102`、`kh-555`、`ks-10`、`fab-100`、`fab-250`、`fab-500`、`ofab-100`、`ptab-2-5`、`rs-82`、`rs-132`、`s-5`、`s-8`、`9k121-vikhr`、`igla-s`。
   若机型公开武器全部不在目录内（如 Tu-128 的 R-4 已在目录；Su-15/Yak-28P 的 R-8 已在目录），选最贴近的已录入型号并在 `notes` 写明型别差异。不要编造 `weapons[]`。

## 硬性规则

- **只写你负责的文件**：`data/aircraft/<你的 id>.json`、`data/families/<你的 familyId>.json`、`public/media/aircraft/<你的 id>/`。不要改其它机型、taxonomy、README、PLAN、测试、审计文档；这些由 lead 统一处理。
- 每个机型：`lastReviewed` 与所有来源 `accessedAt` 用 **`2026-12-31`**。日期可用 `YYYY` / `YYYY-MM` / `YYYY-MM-DD`，不确定就只写年份。
- 一机一具体型号：一个文件一个改型。`familyId` 必须指向存在的家族；家族 `timeline` 必须包含 `aircraftId` 等于该机 id 的条目（已有条目若只是缺 `aircraftId`，直接补上，不要重复添加）。
- `categoryId` 只能从：`airliner`、`fighter`、`transport`、`bomber`、`helicopter`、`special`、`trainer`、`spaceplane`、`uav` 中选。加油机/预警机/反潜机用 `special`；战斗机/截击机/强击机/战斗轰炸机用 `fighter`（大型战术/战略轰炸机用 `bomber`）；运输机用 `transport`。
- `status` 只能从：`in-service`、`testing`、`prototype`、`planned`、`retired`、`cancelled`、`unknown`。按公开资料判断，不要默认都写 `in-service`。
- `countryIds`：苏联时期研制且主要服役于苏联 → `["su"]`；苏联研制、俄罗斯仍在用/生产 → 通常 `["su","ru"]`；纯俄罗斯时期 → `["ru"]`；乌克兰/俄罗斯合作（An-140/148 等）按实际情况 `["ua"]` / `["su","ua"]` / `["ua","ru"]`。`organizations` 至少一项，常用 `{ "id": "tupolev", "role": "prime" }`。
- **必填**：`occupancy`（crew 至少 0；有人机 crew min≥1）、`dimensions.length` 与（`wingspan` 或 `rotorDiameter`）、`weights`（`empty`/`maxTakeoff`/`launchMass` 至少一项）、`performance.maxSpeed` 与 `performance.serviceCeiling`、`powerplant` ≥1、`flightControl.features` ≥1、`landingGear`、`flightEnvelope`（用 `{"mode":"derived","note":"...","sourceIds":["s1"]}`）、`overview` ≥1 段、`tags` 3–8 个。
- **战斗机/轰炸机必须写 `armament`**，含 `maxPayload`、`gun`（可省略）与 ≥1 个目录内武器。客机（`airliner`）必须有 `occupancy.passengers.max`。
- **来源**：每机至少 2 条，`s1` = 英文 Wikipedia（type `wikipedia`，URL 用 `https://en.wikipedia.org/wiki/<页面名>`），`s2` 尽量用俄文 Wikipedia、GlobalSecurity.org、厂商/军方/权威媒体等（type 相应选 `wikipedia`/`reference`/`official`/`news`）。URL 必须真实可访问；无法确认的第二来源可退回 ru.wikipedia。每个数值/段落都要挂 `sourceIds`，`sourceIds` 只能引用本文件 id（`s1`…）。家族文件来源独立编号（`f1`…），至少 1 条（建议 2 条）。
- **不编造数值**。来自 Wikipedia/权威来源填 `basis: "reported"`；确有冲突在 `note` 写明。拿不到就省略该可选字段，但必填字段必须能从资料得到（实在拿不到 `maxSpeed`/`serviceCeiling` 的冷门原型请不要硬填，换选该组中资料更完整的型号并在报告说明）。
- **中文原创**：`summary` 2–3 句；`overview` 2–3 段，用自己的话归纳。不要整段翻译/复制来源。不要写敏感作战细节。
- **家族文件**：`id`、`name.zh`、`name.en`、`aliases`、`summary`、`timeline`（建议 4–8 条：原型、主要改型、出口型、取消/未采用方案等；含你负责的机型条目，`aircraftId` 链接；其它变体不写 `aircraftId`）、`sources`。变体 `id` 必须唯一（可以就用机型 id 或 `su-24-base` 之类）。每条时间线条目至少 `f1`。
- 样本里 `armament.weapons[].integration` 只能是 `integrated`/`tested`/`planned`/`unconfirmed`。没有可靠依据就写 `tested` 或省略该武器。

## 图片流程（每机 2 张，建议 2–3 张）

**注意：本机 Node 直连 Wikimedia API 会被 403 拦截；Wikimedia API 必须用 `web_fetch` 工具读取，图片下载用项目自带 `pnpm media:download`（走 images.weserv.nl 代理，可工作）。**

1. 找图（任选其一，优先用类别，一次即可拿到元数据）：
   - Commons 类别查询（把类名和文件名做 URL 编码）：
     `https://commons.wikimedia.org/w/api.php?action=query&generator=categorymembers&gcmtitle=Category:Tupolev_Tu-134&gcmtype=file&gcmlimit=8&prop=imageinfo&iiprop=url%7Cextmetadata%7Csize&iiurlwidth=1600&format=json&formatversion=2`
   - 类别名不确定时，先用 `https://en.wikipedia.org/api/rest_v1/page/summary/<Page_Title>` 拿主图文件名（在 `originalimage.source` URL 中），再用
     `https://commons.wikimedia.org/w/api.php?action=query&titles=File:<文件名>&prop=imageinfo&iiprop=url%7Cextmetadata%7Csize&iiurlwidth=1600&format=json&formatversion=2`
   - 或用 `https://en.wikipedia.org/api/rest_v1/page/media-list/<Page_Title>` 列出页面全部图片文件名再用上面的 imageinfo 批量查询。
   - 若 search API 报 busy，重试或改用类别/page media-list。
2. 选 2 张确实是该型号的清晰照片（排除图标、地图、徽标、剖面图、明显是其它改型/其它飞机的图）。从返回的 `extmetadata` 取：
   - `Artist`（去掉 HTML 标签后作为 `author`；为空可写 `"Wikimedia Commons contributor"`）、`LicenseShortName`（`license.name`）、`LicenseUrl`（`license.url`，没有就省略）、`ImageDescription`（参考写中文 caption，不要照抄长段）。
   - 文件名就是 title 去掉 `File:` 前缀。`sourceUrl` = `https://commons.wikimedia.org/wiki/File:` + 把文件名中的空格换成 `_` 并做 encodeURIComponent；`sourceTitle` = `File:<原始文件名>`。
   - `width`/`height` 用 imageinfo 的原始宽高。`type` 用 `photo`（座舱/细节才用 `cockpit`/`detail`）。
3. 在机型 JSON 的 `media` 中写 2 条（`id` 用 `hero`、`flight` 等唯一值；`src` 用 `/media/aircraft/<id>/hero.jpg`、`flight.jpg`，统一 `.jpg`；`alt`、`caption` 写中文，注意别张冠李戴）。
4. 写完后下载：在仓库根目录运行 `pnpm media:download --only=<你的 id>`（可逗号分隔多个 id）。成功后检查 `public/media/aircraft/<id>/` 有文件且非空。若失败，换一张 Commons 文件（确认文件名有效）并相应更新 `media` 再重试。`pnpm media:download` 会读取全部 JSON，请保证你写的 JSON 始终可被解析（先用临时文件写完再改名替换，保持原子写入）。

## 实现方式建议

写一个临时 Node 脚本（放在 `research/` 或 `scripts/` 下、完成后删除）用紧凑的数据对象 + 小工具函数（如 `q(value, unit, note?)` 自动生成 `{value,unit,basis:"reported",sourceIds:["s1"]}`）批量生成并写出 JSON，不要手写大量重复键。代码风格可参考 `scripts/new-aircraft.ts`。生成后跑：

```bash
pnpm data:validate
```

（并行协作时可能看到别人尚未完成的文件报错，忽略不属于你的文件；确保你的机型/家族无错误、无警告。不要运行 `pnpm data:prepare` 之外会改全局生成物的命令；不要提交/改 git 历史。）

## 分组与负责人（只做自己组）

> 每组必须交付：新增 `data/aircraft/<id>.json`，新增或更新对应 `data/families/<familyId>.json`，`public/media/aircraft/<id>/` 下 ≥2 张图片。`familyId` 以本表为准。

### A. Sukhoi（苏霍伊）
| id | 机型 | familyId | category | 备注 |
|---|---|---|---|---|
| `su-7b` | Su-7B / Su-7BKL | `su-7-family`（新） | fighter | 苏-7 战斗轰炸型；家族含 Su-7、Su-7B、Su-7BM、Su-7BKL、Su-7U 等 |
| `su-15` | Su-15 | `su-15-family`（新） | fighter | 截击机；挂 `r-8`（R-98 等写 note） |
| `su-17m4` | Su-17M4 | `su-17-family`（新） | fighter | 家族含 Su-17、Su-20、Su-22、Su-17M/M2/M3/M4、Su-22M4 等 |
| `su-24m` | Su-24M Fencer-D | `su-24-family`（新） | bomber | 家族含 T-6、Su-24、Su-24M、Su-24M2、Su-24MK、Su-24MR、Su-24MP 等 |
| `su-27ub` | Su-27UB | `flanker-family`（既有） | fighter | 若已有 Su-27UB 条目，只补 `aircraftId` |
| `su-30mki` | Su-30MKI | `flanker-family`（既有） | fighter | 印度型；若已有条目只补 `aircraftId` |
| `su-33` | Su-33 | `flanker-family`（既有） | fighter | 舰载型；若已有条目只补 `aircraftId` |
| `su-47` | Su-47 Berkut | `su-47-family`（新） | fighter | 前掠翼验证机，状态 `cancelled`（或 `prototype`，按资料定） |

### B. Tupolev（图波列夫）
| id | 机型 | familyId | category |
|---|---|---|---|
| `tu-2` | Tu-2 | `tu-2-family`（新） | bomber |
| `tu-4` | Tu-4 | `tu-4-family`（新） | bomber |
| `tu-22` | Tu-22（Blinder，不是 Tu-22M） | `tu-22-family`（新） | bomber |
| `tu-104` | Tu-104 | `tu-104-family`（新） | airliner |
| `tu-114` | Tu-114 | `tu-114-family`（新） | airliner |
| `tu-128` | Tu-128 | `tu-128-family`（新） | fighter | 挂 `r-4`；这是截击机，不是 Tu-28 另立 |
| `tu-134` | Tu-134 | `tu-134-family`（新） | airliner |
| `tu-214` | Tu-214 | `tu-204-family`（新） | airliner | 家族含 Tu-204/214/204SM/214ON 等 |

### C. Yakovlev（雅科夫列夫）
| id | 机型 | familyId | category |
|---|---|---|---|
| `yak-1` | Yak-1 | `yak-1-family`（新） | fighter |
| `yak-3` | Yak-3 | `yak-3-family`（新） | fighter |
| `yak-15` | Yak-15 | `yak-15-family`（新） | fighter | 家族可含 Yak-15/Yak-17/Yak-23 |
| `yak-28p` | Yak-28P | `yak-28-family`（新） | fighter | 挂 `r-3`/`r-8`（按资料）；家族含 Yak-28P/B/R/PP/U 等 |
| `yak-40` | Yak-40 | `yak-40-family`（新） | airliner |
| `yak-42` | Yak-42 | `yak-42-family`（新） | airliner |
| `yak-52` | Yak-52 | `yak-52-family`（新） | trainer |
| `yak-141` | Yak-141 | `yak-141-family`（新） | fighter | 垂直起降验证机，状态按资料（`cancelled`/`prototype`） |

### D. Ilyushin（伊留申）
| id | 机型 | familyId | category | 备注 |
|---|---|---|---|---|
| `il-4` | Il-4（DB-3F） | `il-4-family`（新） | bomber | |
| `il-10` | Il-10 | `il-2-family`（既有） | fighter | 若已有 Il-10 条目只补 `aircraftId`；否则加入并链接 |
| `il-18` | Il-18 | `il-18-family`（新） | airliner | 涡桨客机，不要与 Il-18 电子战机混淆 |
| `il-38` | Il-38 | `il-38-family`（新） | special | 反潜机，可不写 armament |
| `il-78` | Il-78 | `il-78-family`（新） | special | 空中加油机（Midas） |
| `il-96` | Il-96 | `il-96-family`（新） | airliner | |
| `il-114` | Il-114 | `il-114-family`（新） | airliner | 状态按资料（`retired`/`in-service`/`testing`） |

### E. Beriev（别里耶夫）+ Myasishchev（米亚西舍夫）
| id | 机型 | familyId | category | 备注 |
|---|---|---|---|---|
| `be-6` | Be-6 | `be-6-family`（新） | special | 水上反潜/侦察飞行艇 |
| `be-12` | Be-12 | `be-12-family`（新） | special | 两栖反潜机 |
| `be-200` | Be-200 | `be-200-family`（新） | special | 两栖多用途/灭火机 |
| `a-50` | A-50 | `a-50-family`（新） | special | 预警机 |
| `m-4` | M-4 | `m-4-family`（新） | bomber | 苏联首款喷气战略轰炸机 |
| `3m` | 3M | `m-4-family`（新） | bomber | M-4 的主要改进型；与 m-4 同家族 |
| `vm-t` | VM-T Atlant | `m-4-family`（新） | transport | 由 3M 改装的航天运输机 |
| `m-55` | M-55 | `m-55-family`（新） | special | 家族含 M-17/M-55；高空侦察机 |

### F. Mil（米尔）+ Kamov（卡莫夫）
| id | 机型 | familyId | category | 备注 |
|---|---|---|---|---|
| `mi-2` | Mi-2 | `mi-2-family`（新） | helicopter | 轻型多用途 |
| `mi-4` | Mi-4 | `mi-4-family`（新） | helicopter | |
| `mi-6` | Mi-6 | `mi-6-family`（新） | helicopter | 重型运输 |
| `mi-14` | Mi-14 | `mi-14-family`（新） | helicopter | 两栖反潜/搜救 |
| `mi-35m` | Mi-35M | `mi-24-family`（既有） | helicopter | 若已有条目只补 `aircraftId`；写 armament（`9k121-vikhr`、`igla-s`、`s-8`） |
| `ka-25` | Ka-25 | `ka-25-family`（新） | helicopter | 舰载反潜 |
| `ka-26` | Ka-26 | `ka-26-family`（新） | helicopter | 轻型多用途 |
| `ka-31` | Ka-31 | `ka-27-family`（既有） | helicopter | 预警直升机；若已有条目只补 `aircraftId` |
| `ka-32` | Ka-32 | `ka-27-family`（既有） | helicopter | 民用/通用型；若已有条目只补 `aircraftId` |
| `ka-226` | Ka-226 | `ka-226-family`（新） | helicopter | 轻型多用途 |

### G. Lavochkin（拉沃契金）+ Polikarpov（波利卡尔波夫）
| id | 机型 | familyId | category | 备注 |
|---|---|---|---|---|
| `lagg-3` | LaGG-3 | `lagg-3-family`（新） | fighter | |
| `la-5` | La-5 | `la-5-family`（新） | fighter | |
| `la-9` | La-9 | `la-9-family`（新） | fighter | |
| `po-2` | Po-2（U-2） | `po-2-family`（新） | trainer | 多用途/教练/夜间袭扰 |
| `i-15` | I-15 | `i-15-family`（新） | fighter | 与 i-153 同家族 |
| `i-153` | I-153 | `i-15-family`（新） | fighter | |

### H. Petlyakov（彼得利亚科夫）+ Antonov（安东诺夫）+ Lisunov（里苏诺夫）
| id | 机型 | familyId | category | 备注 |
|---|---|---|---|---|
| `pe-3` | Pe-3 | `pe-2-family`（既有） | fighter | 若已有 Pe-3 条目只补 `aircraftId` |
| `pe-8` | Pe-8 | `pe-8-family`（新） | bomber | |
| `li-2` | Li-2 | `li-2-family`（新） | transport | 许可生产的 DC-3；运输/客运用 `transport` |
| `an-10` | An-10 | `an-10-family`（新） | airliner | |
| `an-14` | An-14 | `an-14-family`（新） | transport | |
| `an-28` | An-28 | `an-28-family`（新） | transport | |
| `an-70` | An-70 | `an-70-family`（新） | transport | 状态按资料（`cancelled`/`prototype`） |
| `an-140` | An-140 | `an-140-family`（新） | airliner | |
| `an-148` | An-148 | `an-148-family`（新） | airliner | |

## 交付报告（给 lead）

请用中文简短报告：
1. 实际新增机型 id 清单、新增/更新的家族文件清单；
2. 每个机型来源条数、图片数量（确认 `public/media/aircraft/<id>/` 文件已下载）；
3. 遇到的资料争议或缺失字段（特别是 armament 选用的武器 ID 及理由）；
4. 是否有需要 lead 在 taxonomy 增补的组织/武器；
5. 你的文件跑 `pnpm data:validate` 的结果（若有其它组的报错，指出不是你的文件）。
