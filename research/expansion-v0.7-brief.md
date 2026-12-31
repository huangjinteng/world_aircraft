# v0.7 国家/地区维度补全 · 协作说明

> 目标：按国家/地区重新审计全球飞机覆盖，补齐“完全没有代表机型”的国家和主要国家的高辨识度缺口；仍然是一机一 JSON、一机一（或并入既有）家族时间线、至少 2 张本地 Commons 图片、至少 2 条来源，最终 `pnpm data:validate --strict` 0 错误 0 警告。

## 必读

1. `docs/DATA_GUIDE.md`、`src/lib/schema.ts`（唯一字段定义）、`data/aircraft/su-25.json`、`data/families/su-25-family.json`。
2. 本轮的 taxonomy 已由 lead 预先扩充，**不要修改 taxonomy**：
   - 新增国家：`in`（印度）、`kr`（韩国）、`br`（巴西）、`ca`（加拿大）、`au`（澳大利亚）、`pl`（波兰）、`cs`（捷克斯洛伐克，historical）、`cz`（捷克）、`nl`（荷兰）、`fi`（芬兰）；已有国家：`us`、`gb`、`fr`、`de`、`it`、`es`、`se`、`ch`、`il`、`tr`、`ua`、`su`、`ru`。
   - 新增组织：`fairchild-republic`、`de-havilland`、`english-electric`、`panavia`（gb/de/it）、`macchi`（含 Aermacchi）、`fiat`、`casa`、`pilatus`、`fokker`、`valmet`、`kawasaki`、`aero-vodochody`、`pzl`、`hindustan-aeronautics`、`korea-aerospace-industries`、`embraer`、`avro-canada`、`bombardier`、`de-havilland-canada`、`commonwealth-aircraft-corporation`、`government-aircraft-factories`、`israel-aerospace-industries`、`turkish-aerospace-industries`、`sud-aviation`；**另有既有组织**：`avro`、`lockheed`、`lockheed-martin`、`lockheed-martin-skunk-works`、`north-american-aviation`、`northrop`、`mcdonnell-douglas`、`bae-systems`、`general-dynamics`、`douglas-aircraft`、`dassault`、`aerospatiale`、`messerschmitt`、`junkers`、`heinkel`、`saab`、`mitsubishi`、`leonardo`、`antonov`、`airbus` 等。
   - 新增武器：`r-530`、`r-550-magic`、`red-top`、`aam-3`、`aam-4`、`astra-mk1`、`python-5`、`aim-4-falcon`；**既有可用武器**：`aim-9b-sidewinder`、`aim-9l-sidewinder`、`aim-9x-sidewinder`、`aim-7e-sparrow`、`aim-7f-sparrow`、`aim-120-amraam`、`agm-65-maverick`、`agm-69-sram`、`agm-84-harpoon`、`agm-158-jassm`、`agm-158c-lrasm`、`agm-154-jsow`、`agm-88g-aargm`、`agm-114-hellfire`、`gbu-12-paveway-ii`、`gbu-31-jdam`、`gbu-38-jdam`、`gbu-39-sdb`、`gbu-57-mop`、`mk-82`、`m117`、`an-m64-500lb`、`an-m43-1000lb`、`hvar`、`hydra-70`、`b61-12`、`b83-1`、`b43`、`we-177`、`british-500lb-mc`、`sc-250`、`r4m`、`brimstone`、`paveway-iv`、`storm-shadow`、`meteor`、`mica`、`exocet-am39`、`scalp-eg`、`aasm-hammer`、`iris-t`、`mam-l`、`mam-c`、`cirit`、`igla-s`、`r-73`、`r-60`、`r-27`、`r-77-1`、`kh-25`、`kh-29`、`kh-31`、`kh-59`、`r-3`、`r-4`、`r-8`、`fab-50`、`fab-100`、`fab-250`、`fab-500`、`ofab-100`、`s-5`、`s-8`、`9k121-vikhr`、`rs-82`、`rs-132`、`ptab-2-5` 等（完整列表见 `data/taxonomy/weapons.json`，**只能引用实际存在的 id**）。
   - 如需新组织/新武器，在最终报告中告诉 lead，不要自行改 taxonomy。

## 硬性规则（与 v0.6 一致）

