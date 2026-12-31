# v0.6 前苏联/俄罗斯设计局补录（2026-12-31）

## 起因

用户指出“发现前苏联的很多飞机都有缺失，重新排查一遍，可以从飞机制造厂入手”。v0.4/v0.5 的审计表其实早已把苏霍伊、图波列夫、雅科夫列夫、伊留申、别里耶夫、米亚西舍夫等列为缺口，但多数没有在本轮闭环。v0.6 改为按 **设计局/制造厂 → 家族 → 具体型号** 逐行盘点，一次补齐主要缺口，并在本文件中记录仍未覆盖的部分。

## 方法与分组

先更新 taxonomy（新增 `beriev`、`myasishchev`、`lisunov` 三个组织与 `r-4`、`r-8`、`fab-50` 三种武器），然后按设计局分为 8 组并行研究建档，每组负责自己的 `data/aircraft/`、`data/families/` 与 `public/media/aircraft/` 文件；组成员互相不改 taxonomy、README、测试与审计文档，由 lead 统一整合与复核。

每款机型均：
- 有独立 `data/aircraft/<id>.json`，逐项来源（s1 英文 Wikipedia，s2 俄文 Wikipedia 或 GlobalSecurity/FAS/官方/权威媒体等，部分机型 3–5 条来源）；
- 有对应家族时间线，包含该机型的 `aircraftId` 链接与 4–10 个原型/改型/出口型/未采用方案；
- 至少 2 张本地化的 Wikimedia Commons 图片（Pe-3 为 1 张历史照片 + 1 张三视图；其余机型 2–3 张照片），逐张登记作者、许可、原始页面与尺寸；
- `accessedAt`、`lastReviewed` 统一为 `2026-12-31`。

## 新增 64 款机型

| 设计局/制造厂 | 新增 | 机型（id） | 家族 |
|---|---|---|---|
| 苏霍伊（8） | 6 → 14 | `su-7b`、`su-15`（Su-15TM）、`su-17m4`、`su-24m`、`su-27ub`、`su-30mki`、`su-33`、`su-47` | 新建 `su-7-family`、`su-15-family`、`su-17-family`、`su-24-family`、`su-47-family`；`flanker-family` 补 `su-27ub`/`su-30mki`/`su-33` 链接 |
| 图波列夫（8） | 6 → 14 | `tu-2`、`tu-4`、`tu-22`、`tu-104`、`tu-114`、`tu-128`、`tu-134`、`tu-214` | 新建 `tu-2-family`、`tu-4-family`、`tu-22-family`、`tu-104-family`、`tu-114-family`、`tu-128-family`、`tu-134-family`、`tu-204-family` |
| 雅科夫列夫（8） | 3 → 11 | `yak-1`、`yak-3`、`yak-15`、`yak-28p`、`yak-40`、`yak-42`、`yak-52`、`yak-141` | 新建 `yak-1-family`、`yak-3-family`、`yak-15-family`、`yak-28-family`、`yak-40-family`、`yak-42-family`、`yak-52-family`、`yak-141-family` |
| 伊留申（7） | 4 → 12（含 A-50 设计角色） | `il-4`、`il-10`、`il-18`、`il-38`、`il-78`、`il-96`、`il-114` | 新建 `il-4-family`、`il-18-family`、`il-38-family`、`il-78-family`、`il-96-family`、`il-114-family`；`il-2-family` 补 `il-10` 链接 |
| 别里耶夫（4） | 0 → 4 | `be-6`、`be-12`、`be-200`、`a-50` | 新建 `be-6-family`、`be-12-family`、`be-200-family`、`a-50-family` |
| 米亚西舍夫（4） | 0 → 4 | `m-4`、`3m`、`vm-t`、`m-55` | 新建 `m-4-family`（链接 m-4/3m/vm-t 三机）、`m-55-family` |
| 米尔（5） | 5 → 10 | `mi-2`、`mi-4`、`mi-6`、`mi-14`、`mi-35m` | 新建 `mi-2-family`、`mi-4-family`、`mi-6-family`、`mi-14-family`；`mi-24-family` 补 `mi-35m` 链接 |
| 卡莫夫（5） | 3 → 8 | `ka-25`、`ka-26`、`ka-31`、`ka-32`、`ka-226` | 新建 `ka-25-family`、`ka-26-family`、`ka-226-family`；`ka-27-family` 补 `ka-31` 链接并追加 `ka-32` 条目 |
| 拉沃契金（3） | 1 → 4 | `lagg-3`、`la-5`、`la-9` | 新建 `lagg-3-family`、`la-5-family`、`la-9-family` |
| 波利卡尔波夫（3） | 1 → 4 | `po-2`、`i-15`、`i-153` | 新建 `po-2-family`、`i-15-family`（链接 i-15 与 i-153） |
| 彼得利亚科夫（2） | 1 → 3 | `pe-3`、`pe-8` | 新建 `pe-8-family`；`pe-2-family` 补 `pe-3` 链接 |
| 里苏诺夫（1） | 0 → 1 | `li-2` | 新建 `li-2-family` |
| 安东诺夫（6） | 11 → 17 | `an-10`、`an-14`、`an-28`、`an-70`、`an-140`、`an-148` | 新建 `an-10-family`、`an-14-family`、`an-28-family`、`an-70-family`、`an-140-family`、`an-148-family` |

