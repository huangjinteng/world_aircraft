# v0.4 扩充：米高扬完整谱系与全球覆盖审计（2026-12-30）

## 起因

用户指出“为什么总是缺少，前苏联的米高扬设计局呢”，要求不要再按零散热点补录。本次先把米高扬 9 个主要家族补全，再按全球主要设计局/制造商清单补苏霍伊、图波列夫、雅科夫列夫、伊留申、米尔、卡莫夫、拉沃契金、彼得利亚科夫，以及萨博、达索、霍克、阿芙罗、格罗斯特、BAE、福克-沃尔夫的代表机型。审计清单见 [coverage-audit.md](coverage-audit.md)。

## 最终规模

- 机型：**189 → 232**（新增 43 款）
- 家族：**120 → 147**（新增 27 个）
- 武器：**81 → 95**（新增 14 种）
- 组织：63 → 69（新增 6 个）
- 米高扬：3 → **21 款 / 9 个主要家族**

## 米高扬：新增 18 款

| 机型 | 家族 | 类别 | 状态 |
|---|---|---|---|
| MiG-1 | mig-1-family | fighter | retired |
| MiG-3 | mig-1-family | fighter | retired |
| MiG-9 | mig-9-family | fighter | retired |
| MiG-15 | mig-15-family | fighter | retired |
| MiG-15UTI | mig-15-family | trainer | retired |
| MiG-17F | mig-17-family | fighter | retired |
| MiG-19S | mig-19-family | fighter | retired |
| MiG-21F-13 | mig-21-family | fighter | retired |
| MiG-21MF | mig-21-family | fighter | retired |
| MiG-23MLD | mig-23-family | fighter | retired |
| MiG-23BN | mig-23-family | fighter | retired |
| MiG-27K | mig-23-family | fighter | retired |
| MiG-25P | mig-25-family | fighter | retired |
| MiG-25RB | mig-25-family | special | retired |
| MiG-31BM | mig-25-family | fighter | in-service |
| MiG-29K | mig-29-family | fighter | in-service |
| MiG-29SMT | mig-29-family | fighter | in-service |
| MiG-35 | mig-29-family | fighter | in-service |

加上已有的 MiG-15bis、MiG-21bis、MiG-29A，米高扬现覆盖 MiG-1/3、MiG-9、MiG-15、MiG-17、MiG-19、MiG-21、MiG-23/27、MiG-25/31、MiG-29/35 九个家族。各家族时间线另列未建档改型。

## 苏联/俄罗斯：新增 17 款

- **苏霍伊**：Su-25、Su-27S、Su-30SM、Su-34、Su-57；其中 Su-27S、Su-30SM、Su-34 并入既有 flanker-family。
- **图波列夫**：Tu-22M3、Tu-144。
- **雅科夫列夫**：Yak-9、Yak-38。
- **伊留申**：Il-2M3、Il-28、Il-62M。
- **米尔**：Mi-28N；**卡莫夫**：Ka-27、Ka-50（Ka-50 并入既有 ka-50-family）。
- **拉沃契金**：La-7；**彼得利亚科夫**：Pe-2。

## 欧洲：新增 8 款

- **萨博**：JAS 39C“鹰狮”、JA 37“雷”。
- **达索**：Mirage 2000-5。2022 年法国退役的是 Mirage 2000C，2000-5F 仍在役并于 2025 年起援乌；档案按 2026 年公开资料写明。
- **霍克**：Hurricane Mk IIC。
- **阿芙罗**：Vulcan B.2。
- **格罗斯特**：Meteor F.8。
- **BAE Systems**：Harrier GR.9。
- **福克-沃尔夫**：Fw 190A-8。

## 新增家族（27 个）

- 米高扬：mig-1-family、mig-9-family、mig-17-family、mig-19-family、mig-23-family、mig-25-family。
- 苏联其他：su-25-family、su-57-family、tu-22m-family、tu-144-family、yak-9-family、yak-38-family、il-2-family、il-28-family、il-62-family、mi-28-family、ka-27-family、la-7-family、pe-2-family。
- 欧洲：jas-39-family、ja-37-family、mirage-2000-family、hurricane-family、harrier-family、fw-190-family、vulcan-family、meteor-family。

## 更新的既有家族

- mig-15-family：补 MiG-15、MiG-15UTI 的 aircraftId。
- mig-21-family：补 MiG-21F-13、MiG-21MF 的 aircraftId。
- mig-29-family：补 MiG-29K、MiG-29SMT、MiG-35 的 aircraftId，并补充 MiG-29UB/KUB 时间线条目。
- flanker-family：补 Su-27S、Su-30SM、Su-34 的 aircraftId，保留歼-11/15/16 与 Su-35S 条目。
- ka-50-family：补 Ka-50 的 aircraftId。

## 新增 taxonomy

- 组织：lavochkin、petlyakov、hawker、avro、gloster、focke-wulf。
- 武器：r-3、r-24、r-33、r-37、r-40、kh-22、kh-29、fab-100、rs-82、rs-132、ptab-2-5、s-5、rb-71-skyflash、we-177。
- 以上 14 个武器条目均带维基百科来源；武器总数 95。

## 口径与未确认点

- MiG-31BM、MiG-25RB、MiG-23MLD 等苏联/俄罗斯改型的“国家”字段按首飞/研制年代和现役范围分别写成 `su`、`ru` 或两者并列，正文说明。
- MiG-23BN 实际使用 Kh-23 而非 Kh-25；MiG-25P 只有 R-40；MiG-31BM 使用 R-33、R-37、R-77-1、R-73。未为了凑目录而写入不兼容武器。
- MiG-25RB、Ka-50 等机型的当前状态存在公开资料差异，档案以 2026 年可查资料为主并在 overview/note 中写明；具体分歧见各机型 JSON。
- Il-62M 民航已基本退役，仍有极少量军用/政府/货运用户，状态写 in-service；Ka-50 按俄文维基 2026 年“目前不运营”的表述写 retired。
- 历史机型（MiG-1/3/9、La-7、Pe-2、Hurricane、Meteor 等）的重量、性能口径差异均在各机型 note 中保留。

## 验证

- `pnpm data:validate --strict`：**0 个错误，0 个警告**（232 款机型 / 147 个家族 / 9 个类别 / 95 种武器）。
- `pnpm test`：**18 项通过**（4 个测试文件）；新增 MiG 与全球扩展现有数据测试。
- `pnpm test:e2e`：**12 项通过**；新增米高扬谱系、v0.4 全球扩展浏览路径和中文输入法组合输入回归测试。
- `pnpm build`：通过；生成 232 个机型详情页。
- `node research/all-pages-check.mjs`：**232 个详情页、1590 次图片加载，0 个浏览器错误**。
- 媒体核对：**662 条 media 引用 / 662 个本地文件**，0 个孤儿文件。
- 43 款新增机型均至少 2 张、最多 3 张本地图片，全部来自 Wikimedia Commons 自由许可文件。

## 下一批审计队列

见 [coverage-audit.md](coverage-audit.md) 第 8 节：JF-17、A-10、F-117、F-111、B-25、P-38、F-5、AV-8B、Tornado、Mirage III、Airbus 宽体，以及瑞士、巴西、加拿大、印度、韩国、捷克等国的代表机构。
