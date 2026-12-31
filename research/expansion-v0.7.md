# v0.7 国家/地区维度补全（2026-12-31）

## 起因

用户要求“按国家维度再检索一遍是否完整”。v0.6 之前的审计以设计局为主线，前苏联/俄罗斯覆盖较深，但国家间差距极大：美国 100 款、中国 60 款，而以色列、瑞士为 0；日本、意大利、西班牙、瑞典只有 1–2 款；印度、韩国、巴西、加拿大、澳大利亚、波兰、捷克斯洛伐克/捷克、荷兰、芬兰等主要航空工业国根本没有进入国家目录。

v0.7 改为按 **国家/地区 → 主要机构 → 代表家族** 重新盘点，先扩充国家目录与机构/武器 taxonomy，再分 8 组并行补录；本文件记录新增清单、数据口径与仍未覆盖的部分。逐国家/地区的现状表见 [country-coverage-audit.md](country-coverage-audit.md)。

## 新增 64 款机型（按国家/地区分组）

| 国家/地区 | 新增机型 | 家族 |
|---|---|---|
| 美国（8） | `a-10c`、`f-117a`、`f-111f`、`b-25j`、`p-38l`、`f-5e`、`av-8b`、`a-4e` | 新建 `a-10-family`、`f-117-family`、`f-111-family`、`b-25-family`、`p-38-family`、`f-5-family`、`a-4-family`；`harrier-family` 追加 `av-8b` 条目 |
| 英国（5） | `avro-lancaster-b1`、`de-havilland-mosquito-fb6`、`english-electric-canberra-b6`、`english-electric-lightning-f6`、`panavia-tornado-gr4` | 新建 `lancaster-family`、`mosquito-family`、`canberra-family`、`lightning-family`、`tornado-family` |
| 法国（4） | `mirage-iii-e`、`mirage-f1-c`、`super-etendard`、`caravelle` | 新建 `mirage-iii-family`、`mirage-f1-family`、`super-etendard-family`、`caravelle-family` |
| 德国（3） | `bf-110g-4`、`ju-88a-4`、`me-163b` | 新建 `bf-110-family`、`ju-88-family`、`me-163-family` |
| 意大利（3） | `macchi-c202`、`fiat-g91`、`aermacchi-mb339` | 新建 `c202-family`、`g-91-family`、`mb-339-family` |
| 西班牙（2） | `casa-c295`、`casa-c101` | 新建 `c-295-family`、`c-101-family` |
| 瑞典（3） | `saab-j35f-draken`、`saab-j29f-tunnan`、`saab-105` | 新建 `saab-j-35-family`、`j-29-family`、`saab-105-family` |
| 瑞士（2） | `pilatus-pc-21`、`pilatus-pc-12` | 新建 `pc-21-family`、`pc-12-family` |
| 荷兰（2） | `fokker-f27`、`fokker-f28` | 新建 `f27-family`、`f28-family` |
| 芬兰（2） | `vl-myrsky`、`valmet-vinka` | 新建 `myrsky-family`、`vinka-family` |
| 日本（5） | `mitsubishi-f-2a`、`mitsubishi-f-15j`、`kawasaki-t-4`、`kawasaki-p-1`、`kawasaki-c-2` | 新建 `f-2-family`、`kawasaki-t-4-family`、`p-1-family`、`c-2-family`；`f-15-family` 补 `mitsubishi-f-15j` 条目链接 |
| 韩国（3） | `kai-fa-50`、`kai-kf-21`、`kai-surion` | 新建 `fa-50-family`、`kf-21-family`、`surion-family` |
| 印度（2） | `hal-tejas`、`hal-dhruv` | 新建 `tejas-family`、`dhruv-family` |
| 以色列（2） | `iai-kfir`、`iai-lavi` | 新建 `kfir-family`、`lavi-family` |
| 土耳其（2） | `tai-kaan`、`tai-t-129` | 新建 `kaan-family`、`t-129-family` |
| 巴西（3） | `embraer-e190`、`embraer-emb314-super-tucano`、`embraer-kc-390` | 新建 `e190-family`、`super-tucano-family`、`kc-390-family` |
| 加拿大（3） | `avro-canada-cf-105`、`bombardier-crj-700`、`de-havilland-canada-dhc-6` | 新建 `cf-105-family`、`crj-family`、`dhc-6-family` |
| 澳大利亚（2） | `cac-ca-27-sabre`、`gaf-nomad` | 新建 `ca-27-family`、`nomad-family` |
| 捷克斯洛伐克（2） | `aero-l-39c`、`aero-l-29-delfin` | 新建 `l-39-family`、`l-29-family` |
| 捷克（1） | `aero-l-159` | 新建 `l-159-family` |
| 波兰（3） | `pzl-ts-11-iskra`、`pzl-m28-skytruck`、`pzl-p-11c` | 新建 `ts-11-family`、`m28-family`、`p-11-family` |
| 乌克兰（1） | `an-178` | 新建 `an-178-family` |
| 历史苏联（1） | `an-71`（countryIds `["su"]`） | 新建 `an-71-family` |

