# 数据维护指南

本项目的唯一事实源是 `data/` 下的 JSON 文件。站点在构建前由 `scripts/prepare-data.ts` 校验并生成浏览器使用的索引；任何结构错误、引用错误或缺失的本地图片都会让校验失败。

## 1. 目录

- `data/aircraft/<id>.json`：一个具体型号/改型一条记录。
- `data/families/<familyId>.json`：一个型号家族及其完整迭代时间线。
- `data/taxonomy/categories.json`：类别。
- `data/taxonomy/countries.json`：国家/地区（含历史国家）。
- `data/taxonomy/organizations.json`：制造商、设计局、部门以及父子关系。
- `data/taxonomy/weapons.json`：武器目录。
- `public/media/aircraft/<id>/`：本地图片与图纸。
- `research/`：检索记录与待核验备注，不进入站点。`research/cache/` 已被 git 忽略。
- `src/lib/schema.ts`：Zod 结构的唯一来源。字段有疑问时以该文件为准。

## 2. 基本规则

1. **一个记录 = 一个具体改型**。例如 `F-22A` 和 `歼-20S` 各自一条；家族关系放在 `familyId` 指向的家族文件中。
2. **不编造数值**。资料不足时必须通过 `basis`（`official` / `reported` / `estimated` / `calculated`）和 `note` 说明，并给出实际来源。无法核实的字段不要填。
3. **每个数值、每个技术段落、每个乘员数据都关联来源**。记录内的来源 ID 使用 `s1`、`s2`……；家族文件内独立使用 `f1`、`f2`……。`sourceIds` 只能引用本文件的来源。
4. **中文撰写**。概述和摘要用自己的话归纳，不要整段翻译或复制来源文本；维基文本如被直接使用需符合 CC BY-SA 署名要求。
5. **当前日期为 2026-12-31**。`accessedAt` 统一写 `2026-12-31`，`lastReviewed` 也写 `2026-12-31`；状态与新型号信息应尽量核对到 2025–2026 年的公开报道。
6. **图片必须本地化**。所有展示图片放在 `public/media/aircraft/<id>/`，在 `media` 中登记作者、许可与 Commons 原始文件页面。可先添加 `sourceUrl` 再运行 `pnpm media:download` 下载缺失文件；不要引用站外图片地址。
7. **只引用已存在的类别、国家、组织和武器 ID**。不确定的组织关系或武器集成状态要写明。
8. 单位以公制为主：长度/翼展/高度 `m`，重量 `kg`，速度 `km/h`，升限 `m`，航程 `km`，挂载 `kg`。推力 `kN`，功率 `kW`。数值允许带范围时取一个主值并在 `note` 中写差异（例如“另有 2,100–2,200 km/h 说法”）。

## 3. 机型文件骨架

完整字段以 `src/lib/schema.ts` 的 `AircraftSchema` 为准。核心结构：