合计：**新增 64 款机型、53 个新家族**（另更新 5 个既有家族：flanker、il-2、mi-24、ka-27、pe-2，仅补链接/追加条目）。

新增机型类别分布：战斗机 20、轰炸机 8、客机 12、运输机 5、特种机 7、直升机 10、教练机 2。

## 新增 taxonomy

- 组织 71 → 74：`beriev`（别里耶夫，parent UAC）、`myasishchev`（米亚西舍夫，parent UAC）、`lisunov`（里苏诺夫，苏联）。
- 武器 95 → 98：
  - `r-4`（R-4 远程空空导弹，Tu-128 唯一武器）；
  - `r-8`（K-8/R-8，AA-3“阿纳布”，用于 Su-15、Yak-28P 等）；
  - `fab-50`（FAB-50 50 kg 级航弹，用于 La-9 的临时挂载与 50 kg 级挂载记录）。
- 未新增国家/类别；Su-30MKI、Su-33、Su-27UB 等的国家/地区按研制方写俄罗斯/苏联，印度的许可生产只在组织 note/概述中说明。

## 其它修复

1. **纯机炮战斗机 armament 占位问题**：v0.6 过程中发现 Yak-3、Yak-15 等纯机炮战斗机被 `armament.weapons ≥ 1` 的 schema 约束迫使写入不相关的 FAB-100 占位。已将 `ArmamentSchema.weapons` 改为默认空数组；Yak-3、Yak-15 的 `weapons` 留空，机炮仍写入 `gun`，并同步更新 `docs/DATA_GUIDE.md`。La-9 的朝鲜战场临时挂载改为真实对应的 `fab-50`（`integration: "unconfirmed"`）。新增数据测试覆盖空武器列表。
2. **媒体下载脚本**：`scripts/download-media.ts` 原先硬编码请求 Wikimedia 不存在的 1600px 缩略图档位（未缓存文件返回 400/404）。已改为标准 1920px，加入 2 次重试与上传源（upload.wikimedia.org 规范路径）的代理回退。新增 146 张图片均通过该流程或同一代理补齐。
3. **测试与文档**：更新数据测试的计数与 v0.6 链接断言；新增 e2e 冒烟用例覆盖 Su-24M、Tu-128、M-4/3M 家族与别里耶夫筛选；README、PLAN、DATA_GUIDE、research/README 与覆盖审计同步更新。

## 关键口径与争议（均已写入各机型 note/概述）