- **只写你负责的文件**：`data/aircraft/<你的 id>.json`、`data/families/<你的 familyId>.json`、`public/media/aircraft/<你的 id>/`。不要改既有其它机型/家族（除非 brief 明确要求给既有家族补 `aircraftId`）、taxonomy、README、PLAN、测试、审计文档。
- 每个机型：`lastReviewed` 与所有来源 `accessedAt` 用 **`2026-12-31`**。日期可用 `YYYY` / `YYYY-MM` / `YYYY-MM-DD`，不确定就只写年份。
- 一机一具体型号：一个文件一个改型。`familyId` 必须指向存在的家族；家族 `timeline` 必须包含 `aircraftId` 等于该机 id 的条目（既有条目缺 `aircraftId` 就补上，缺条目才新增）。
- `categoryId`：`airliner` / `fighter` / `transport` / `bomber` / `helicopter` / `special` / `trainer` / `spaceplane` / `uav`。战斗机/截击机/攻击机/战斗轰炸机用 `fighter`；大型战略/战术轰炸机用 `bomber`；加油机/预警机/反潜机/侦察机用 `special`。
- `status`：`in-service` / `testing` / `prototype` / `planned` / `retired` / `cancelled` / `unknown`。按公开资料判断，不要默认都写 `in-service`。
- `countryIds`：按研制方/原产国；多国联合项目可列多个（如 Tornado `["gb","de","it"]`）；历史国家用 `cs`（捷克斯洛伐克）；出口/许可生产只写在备注，不把使用国当原产国（除非联合研制）。
- **必填**：`occupancy`（crew 至少 0；有人机 crew min≥1）、`dimensions.length` 与（`wingspan` 或 `rotorDiameter`）、`weights`（`empty`/`maxTakeoff`/`launchMass` 至少一项）、`performance.maxSpeed` 与 `performance.serviceCeiling`、`powerplant` ≥1、`flightControl.features` ≥1、`landingGear`、`flightEnvelope`（`{"mode":"derived","note":"...","sourceIds":["s1"]}`）、`overview` ≥1 段、`tags` 3–8 个。
- **战斗机/轰炸机必须写 `armament`**：`maxPayload` + ≥1 条 `weapons[]`（目录内武器）或按下面的“空武器列表”规则；客机（`airliner`）必须有 `occupancy.passengers.max`。直升机/运输机/教练机/客机/特种机不强制 armament。
- **纯机炮/仅计划武器的机型**：v0.6 起 `armament.weapons` 允许空数组（默认 `[]`）；若该机只有机炮、或计划武器不在目录内且无可靠对应，可把 `weapons` 留空，机炮写 `gun`，并在 `armament.notes` 说明。**不要用不相关的炸弹/导弹占位**。`integration` 只能是 `integrated`/`tested`/`planned`/`unconfirmed`，按资料谨慎标注。
- **来源**：每机至少 2 条，`s1` = 英文 Wikipedia（type `wikipedia`，URL 用真实页面），`s2` 用俄文/日文/法文 Wikipedia、GlobalSecurity、FAS、厂商/军方/权威媒体等（type 相应）。URL 必须真实可访问；每个数值/段落都挂 `sourceIds`，只能引用本文件 id（`s1`…）。家族文件来源独立编号（`f1`…），至少 1 条（建议 2 条）。
- **不编造数值**。资料冲突在 `note` 写明；可选字段拿不到就省略，但必填字段要能从资料得到。无法补齐的机型请在报告说明并跳过，不要硬凑。
- **中文原创**：`summary` 2–3 句；`overview` 2–3 段，用自己的话归纳，不整段复制/翻译来源。避免敏感作战细节。
- **家族文件**：`id`、`name.zh`、`name.en`、`aliases`、`summary`、`timeline`（4–8 条：原型、主要改型、出口型、未采用方案等；含你负责机型的 `aircraftId` 条目；其它变体不写 `aircraftId`）、`sources`。变体 `id` 唯一，每条时间线至少 `f1`。

## 图片流程（每机 2 张，建议 2–3 张）

**Wikimedia API 必须用 `web_fetch` 读取（本机 Node 直连 Wikimedia 会 403）；下载用项目脚本 `scripts/download-media.ts`（已经修复为 1920px 档位、带重试/上传源回退）。**