```json
{
  "id": "some-aircraft",
  "familyId": "some-family",
  "name": { "zh": "中文名", "en": "English name", "aliases": ["别名"] },
  "categoryId": "fighter",
  "countryIds": ["us"],
  "organizations": [{ "id": "some-org", "role": "prime" }],
  "status": "in-service",
  "firstFlight": "1997-09-07",
  "introduced": "2005-12-15",
  "summary": "两句话左右的档案摘要（中文）。",
  "overview": [
    { "text": "背景与定位……", "sourceIds": ["s1"] },
    { "text": "设计与能力特点……", "sourceIds": ["s1", "s2"] }
  ],
  "tags": ["隐身", "第五代战斗机"],
  "occupancy": {
    "crew": { "min": 1, "max": 1 },
    "passengers": { "typical": 0, "max": 0, "note": "无旅客座位" },
    "notes": "可选",
    "sourceIds": ["s1"]
  },
  "dimensions": {
    "length": { "value": 18.92, "unit": "m", "basis": "reported", "sourceIds": ["s1"] },
    "wingspan": { "value": 13.56, "unit": "m", "basis": "reported", "sourceIds": ["s1"] },
    "height": { "value": 5.08, "unit": "m", "basis": "reported", "sourceIds": ["s1"] },
    "wingArea": { "value": 78.04, "unit": "m²", "basis": "reported", "sourceIds": ["s1"] }
  },
  "weights": {
    "empty": { "value": 19700, "unit": "kg", "basis": "reported", "sourceIds": ["s1"] },
    "maxTakeoff": { "value": 38000, "unit": "kg", "basis": "reported", "sourceIds": ["s1"] }
  },
  "cargo": {
    "maxPayload": { "value": 8000, "unit": "kg", "basis": "reported", "note": "可选，仅运输/轰炸等有意义的机型填写", "sourceIds": ["s1"] }
  },
  "performance": {
    "maxSpeed": { "value": 2414, "unit": "km/h", "basis": "reported", "note": "高空", "sourceIds": ["s1"] },
    "cruiseSpeed": { "value": 1870, "unit": "km/h", "basis": "reported", "note": "超音速巡航", "sourceIds": ["s1"] },
    "range": { "value": 2960, "unit": "km", "basis": "reported", "sourceIds": ["s1"] },
    "ferryRange": { "value": 3220, "unit": "km", "basis": "reported", "sourceIds": ["s1"] },
    "combatRadius": { "value": 850, "unit": "km", "basis": "reported", "sourceIds": ["s1"] },
    "serviceCeiling": { "value": 19812, "unit": "m", "basis": "reported", "sourceIds": ["s1"] },
    "thrustToWeight": { "value": 1.08, "unit": "ratio", "basis": "reported", "sourceIds": ["s1"] },
    "wingLoading": { "value": 377, "unit": "kg/m²", "basis": "reported", "sourceIds": ["s1"] }
  },
  "flightEnvelope": {
    "mode": "derived",
    "note": "由公开的最大速度、巡航速度与升限生成参考示意，非真实飞行包线。"
  },
  "powerplant": [
    {
      "count": 2,
      "designation": "Pratt & Whitney F119-PW-100",
      "type": "带加力涡扇发动机",
      "thrustDry": { "value": 116, "unit": "kN", "basis": "reported", "sourceIds": ["s1"] },
      "thrustAfterburner": { "value": 156, "unit": "kN", "basis": "reported", "sourceIds": ["s1"] }
    }
  ],
  "flightControl": {
    "system": "数字电传飞控",
    "features": ["静不稳定布局", "推力矢量喷管"],
    "sourceIds": ["s1"]
  },
  "landingGear": {
    "layout": "tricycle",
    "retractable": true,
    "notes": "前三点式，配应急拦阻钩。",
    "sourceIds": ["s1"]
  },
  "armament": {
    "maxPayload": { "value": 9072, "unit": "kg", "basis": "reported", "note": "外部挂点额定能力；隐身构型仅用内部弹舱。", "sourceIds": ["s1"] },
    "hardpoints": 4,
    "internalStations": 8,
    "gun": "1× 20 mm M61A2 机炮（480 发）",
    "weapons": [
      { "weaponId": "aim-120-amraam", "roles": ["air-to-air"], "integration": "integrated", "sourceIds": ["s1"] }
    ],
    "sourceIds": ["s1"]
  },
  "media": [],
  "sources": [
    {
      "id": "s1",
      "title": "Lockheed Martin F-22 Raptor",
      "publisher": "Wikipedia",
      "url": "https://en.wikipedia.org/wiki/Lockheed_Martin_F-22_Raptor",
      "accessedAt": "2026-12-31",
      "type": "wikipedia"
    }
  ],
  "lastReviewed": "2026-12-31"
}
```

### 各字段要点

- `status`：`in-service` / `testing` / `prototype` / `planned` / `retired` / `cancelled` / `unknown`。
- `firstFlight`、`introduced`、`retired`：`YYYY`、`YYYY-MM` 或 `YYYY-MM-DD`；不确定到日时只写年份/年月。
- `occupancy`：**所有机型必填**。有人机 `crew` 至少 1；无人平台写 0 并说明。客机填 `passengers.typical/max` 和 `troops`（如适用）；运输机填 `troops`、`cargo`；战斗机 `passengers` 为 0。
- `dimensions`：固定翼填 `wingspan`，直升机填 `rotorDiameter`，二者至少有其一；`length` 必填。
- `weights`：至少填 `empty`、`maxTakeoff`、`launchMass` 之一；通常填 `empty` 与 `maxTakeoff`。
- `cargo`：运输机/客机/航天飞机可填 `maxPayload`（kg）、`volume`（m³）和备注；战斗机不要用它表达载弹量，载弹量在 `armament.maxPayload`。
- `performance`：`maxSpeed` 与 `serviceCeiling` 必填；其余有可靠数据就填。火箭/空天器的 `serviceCeiling` 填轨道高度并在 `note` 中说明“近地轨道高度，非常规升限”。
- `flightEnvelope.mode`：
  - `derived`：有最大速度、巡航速度/升限等，但没有公开的完整包线曲线文件。此时留空 `curves`，由前端按公开参数绘制“参考示意”。
  - `unavailable`：连画参考图也不合适时使用。
  - `sourced`：只有拿到公开的完整数值曲线时才用；需要 `curves`（每条曲线 ≥2 个速度—高度点）和来源。