合计：**64 款机型、62 个新家族**；另更新 2 个既有家族（`harrier-family` 追加 `av-8b` 条目及来源，`f-15-family` 的 F-15J 条目补 `aircraftId`）。

新增机型类别：战斗机 30、轰炸机 7、教练机 9、运输机 8、客机 5、特种机 2、直升机 3。

## 新增 taxonomy

- **国家/地区 18 → 28**：`in` 印度、`kr` 韩国、`br` 巴西、`ca` 加拿大、`au` 澳大利亚、`pl` 波兰、`cs` 捷克斯洛伐克（historical，1918–1992）、`cz` 捷克、`nl` 荷兰、`fi` 芬兰。
- **组织 74 → 98（+24）**：`fairchild-republic`、`de-havilland`、`english-electric`、`panavia`（gb/de/it 联合体）、`macchi`（含 Aermacchi）、`fiat`、`casa`、`pilatus`、`fokker`、`valmet`、`kawasaki`、`aero-vodochody`、`pzl`、`hindustan-aeronautics`、`korea-aerospace-industries`、`embraer`、`avro-canada`、`bombardier`、`de-havilland-canada`、`commonwealth-aircraft-corporation`、`government-aircraft-factories`、`israel-aerospace-industries`、`turkish-aerospace-industries`、`sud-aviation`。
- **武器 98 → 107（+9）**：`r-530`（Matra R.530）、`r-550-magic`（R.550 Magic）、`red-top`（英国 Red Top）、`aam-3`、`aam-4`（日本 AAM-3/AAM-4）、`astra-mk1`（印度 Astra）、`python-5`（以色列 Python 5）、`aim-4-falcon`（AIM-4 Falcon）、`stinger`（FIM-92 Stinger / ATAS 机载型）。

## 关键口径与争议（均已写入各机型 note/概述）

- **美国**：A-10C 的 AIM-9X 标 `planned`（现役 AIM-9M 不在目录）；F-117A 的 B61-12 标 `unconfirmed`，GBU-27/GBU-10 不在目录；F-111F 未列仅用于 FB-111A 的 AGM-69 SRAM，B-43 为 unconfirmed/按资料；B-25J 规格取 Hill Aerospace Museum/RCAF 的 B-25J 数据（英文维基规格栏实为 B-25H）；A-4E 的 Hydra 70 无可靠集成证据未列，Zuni/FFAR 不在目录；AV-8B 在美国海军陆战队 2026-06 退役后仍由意大利/西班牙使用，故 `status: in-service`（有限），harrier-family 追加独立条目（原“Harrier GR.5 / AV-8B Harrier II”条目保留）；F-5E 为多国仍在用的 `in-service`。
- **英国/法国**：Canberra B.6 的 `maxPayload` 取自含翼下挂点的 B(I).6 公开数据并注明；Lightning F.6 `maxPayload` 记 0（无对地/外挂载荷、公开资料未给载弹重量），武器仅 `red-top`；Tornado GR4 为英国升级型（2019 年退役），其它国家 IDS/ECR 仍在役已注明，WE.177 于 1998 年退役；Mosquito FB.VI 规格取自 de Havilland Aircraft Museum（现版英文维基规格栏为 B Mk.XVI）；Caravelle 的 id 为泛称、档案具体化为销量最大的 Caravelle III；Mirage F1C 退役指法国空军 F1C（1994），出口型仍在役；Super Étendard 法国 2016、阿根廷 2023 退役。
- **德国/意大利/西班牙**：Bf 110G-4 规格改用德文维基 G-4 专表（英文规格栏为 C-1）；Me 163B 最大速度采用 B V18 试飞的 1,130 km/h 非常规记录并注明“不得超过 900 km/h”；Ju 88A-4 取英文规格、德文差异在 note；Bf 110G-4/Me 163B 为纯机炮（目录无对应德制夜战武器），`weapons: []` + `gun`；Macchi C.202 为纯机枪制空型，`weapons: []`；G.91R 的 `mk-82`/`hvar`/`aim-9b-sidewinder` 因英文资料只列类别而标 `unconfirmed`；C-101EB 2025 年退役，C-295 具体化为 C-295M。
- **瑞典/瑞士/荷兰/芬兰**：Draken 的 Rb 24 以 `aim-9b-sidewinder` 对应、Rb 28 以 `aim-4-falcon` 对应（Rb 27/AIM-26B 目录无条目，notes 说明）；J 29F 自 1963 年整合 Rb 24，故列 `aim-9b-sidewinder` 而非留空；Myrsky 纯机炮 `weapons: []`；F27/F28 按资料标 `retired`（仍有少量残余使用，已在概述说明）；F27/F28 规格分别采用 F27-500 / F28-4000。
- **日本/韩国**：F-2A 武器 `aam-3`/`aam-4`；F-15J 以三菱许可生产，`aim-9l-sidewinder`/`aim-7f-sparrow`/`aam-3`/`aam-4` integrated，AIM-120 为 tested；KF-21 按 brief 保留 `status: testing`（英文维基已载 2026-09-22 首架量产机交付，简介已说明；后续可按最新资料调整）；FA-50 最大载荷采用 5,400 kg（韩文条目另一处 9,000 kg 矛盾已注明）；T-4 英文规格表为 XP-1 原型即 P-1，notes 已说明；KF-21 实用升限为估计值。
- **印度/以色列/土耳其**：Tejas 规格英文维基为 Mk-1A、印地语维基为 Mk1，主值取英文并逐项 note；Tejas 武器 `r-73` integrated、`python-5`/`astra-mk1` tested；Kfir 为 type-level（规格用 C.7），以色列已退役、斯里兰卡/美国 ATAC 等仍在用，故 `in-service`；Lavi 所有武器标 `planned`（未实弹发射）；KAAN 尚处试飞，武器全部 `planned`、`maxPayload` 为估计值，第二张图为 2019 巴黎航展展示模型（Commons 仅一张实机照，图注已注明）；T129 的 AAM 为机载型 Stinger（ATAS），已用 `stinger` 条目对应（集成状态 integrated），不是 Igla-S；T129 的 UMTAS/L-UMTAS 不在目录，仅在 notes 说明。
- **巴西/加拿大/澳大利亚**：Super Tucano 归 `fighter`（轻攻击/COIN），武器 `mk-82`/`hydra-70`/`aim-9l-sidewinder`/`agm-65-maverick`；CF-105 的 `maxPayload` 按 4×1,000 lb 折算并标 `calculated`，武器 `aim-4-falcon` planned（AIR-2 Genie、AIM-7 Sparrow II、Velvet Glove 不在目录）；DHC-6 最大速度按最大巡航 337 km/h 记并注明；Nomad 规格取 N22B 并注明。
- **捷克斯洛伐克/捷克/波兰/乌克兰**：L-39C/L-29 的 countryIds 用 `cs`，L-159 用 `cz`；PZL P.11c 按纯机炮 `weapons: []`（maxPayload 50 kg 为 4×12.5 kg 小炸弹，目录无对应弹药，notes 说明）；An-178 按公开资料 `testing`（乌文称 2020 已批产，矛盾已注明）；An-71 按苏联研制记 `["su"]`、`cancelled`。