- **Su-15**：档案取后期主力型 Su-15TM 数据（id 仍为 `su-15`），家族中另列 T-58、Su-15、Su-15UT、Su-15TM、Su-15UM 等；带弹最大速度 1,665 km/h 与无武装 1,929 km/h 差异已注明。
- **Su-24M**：载弹量按公开资料有 7,000 kg/8 挂点与 Su-24MK 8,000 kg/9 挂点两种口径；档案采用前者并注明。Su-47 状态 `cancelled`（仅一架验证机）；Yak-141 状态 `cancelled`（1991 年暂停/取消，具体月份有两说），其目录武器全部标为 `planned`（原型未集成）。Su-33 的 Kh-31 标 `unconfirmed`（英/俄资料列法不一致）。
- **Tu-128**：仅列 `r-4`（通常 2×R-4R + 2×R-4T）；公开资料未给总载弹量，`maxPayload` 1,945 kg 按导弹重量计算，`basis: "calculated"`。
- **Tu-134**：状态按“In limited service”映射为 `in-service`，正文说明仅极少量/高丽航空仍在用；`tu-214` 航程取俄文 5,200 km（英文 4,340 km 已注）；Tu-4 首飞日英/俄有 5 月 19 日与 5 月 9 日两说。
- **Yak-3 / Yak-15**：纯机炮，无目录内可对应导弹/炸弹/火箭；`maxPayload` 0 kg 为按无外挂计的 `estimated`，`weapons: []`，不再用不相关弹药占位。
- **La-9**：苏联原厂无挂架；仅 1953 年朝鲜战场有临时加挂 2×50 kg 炸弹的记载，故用 `fab-50` 且标 `unconfirmed`。LaGG-3、I-15、I-153 的 RS-82/RS-132 挂载在英/俄文资料间也有分歧，已注明。
- **Il-4**：只列有明确依据的 `fab-100`；45-36 鱼雷、MAV-1 水雷在 notes 说明（目录无对应 ID）。Il-10 的 RS-82/RS-132 数量有 4/8 枚两说。Il-18 采用 Il-18D 规格并说明；Il-114 按英文信息框“Retired; to be reintroduced”记 `retired`（Il-114-300 在家族中为 testing）；An-70 记 `prototype`（2 架原型、未投产）；An-14 按机型整体退役记 `retired`（少量私人收藏机仍可飞）。
- **Pe-3**：Commons 目前只有 1 张自由照片（另一张为三视图），共 2 张媒体；Pe-8 载弹量有 5,000/4,200 kg 两说。Li-2 与 Douglas DC-3 的关系通过 `douglas-aircraft:designer` 角色体现。
- **M-4/3M/VM-T**：与 FAS 等来源的最大起飞重量、速度、航程、产量、乘员数存在较大差异，均已在各条 note 中按来源注明；M-4 的 flight 图片 Commons 描述为“M-4/3M 系列 Bison”，无法严格分辨是否 A 型，已在图注说明。
- **Mi-2/Mi-4/Mi-14/Ka-26/Ka-32** 等仍在少量用户服役的机型按公开资料标 `in-service`（limited/有限使用）；Mi-6、Mi-14（按公开资料为 limited service）、Ka-25 等按资料标 `retired` 或 `in-service`，差异见各档案。
- **Be-6/Be-12/A-50**：反潜鱼雷与深弹不在武器目录、A-50 仅机炮，故按 `special` 类别不写 armament（只写概述/notes）；M-55 最大速度取英文 Vne 750 km/h（俄文 743 km/h）并注明。

## 验证

- `pnpm data:validate --strict`：**0 个错误，0 个警告**（310 款机型 / 213 个家族 / 9 个类别 / 98 种武器）。
- `pnpm typecheck`：通过。
- `pnpm test`：**21 项通过**（4 个测试文件；含 v0.6 的 64 个机型 id、64 条家族链接断言与纯机炮空武器列表测试）。
- `pnpm build`：通过，生成 310 个机型详情页。
- `pnpm exec playwright test`：**15 项通过**（含 v0.6 冒烟用例）。
- `node research/all-pages-check.mjs`：**310 个详情页、2,087 次图片加载、0 个浏览器错误**。
- 媒体核对：**847 条 media 引用 / 847 个本地文件**（v0.6 新增 146 张）。

## 仍未覆盖（明确保留在审计表）

- 米高扬：家族已覆盖，但 MiG-17PF、MiG-19PM、MiG-21PFM、MiG-23M/ML/UB、MiG-27M、MiG-25PD/RU、MiG-29M/M2/UB/UPG、MiG-31K/B 等细分改型尚未逐型建档（P2）。
- 苏霍伊：Su-9/Su-11、Su-22 出口型、Su-24MR/MP、Su-25UB/UTG/SM、Su-30MKK/MK2/M2、Su-27SK 等。
- 图波列夫：Tu-142、Tu-160 基本型、Tu-204-300、Tu-334、Tu-22M0/M1/M2 等。
- 雅科夫列夫：Yak-7、Yak-11/18/23/25/27、Yak-28B/R/PP、Yak-50/55、Yak-152 等。
- 伊留申：Il-14、Il-86、Il-76 更多改型、Il-112/Il-276、Il-106。
- 安东诺夫：An-3、An-30、An-38、An-71、An-132/An-178、An-180、An-218。
- 米尔：Mi-1、Mi-10、Mi-12（V-12）、Mi-34、Mi-38、Mi-28NM、Mi-171 系列。
- 卡莫夫：Ka-15/Ka-18、Ka-22、Ka-29、Ka-60/Ka-62、Ka-137、Ka-92。
- 拉沃契金：La-11、La-15、La-17、La-200/La-250；波利卡尔波夫：I-185、I-180、I-17、TIS。
- 别里耶夫：Be-10、A-40/A-42、A-60、Be-103、A-100；米亚西舍夫：M-50/M-52、M-17 基本型、M-18/M-90。
- 其他苏联小型 OKB（P3）：叶尔莫拉耶夫（Yer-2/Yer-4）、阿尔汉格尔斯基（Ar-2/Ar-3）、巴尔蒂尼（VVA-14、Stal-7）、切特韦里科夫（MDR-6）、格里戈罗维奇、莫斯卡列夫、泰罗夫、涅曼、别利亚耶夫、托马舍维奇、尼基京等。