- `powerplant`：`count`、`designation`、`type` 必填；推力放 `thrustDry` / `thrustAfterburner`，涡桨/涡轴用 `power`（kW）。
- `flightControl`：`system` + 至少一条 `features`；`features` 里写关键特征（飞控体制、余度、静稳定性、推力矢量、主动控制等）。
- `landingGear`：`layout`：`tricycle`（前三点）/ `tailwheel`（后三点）/ `bicycle` / `tandem` / `skid`（滑橇）/ `float` / `other`；`retractable` 布尔值。舰载机/部分军机的拦阻钩写在 `notes`。
- `armament`：**战斗机、轰炸机必填**。武装直升机、察打一体无人机有公开资料时填写；纯运输/侦察平台可省略。
  - `maxPayload` 是最大载弹量；`hardpoints` 是外部挂点数（无则省略或 0）；`internalStations` 是内部弹舱挂点数（有则填）。
  - `weapons[].weaponId` 只能使用第 5 节的允许 ID；`roles` 填该机使用该弹的用途（`air-to-air` / `air-to-ground` / `anti-ship` / `land-attack` / `anti-radiation` / `close-air-support` / `anti-submarine` / `other`）。
  - `integration`：`integrated`（已集成/服役使用）、`tested`（已试验）、`planned`（计划中）、`unconfirmed`（未证实）。**不要把传闻写成 integrated**。
  - 机炮写在 `gun` 字段，不要占用武器目录。没有可靠信息的武器不要硬填；若某型只装备机炮、且没有目录内可对应的导弹/炸弹/火箭，`weapons` 可以留空数组，**不要**用不相关的炸弹条目占位。
- `media`：所有展示图片必须位于本地。至少提供主图，建议再补一张细节/座舱/飞行照片与一张三视图或图纸；每张记录作者、许可与来源。可参考已发布机型的写法。
- `sources`：至少 2 条；Wikipedia 之外尽量有 1 条官方/权威来源。`title`、`url`、`accessedAt`、`type` 必填；维基来源可在 `revision` 中写 oldid（能拿到就写）。
- `tags`：3–8 个中英文检索标签，用于搜索和筛选。

## 4. 检索方法

1. 用维基百科的纯文本提取接口获取整篇条目（比抓网页更干净）：
   `https://en.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&titles=<标题>&format=json&formatversion=2`
2. 规格和“Variants”通常都在提取文本中。若要单独取一节：
   `https://en.wikipedia.org/w/api.php?action=parse&page=<标题>&prop=wikitext&section=<index>&format=json&formatversion=2`
3. 用官方来源或可靠媒体核对关键数据：制造商官网、军方 fact sheet、NASA、FAA/EASA、AVIC/中国官方媒体、Janes、FlightGlobal 等。
4. 中文新型号（如 J-20A、J-20S、J-35/35A、J-15T/DT、Y-20B、YY-20A/B、KJ-3000）状态变化快，必须补充 2025–2026 年的公开来源，并在概述中说明“根据公开报道”。
5. 拿不到精确值时，用可信的公开估计并在 `basis` 标 `estimated`、`note` 说明依据与不确定性；不要自行计算后冒充实测值。
6. 概述避免敏感作战细节，只写公开的性能、设计与部署概览。

## 5. 武器 ID 白名单

只能使用 `data/taxonomy/weapons.json` 中已存在的 ID（以该文件为准；截至 v0.7 共 107 种）。未登记的武器不要直接引用；如需新增，先在武器目录中补充名称、类别、来源等字段。下面列出常用条目，完整列表以武器目录为准。