## 验证

- `pnpm data:validate --strict`：**0 个错误，0 个警告**（374 款机型 / 275 个家族 / 9 个类别 / 107 种武器）。
- `pnpm typecheck`：通过。
- `pnpm test`：**22 项通过**（4 个文件；新增 v0.7 的 64 个机型 id、64 条家族链接断言，以及国家/组织/武器计数）。
- `pnpm build`：通过，生成 374 个机型详情页。
- `pnpm exec playwright test`：**16 项通过**（新增 v0.7 冒烟用例）。
- `node research/all-pages-check.mjs`：**374 个详情页、2,485 次图片加载、0 个浏览器错误**。
- 媒体核对：**989 条 media 引用 / 989 个本地文件**（v0.7 新增 142 张）。

## 仍未覆盖（详见 [country-coverage-audit.md](country-coverage-audit.md)）

- 尚未进入国家目录的航空工业国：阿根廷、南非、印度尼西亚、伊朗、罗马尼亚、南斯拉夫/塞尔维亚等（P2/P3）。
- 主要国家仍缺的高辨识度/经典型号：美国 A-6、A-7、F-84、F-105、P-47、P-40、B-26、CH-53K；英国 Comet、Sea Vixen、VC10、Shackleton、Nimrod、Hawk、Sea Harrier；法国 Mirage 2000D/N、Rafale M、Falcon、Alouette/Dauphin；德国 He 162、Ar 234、Do 17、Ta 152、Fw 200；意大利 AW101、C-27J；西班牙 CN-235、C-212；瑞典 Gripen E、J 32 Lansen；日本 X-2、OH-1、E-767、KC-767；印度 HF-24 Marut、HAL Rudra/Prachand、HJT-36；巴西 E195-E2、ERJ-145、AMX；加拿大 Dash 8、CL-415；波兰 PZL.23、PZL.37、PZL-130；捷克 Let L-410、L-39NG；等等（均为 P2/P3）。
- 苏联/俄罗斯仍未逐型建档的改型与 MiG 细分改型同 v0.6 审计：MiG-17PF/19PM/21PFM/23UB/25PD/29UB/31K、Su-9/11、Su-24MR/MP、Su-25UB/UTG、Tu-142、Mi-10/Mi-12、Ka-29/Ka-60、Be-10/A-40、M-50/M-52 等。
