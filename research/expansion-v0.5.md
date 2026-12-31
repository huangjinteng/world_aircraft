# v0.5 中国/巴基斯坦缺口补录（2026-12-31）

## 起因

用户指出“歼轰-7 去哪里了”。v0.4 的全球覆盖审计已经把歼轰-7A 列为 P1 缺口，但没有在本轮建档，属于审计未闭环。v0.5 不只补歼轰-7，还把同一审计中中国/巴基斯坦剩余的主要缺口一次补入。

## 新增 14 款

| 机型 | 家族 | 类别 | 状态 |
|---|---|---|---|
| 歼轰-7“飞豹” `jh-7` | jh-7-family | fighter | retired |
| 歼轰-7A“飞豹” `jh-7a` | jh-7-family | fighter | in-service |
| JF-17 Block 3“枭龙” `jf-17-block-3` | jf-17-family | fighter | in-service |
| 歼-5 `j-5` | j-5-family | fighter | retired |
| 歼-6C `j-6c` | j-6-family | fighter | retired |
| 强-5E `q-5e` | q-5-family | fighter | retired |
| 运-8C `y-8c` | y-8-family | transport | in-service |
| 运-9 `y-9` | y-9-family | transport | in-service |
| AG600M“鲲龙” `ag600m` | ag600-family | special | in-service，初期小批量 |
| 直-8G `z-8g` | z-8-family | helicopter | in-service |
| 直-9 `z-9` | z-9-family | helicopter | in-service |
| 直-19“黑旋风” `z-19` | z-19-family | helicopter | in-service |
| 教练-9G“山鹰” `jl-9g` | jl-9-family | trainer | in-service |
| 彩虹-5 `ch-5` | ch-5-family | uav | in-service |

## 新增 13 个家族

jh-7-family、jf-17-family、j-5-family、j-6-family、q-5-family、y-8-family、y-9-family、ag600-family、z-8-family、z-9-family、z-19-family、jl-9-family、ch-5-family。

各家族时间线包含：

- 歼轰-7：JH-7、JH-7A、JH-7A2、JH-7B（未采用）、FBC-1/FBC-1A 等。
- JF-17：Super-7、FC-1 原型、Block 1/2、Block 3、JF-17B、JF-17 PFX 等。
- 歼-5：J-5、J-5A、JJ-5、鱼雷型、JZ-5。
- 歼-6：J-6、J-6A、J-6C、J-6D、JJ-6、JZ-6。
- 强-5：Q-5、Q-5A/B/C/D/E、Q-5J、Q-5L。
- 运-8：Y-8、Y-8A/B/C/D、Y-8F-200、Y-8Q。
- 运-9：Y-9 原型/运输型、Y-9JZ、Y-9XZ、KJ-500、KQ-200、Y-9E。
- AG600：陆上/水上/海上首飞、AG600M、AG600M 救援型。
- 直-8：Z-8、Z-8A、Z-8B、Z-8G、Z-18、Z-8L。
- 直-9：Z-9、Z-9A/B/C/D/E/WZ。
- 直-19：Z-19 原型、Z-19、Z-19E、雷达/告警改进型。
- 教练-9：FTC-2000、JL-9、JL-9G、FTC-2000S、FTC-2000G。
- 彩虹-5：CH-4/CH-4A/B/C、CH-5、CH-5A/B。

## 新增 taxonomy

- 组织：`casc`（中国航天科技集团，彩虹系列）、`avic-general-aircraft`（中航通用飞机，AG600）。
- 本次未新增武器；现有 PL-5/PL-8/PL-10/PL-12/PL-15、YJ-83K、YJ-91、KD-88、LS-6、FAB/OFAB、S-5、AKD-10、TY-90 等已覆盖新增机型的主要公开武器。彩虹-5 的 AR 系列因为目录未收录，未写 armament，只记录载荷/挂点能力。
- 组织总数 69 → 71；武器总数保持 95。

## 关键口径

- 歼轰-7 基本型已退役，歼轰-7A 仍在役；JH-7A2 在家族时间线中，未单列。
- JF-17 Block 3 为国家/地区“巴基斯坦/中国”，PAC 为主承包商、成飞为合作/设计方；Block 1/2 尚未单列档案。
- AG600M 于 2025 年取得型号合格证/生产许可证，2026 年处于小批量初期运营；未夸大为大规模成熟运营。
- 彩虹-5 首个可确认的服役用户为伊拉克陆军航空兵；中国国内使用未作推断。
- J-5/J-6C/Q-5E/JH-7 等历史机型的重量、性能、产量和部分日期在来源之间差异较大，具体见各机型 note。
- Q-5E 的列装状态在公开资料中存在冲突；档案写 retired，并明确 E/F 验证型是否正式列装的争议。
- 新型号官方数据不完整时使用 reported/estimated + note；未编造数值。

## 覆盖审计

[coverage-audit.md](coverage-audit.md) 的中国/巴基斯坦行已更新，歼轰-7、JF-17、歼-5、歼-6、强-5、运-8、运-9、AG600、直-8、直-9、直-19、教练-9、彩虹-5 已移出缺口清单。

## 验证

- `pnpm data:validate --strict`：**0 个错误，0 个警告**（246 款机型 / 160 个家族 / 9 个类别 / 95 种武器）。
- `pnpm test`：**19 项通过**（4 个测试文件）；新增中国/巴基斯坦扩展的数据测试。
- `pnpm test:e2e`：**13 项通过**；新增歼轰-7 与 JF-17 搜索/家族浏览路径。
- `pnpm build`：通过；生成 246 个机型详情页。
- `node research/all-pages-check.mjs`：**246 个详情页、1685 次图片加载，0 个浏览器错误**。
- 媒体核对：**701 条 media 引用 / 701 个本地文件**，0 个孤儿文件。
- 14 款新增机型均至少 2 张、最多 3 张本地图片，全部来自 Wikimedia Commons 自由许可文件。