- 美国：`aim-9x-sidewinder`、`aim-9b-sidewinder`、`aim-9l-sidewinder`、`aim-120-amraam`、`aim-7e-sparrow`、`aim-7f-sparrow`、`aim-54a-phoenix`、`agm-88g-aargm`、`agm-84-harpoon`、`agm-158-jassm`、`agm-158c-lrasm`、`agm-154-jsow`、`agm-179-jagm`、`agm-114-hellfire`、`agm-65-maverick`、`agm-69-sram`、`agm-86b-alcm`、`gbu-31-jdam`、`gbu-32-jdam`、`gbu-38-jdam`、`gbu-39-sdb`、`gbu-57-mop`、`gbu-12-paveway-ii`、`b61-12`、`b83-1`、`b43`、`mk-82`、`m117`、`an-m64-500lb`、`an-m43-1000lb`、`hvar`、`hydra-70`
- 俄罗斯/苏联：`r-73`、`r-77-1`、`r-27`、`r-60`、`kh-31`、`kh-59`、`kh-101`、`kh-102`、`kh-555`、`ks-10`、`fab-500`、`fab-250`、`ofab-100`、`9k121-vikhr`、`igla-s`、`s-8`、`kh-25`
- 中国：`pl-10`、`pl-12`、`pl-15`、`pl-17`、`pl-5`、`pl-8`、`pl-11`、`yj-91`、`ld-10`、`kd-88`、`yj-12`、`kd-20`、`yj-83k`、`ls-6`、`akd-10`、`ty-90`
- 欧洲：`meteor`、`mica`、`scalp-eg`、`aasm-hammer`、`exocet-am39`、`iris-t`、`brimstone`、`paveway-iv`、`storm-shadow`
- 德国：`sc-250`、`r4m`
- 英国：`british-500lb-mc`
- 日本：`japanese-250kg`
- 土耳其：`mam-l`、`mam-c`、`cirit`
- v0.6/v0.7 新增（示例）：`r-4`、`r-8`、`fab-50`、`r-530`、`r-550-magic`、`red-top`、`aam-3`、`aam-4`、`astra-mk1`、`python-5`、`aim-4-falcon`、`stinger`。

## 6. 家族文件

```json
{
  "id": "some-family",
  "name": { "zh": "某系列", "en": "Some family" },
  "aliases": ["别名"],
  "summary": "一句话概括这个家族的定位与演进。",
  "timeline": [
    {
      "id": "some-aircraft",
      "designation": "某型号",
      "designationEn": "Some Aircraft",
      "year": "1997",
      "status": "in-service",
      "aircraftId": "some-aircraft",
      "summary": "该改型的定位、关键变化与状态。",
      "sourceIds": ["f1"]
    }
  ],
  "sources": [
    { "id": "f1", "title": "来源标题", "url": "https://...", "accessedAt": "2026-12-31", "type": "wikipedia" }
  ]
}
```

要求：

- `timeline` 必须包含该家族下**所有已建档机型**（`aircraftId` 与机型 `id` 对应），还要尽量覆盖可靠公开资料中的主要改型、原型、计划型和取消型；设计定型、首飞、服役、停产、改进型都算迭代信息。
- 每个变体写清 `year`（尽量是该变体的首飞/公开/服役关键年份，并在摘要中说明）和 `status`。
- `aircraftId` 只在有完整机型档案时写；纯历史/未建机型不要写 `aircraftId`。
- 同一家族下各档案的 `familyId` 必须一致；家族文件里出现的 `aircraftId` 必须存在于 `data/aircraft/` 且其 `familyId` 指向本家族。
- 来源独立编号（`f1`…），不能引用机型档案的 `s1`。

## 7. 校验与新增

```bash
pnpm data:validate   # 校验所有 JSON、引用、媒体文件
pnpm data:prepare    # 校验并生成站点索引/详情数据
pnpm data:new <id>   # 新建机型草稿；默认同时创建家族草稿
pnpm media:download  # 按 media.sourceUrl 从 Commons 下载缺失的本地图片
pnpm data:export-csv # 导出 exports/aircraft.csv 供表格审阅
pnpm dev             # 本地开发
```

手动新增的流程：运行 `pnpm data:new <id>` 或复制一份机型 JSON 并修改 `id` → 建家族文件（或复用已有家族并追加 timeline）→ 图片放 `public/media/aircraft/<id>/` 并在 `media` 中登记（或登记 Commons 的 `sourceUrl` 后运行 `pnpm media:download`）→ 运行 `pnpm data:validate --strict`。数据有错误时不要发布。

`media:download` 通过 `images.weserv.nl` 代理下载 Wikimedia Commons 文件，适用于本机无法直接访问 Wikimedia 上传服务器的情况；它只读取 `media[].sourceUrl` 中的 Commons 文件页面 URL，最终仍会写入 `media[].src` 指定的本地路径。图片许可、作者、说明和替代文本仍需在 `media` 中维护，工具不会自动补全许可证。