1. 找图（Commons 类别 imageinfo 一次拿到文件名/作者/许可/尺寸）：
   `https://commons.wikimedia.org/w/api.php?action=query&generator=categorymembers&gcmtitle=Category:<类别名>&gcmtype=file&gcmlimit=8&prop=imageinfo&iiprop=url%7Cextmetadata%7Csize&iiurlwidth=1600&format=json&formatversion=2`
   类别名不确定时先用 `https://en.wikipedia.org/api/rest_v1/page/summary/<Page_Title>` 拿主图文件名，或 `https://en.wikipedia.org/api/rest_v1/page/media-list/<Page_Title>` 列出页面图片，再用：
   `https://commons.wikimedia.org/w/api.php?action=query&titles=File:<文件名>&prop=imageinfo&iiprop=url%7Cextmetadata%7Csize&format=json&formatversion=2`
2. 选 2 张确实是该型号的清晰照片（排除图标、地图、徽标、剖面图、明显是其它改型/其它飞机的图）。
   - `Artist`（去 HTML 标签）→ `author`；`LicenseShortName` → `license.name`；`LicenseUrl` → `license.url`；`ImageDescription` 参考写中文 caption。
   - `sourceUrl` = `https://commons.wikimedia.org/wiki/File:` + 文件名（空格换 `_`、encodeURIComponent）；`sourceTitle` = `File:<原始文件名>`；`width`/`height` 用原始宽高；`type` 用 `photo`（座舱/细节用 `cockpit`/`detail`）。
3. 写 `media` 2 条（`src` 用 `/media/aircraft/<id>/hero.jpg`、`flight.jpg` 等，统 `.jpg`）。
4. 下载（一次一个 id 最稳）：
   `pnpm exec tsx scripts/download-media.ts --only=<id>`
   检查 `public/media/aircraft/<id>/` 文件非空。若失败，确认 Commons 文件名精确无误或换一张文件；保持 JSON 始终可解析（先写临时文件再改名）。

## 分组与负责人（只做自己组）

> 每组必须交付：新增 `data/aircraft/<id>.json`，新增或更新对应 `data/families/<familyId>.json`，`public/media/aircraft/<id>/` 下 ≥2 张图片。`familyId` 以本表为准。所有目标都可从英文 Wikipedia 找到“Specifications/Operators/Variants”等资料；如果某目标确实资料不足，报告并跳过。

### A. 美国 P1 缺口
| id | 机型 | familyId | category | 备注 |
|---|---|---|---|---|
| `a-10c` | Fairchild Republic A-10C Thunderbolt II | `a-10-family`（新） | fighter | `fairchild-republic`；攻击机，GAU-8 机炮；武器可用 `agm-65-maverick`、`hydra-70`、`mk-82`、`gbu-12-paveway-ii`、`aim-9x-sidewinder` |
| `f-117a` | Lockheed F-117A Nighthawk | `f-117-family`（新） | fighter | `lockheed-martin` + `lockheed-martin-skunk-works`；retired；武器 `gbu-31-jdam`/`gbu-38-jdam`/`agm-65-maverick`/`b61-12`（GBU-27 不在目录，notes 说明） |
| `f-111f` | General Dynamics F-111F Aardvark | `f-111-family`（新） | bomber | `general-dynamics`；retired；武器可用 `agm-69-sram`、`gbu-12-paveway-ii`、`mk-82`、`m117` |
| `b-25j` | North American B-25J Mitchell | `b-25-family`（新） | bomber | `north-american-aviation`；retired；武器 `an-m64-500lb`、`an-m43-1000lb`、`hvar`（或 `british-500lb-mc` 不适用，选美制） |
| `p-38l` | Lockheed P-38L Lightning | `p-38-family`（新） | fighter | `lockheed`；retired；武器 `an-m64-500lb`、`hvar` |
| `f-5e` | Northrop F-5E Tiger II | `f-5-family`（新） | fighter | `northrop`；status 按资料（多国仍在用则 in-service+note）；武器 `aim-9l-sidewinder`、`aim-9b-sidewinder`、`mk-82`、`m117` |
| `av-8b` | McDonnell Douglas AV-8B Harrier II | `harrier-family`（既有） | fighter | `mcdonnell-douglas` prime + `bae-systems` partner；countryIds `["us","gb"]`；status 按资料（USMC 2020 年代退役、意大利/西班牙仍用）；武器 `mk-82`、`gbu-12-paveway-ii`、`aim-9l-sidewinder`、`agm-65-maverick`、`hydra-70`；若 harrier-family 已有 AV-8B 条目只补 `aircraftId` |
| `a-4e` | Douglas A-4E Skyhawk | `a-4-family`（新） | fighter | `douglas-aircraft`；retired；武器 `mk-82`、`an-m64-500lb`、`aim-9b-sidewinder`、`hydra-70` |

### B. 英国 + 法国
| id | 机型 | familyId | category | 备注 |
|---|---|---|---|---|
| `avro-lancaster-b1` | Avro Lancaster B.I | `lancaster-family`（新） | bomber | `avro`；retired；武器 `british-500lb-mc`（Tallboy/Grand Slam 不在目录，notes 说明） |
| `de-havilland-mosquito-fb6` | de Havilland Mosquito FB.VI | `mosquito-family`（新） | bomber | `de-havilland`；retired；武器 `british-500lb-mc`；机炮 4×20mm |
| `english-electric-canberra-b6` | English Electric Canberra B.6 | `canberra-family`（新） | bomber | `english-electric`；retired；武器 `british-500lb-mc` |
| `english-electric-lightning-f6` | English Electric Lightning F.6 | `lightning-family`（新） | fighter | `english-electric`；retired；武器 `red-top` |
| `panavia-tornado-gr4` | Panavia Tornado GR4 | `tornado-family`（新） | bomber | `panavia` prime + `bae-systems` partner；countryIds `["gb","de","it"]`；GR4 retired（出口型另注）；武器 `brimstone`、`storm-shadow`、`paveway-iv`、`aim-9l-sidewinder`、`we-177` |
| `mirage-iii-e` | Dassault Mirage IIIE | `mirage-iii-family`（新） | fighter | `dassault`；retired；武器 `r-530`、`r-550-magic`（法国炸弹型号不在目录，notes 说明） |
| `mirage-f1-c` | Dassault Mirage F1C | `mirage-f1-family`（新） | fighter | `dassault`；status 按资料；武器 `r-530`、`r-550-magic` |
| `super-etendard` | Dassault Super Étendard | `super-etendard-family`（新） | fighter | `dassault`；retired（法国 2016、阿根廷 2023）；武器 `exocet-am39`、`r-550-magic` |
| `caravelle` | Sud Aviation Caravelle | `caravelle-family`（新） | airliner | `sud-aviation`；retired；客机必须写 passengers.max |

### C. 德国 + 意大利 + 西班牙
| id | 机型 | familyId | category | 备注 |
|---|---|---|---|---|
| `bf-110g-4` | Messerschmitt Bf 110G-4 | `bf-110-family`（新） | fighter | `messerschmitt`；夜间战斗机，可空武器列表+`gun`，或 `r4m`（按资料）
| `ju-88a-4` | Junkers Ju 88A-4 | `ju-88-family`（新） | bomber | `junkers`；retired；武器 `sc-250`（其它德制炸弹不在目录，notes 说明）
| `me-163b` | Messerschmitt Me 163B Komet | `me-163-family`（新） | fighter | `messerschmitt`；retired；武器 `r4m`（若资料支持）或空列表+`gun`
| `macchi-c202` | Macchi C.202 Folgore | `c202-family`（新） | fighter | `macchi`；retired；纯机炮 → `weapons: []` + `gun`
| `fiat-g91` | Fiat G.91 | `g-91-family`（新） | fighter | `fiat`；retired；武器 `hvar`、`mk-82`（按资料；意大利炸弹不在目录）
| `aermacchi-mb339` | Aermacchi MB-339 | `mb-339-family`（新） | trainer | `macchi`；in-service（limited，按资料）；可不写 armament
| `casa-c295` | CASA C-295 | `c-295-family`（新） | transport | `casa`；in-service
| `casa-c101` | CASA C-101 Aviojet | `c-101-family`（新） | trainer | `casa`；status 按资料

### D. 瑞典 + 瑞士 + 荷兰 + 芬兰
| id | 机型 | familyId | category | 备注 |
|---|---|---|---|---|
| `saab-j35f-draken` | Saab J 35F Draken | `saab-j-35-family`（新） | fighter | `saab`；retired；武器 `aim-9b-sidewinder`（瑞典 Rb 24 许可型，notes 说明）。注意不要使用既有中国歼-35 的 `j-35-family` |
| `saab-j29f-tunnan` | Saab J 29F Tunnan | `j-29-family`（新） | fighter | `saab`；retired；纯机炮 → `weapons: []` + `gun`
| `saab-105` | Saab 105 / SK 60 | `saab-105-family`（新） | trainer | `saab`；status 按资料；可不写 armament
| `pilatus-pc-21` | Pilatus PC-21 | `pc-21-family`（新） | trainer | `pilatus`；in-service；可不写 armament
| `pilatus-pc-12` | Pilatus PC-12 | `pc-12-family`（新） | transport | `pilatus`；in-service
| `fokker-f27` | Fokker F27 Friendship | `f27-family`（新） | airliner | `fokker`；retired；客机
| `fokker-f28` | Fokker F28 Fellowship | `f28-family`（新） | airliner | `fokker`；retired；客机
| `vl-myrsky` | VL Myrsky | `myrsky-family`（新） | fighter | `valmet`；retired；纯机炮 → `weapons: []` + `gun`
| `valmet-vinka` | Valmet Vinka | `vinka-family`（新） | trainer | `valmet`；retired；可不写 armament

### E. 日本 + 韩国
| id | 机型 | familyId | category | 备注 |
|---|---|---|---|---|
| `mitsubishi-f-2a` | Mitsubishi F-2A | `f-2-family`（新） | fighter | `mitsubishi`；in-service；武器 `aam-3`、`aam-4`（AAM-5 不在目录，notes 说明）；机炮 M61
| `mitsubishi-f-15j` | Mitsubishi F-15J | `f-15-family`（既有） | fighter | countryIds `["jp"]`；`mitsubishi` manufacturer + `mcdonnell-douglas` designer；武器 `aim-9l-sidewinder`、`aim-7f-sparrow`；若 f-15-family 已有 F-15J 条目只补 `aircraftId`，否则新增条目并链接
| `kawasaki-t-4` | Kawasaki T-4 | `kawasaki-t-4-family`（新） | trainer | `kawasaki`；in-service；可不写 armament（避免与其它 T-4 混淆）
| `kawasaki-p-1` | Kawasaki P-1 | `p-1-family`（新） | special | `kawasaki`；in-service；反潜巡逻机，不强制 armament
| `kawasaki-c-2` | Kawasaki C-2 | `c-2-family`（新） | transport | `kawasaki`；in-service
| `kai-fa-50` | KAI FA-50 Fighting Eagle | `fa-50-family`（新） | fighter | `korea-aerospace-industries`；in-service；武器 `aim-9l-sidewinder`、`agm-65-maverick`、`mk-82`、`gbu-31-jdam`（按资料）
| `kai-kf-21` | KAI KF-21 Boramae | `kf-21-family`（新） | fighter | `korea-aerospace-industries`；status/testing（按 2026 公开资料）；武器 `meteor`、`aim-9x-sidewinder`、`aim-120-amraam`（planned/tested，按资料）
| `kai-surion` | KAI KUH-1 Surion | `surion-family`（新） | helicopter | `korea-aerospace-industries`；in-service；可不写 armament

### F. 印度 + 以色列 + 土耳其
| id | 机型 | familyId | category | 备注 |
|---|---|---|---|---|
| `hal-tejas` | HAL Tejas Mk1 | `tejas-family`（新） | fighter | `hindustan-aeronautics`；in-service；武器 `r-73`、`astra-mk1`（Derby/Python-5 等不在目录，notes 说明）
| `hal-dhruv` | HAL Dhruv ALH | `dhruv-family`（新） | helicopter | `hindustan-aeronautics`；in-service；可不写 armament
| `iai-kfir` | IAI Kfir | `kfir-family`（新） | fighter | `israel-aerospace-industries`；status 按资料（多国仍在用/退役按型号）；武器 `python-5`、`aim-9l-sidewinder`（早期型 Shafrir 等不在目录，notes 说明）
| `iai-lavi` | IAI Lavi | `lavi-family`（新） | fighter | `israel-aerospace-industries`；cancelled；武器 `aim-9l-sidewinder`、`agm-65-maverick`（planned/tested）
| `tai-kaan` | TAI KAAN | `kaan-family`（新） | fighter | `turkish-aerospace-industries`；testing；武器 `meteor`、`aim-120-amraam`、`aim-9x-sidewinder`（planned/tested）
| `tai-t-129` | TAI T129 ATAK | `t-129-family`（新） | helicopter | `turkish-aerospace-industries` prime + `leonardo` partner；in-service；武器 `cirit`、`igla-s`（UMTAS 等不在目录，notes 说明）

### G. 巴西 + 加拿大 + 澳大利亚
| id | 机型 | familyId | category | 备注 |
|---|---|---|---|---|
| `embraer-e190` | Embraer E190 | `e190-family`（新） | airliner | `embraer`；in-service；客机
| `embraer-emb314-super-tucano` | Embraer EMB 314 Super Tucano | `super-tucano-family`（新） | trainer 或 fighter | `embraer`；in-service；若按 fighter 写 armament：`mk-82`、`hydra-70`（按资料），否则 trainer 可不写
| `embraer-kc-390` | Embraer KC-390 Millennium | `kc-390-family`（新） | transport | `embraer`；in-service
| `avro-canada-cf-105` | Avro Canada CF-105 Arrow | `cf-105-family`（新） | fighter | `avro-canada`；cancelled；武器 `aim-4-falcon`（planned）或空列表+notes
| `bombardier-crj-700` | Bombardier CRJ700 | `crj-family`（新） | airliner | `bombardier`；in-service；客机
| `de-havilland-canada-dhc-6` | de Havilland Canada DHC-6 Twin Otter | `dhc-6-family`（新） | transport | `de-havilland-canada`；in-service
| `cac-ca-27-sabre` | Commonwealth CA-27 Sabre | `ca-27-family`（新） | fighter | `commonwealth-aircraft-corporation`；retired；武器 `aim-9b-sidewinder`
| `gaf-nomad` | GAF Nomad | `nomad-family`（新） | transport | `government-aircraft-factories`；retired

### H. 捷克斯洛伐克/捷克 + 波兰 + 乌克兰
| id | 机型 | familyId | category | 备注 |
|---|---|---|---|---|
| `aero-l-39c` | Aero L-39C Albatros | `l-39-family`（新） | trainer | `aero-vodochody`；countryIds `["cs"]`（或按资料）；in-service（多国）/retired 按资料；可不写 armament
| `aero-l-29-delfin` | Aero L-29 Delfín | `l-29-family`（新） | trainer | `aero-vodochody`；countryIds `["cs"]`；retired；可不写 armament
| `aero-l-159` | Aero L-159 ALCA | `l-159-family`（新） | fighter | `aero-vodochody`；countryIds `["cz"]`；in-service（有限）；武器 `aim-9l-sidewinder`、`agm-65-maverick`、`mk-82`（按资料）
| `pzl-ts-11-iskra` | PZL TS-11 Iskra | `ts-11-family`（新） | trainer | `pzl`；countryIds `["pl"]`；retired；可不写 armament
| `pzl-m28-skytruck` | PZL M28 Skytruck | `m28-family`（新） | transport | `pzl`；countryIds `["pl"]`；in-service
| `pzl-p-11c` | PZL P.11c | `p-11-family`（新） | fighter | `pzl`；countryIds `["pl"]`；retired；纯机炮 → `weapons: []` + `gun`
| `an-178` | Antonov An-178 | `an-178-family`（新） | transport | `antonov`；countryIds `["ua"]`；status 按资料
| `an-71` | Antonov An-71 | `an-71-family`（新） | special | `antonov`；countryIds `["su"]` 或 `["su","ua"]`；cancelled；预警机，可不写 armament

## 交付报告（给 lead）

请用中文简短报告：
1. 实际新增机型 id 清单、新增/更新的家族文件清单；
2. 每个机型来源条数、图片数量（确认 `public/media/aircraft/<id>/` 文件已下载）；
3. 资料争议或缺失字段（特别是 armament 选用的武器 ID 及理由、空武器列表原因）；
4. 是否需要 lead 在 taxonomy 增补的组织/武器/国家；
5. 你的文件跑 `pnpm data:validate` 的结果（并行期间若看到其它组的报错，指出不属于你）。
