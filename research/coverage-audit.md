# 全球飞机覆盖审计（v0.7，2026-12-31）

> 当前全库为 **374 款机型 / 275 个家族 / 107 种武器 / 989 张本地图片**；米高扬 21 款、9 个主要家族。v0.4 新增 43 款（见 [expansion-v0.4.md](expansion-v0.4.md)），v0.5 新增 14 款中国/巴基斯坦机型（见 [expansion-v0.5.md](expansion-v0.5.md)），v0.6 新增 64 款前苏联/俄罗斯机型（见 [expansion-v0.6.md](expansion-v0.6.md)），v0.7 按国家/地区新增 64 款机型与 10 个国家/地区（见 [expansion-v0.7.md](expansion-v0.7.md) 与 [country-coverage-audit.md](country-coverage-audit.md)）。

## 0. 审计结论

这次不再按“想到哪款补哪款”的方式追加，而是按 **机构 → 家族 → 代表档案** 三级检查。本轮完成：

- 米高扬-格列维奇从 **3 款增加到 21 款**，覆盖 9 个主要家族：MiG-1/3、MiG-9、MiG-15、MiG-17、MiG-19、MiG-21、MiG-23/27、MiG-25/31、MiG-29/35。
- 苏霍伊、图波列夫、雅科夫列夫、伊留申、米尔、卡莫夫、拉沃契金、彼得利亚科夫补充代表机型；瑞典萨博、法国达索、英国霍克/阿芙罗/格罗斯特/BAE、德国福克-沃尔夫补充代表家族。
- v0.5 已补入歼轰-7/7A、JF-17 Block 3、歼-5、歼-6C、强-5E、运-8C、运-9、AG600M、直-8G、直-9、直-19、教练-9G、彩虹-5；全部机型仍是一机一 JSON、独立家族时间线、逐项来源、本地图片。
- v0.6 以设计局/制造厂为线索重新审计前苏联/俄罗斯覆盖：新增 64 款机型、53 个家族、3 个组织（别里耶夫、米亚西舍夫、里苏诺夫）与 3 种武器（R-4、R-8、FAB-50）；补上苏霍伊、图波列夫、雅科夫列夫、伊留申、米尔、卡莫夫、拉沃契金、波利卡尔波夫、彼得利亚科夫与安东诺夫的长期缺口，并首次为别里耶夫、米亚西舍夫、里苏诺夫建档。
- v0.7 按国家/地区重新审计全球覆盖：新增 10 个国家/地区（印度、韩国、巴西、加拿大、澳大利亚、波兰、捷克斯洛伐克、捷克、荷兰、芬兰）、64 款机型、62 个家族、24 个组织与 9 种武器；补齐美国 P1 缺口（A-10、F-117、F-111、B-25、P-38、F-5、AV-8B、A-4）以及英国/法国/德国/意大利/西班牙/瑞典/瑞士/荷兰/芬兰/日本/韩国/印度/以色列/土耳其/巴西/加拿大/澳大利亚/捷克斯洛伐克/捷克/波兰/乌克兰的代表机型。28 个国家/地区现在全部至少有 1 款机型。

**边界说明**：任何“全世界所有飞机”的清单都不可能穷尽所有原型、试验型、许可生产型和一次性改型。本审计的“完整”指：对主要设计局/制造商，其**主要作战、运输、轰炸、客机、直升机、教练与特种家族**均有组织和至少一个代表档案；家族页再列出未建档改型。仍缺的家族在下表明确标注，不再隐藏在“已收录”的表述里。

> 说明：第 3–5 节的机构缺口清单是 v0.4/v0.5 的历史快照，其中美国、英国、法国、德国、意大利、瑞典、日本等多项 P1 缺口已在 v0.7 补齐。当前**国家/地区维度**的逐国现状见 [country-coverage-audit.md](country-coverage-audit.md)。

## 1. 覆盖判定与优先级

| 标记 | 含义 |
|---|---|
| ● | 本轮后已有组织、家族和至少一个代表档案 |
| ◐ | 有组织/部分档案，但主要家族仍明显不全 |
| ○ | 审计认定为主要机构或主要家族，但当前没有独立档案 |
| P0 | 用户本轮明确指出的米高扬谱系 |
| P1 | 全球主要设计局、主要国家或高辨识度机型，下一批优先 |
| P2 | 重要但可由家族时间线先覆盖的历史/次要改型 |

## 2. 苏联 / 俄罗斯设计局与制造商

| 机构 | 本轮前 → 本轮后 | 已覆盖的主要家族/档案 | 审计发现的缺口 | 优先级 |
|---|---:|---|---|---|
| 米高扬-格列维奇（MiG） | 21（v0.6 未变） | MiG-1/3、MiG-9、MiG-15/bis/UTI、MiG-17F、MiG-19S、MiG-21F-13/MF/bis、MiG-23MLD/BN、MiG-27K、MiG-25P/RB、MiG-31BM、MiG-29A/K/SMT、MiG-35（9 个主要家族） | 仍为细分改型缺口：MiG-17PF、MiG-19P/PM、MiG-21PFM、MiG-23M/ML/UB、MiG-27M、MiG-25PD/RU、MiG-29M/M2/UB/UPG、MiG-31K/B 等；均已在家族时间线中列出 | P2 |
| 苏霍伊（Sukhoi） | 6 → **14** | Su-7B、Su-15TM、Su-17M4、Su-24M、Su-25、Su-27S、Su-27UB、Su-30MKI、Su-30SM、Su-33、Su-34、Su-35S、Su-47、Su-57 | Su-9/Su-11 截击机、Su-22 出口型、Su-24MR/MP、Su-25UB/UTG/SM、Su-30MKK/MK2/M2、Su-27SK、Su-47 试验细节等 | P2 |
| 图波列夫（Tupolev） | 6 → **14** | Tu-2、Tu-4、Tu-16K、Tu-22、Tu-22M3、Tu-95MS、Tu-104、Tu-114、Tu-128、Tu-134、Tu-144、Tu-154B-2、Tu-160M、Tu-214 | Tu-142 反潜型、Tu-160 基本型、Tu-204-300、Tu-334、Tu-95/160 现代化改型与 Tu-22M0/M1/M2 等 | P2 |
| 雅科夫列夫（Yakovlev） | 3 → **11** | Yak-1、Yak-3、Yak-9、Yak-15、Yak-28P、Yak-38、Yak-40、Yak-42、Yak-52、Yak-130、Yak-141 | Yak-7、Yak-11/18/23/25/27、Yak-28B/R/PP、Yak-50/55、Yak-152 | P2 |
| 伊留申（Ilyushin） | 4 → **12**（含 A-50 的设计角色） | Il-2M3、Il-4、Il-10、Il-18、Il-28、Il-38、Il-62M、Il-76MD、Il-78、Il-96、Il-114；A-50（与别里耶夫联合） | Il-14、Il-86、Il-76 更多改型、Il-112/Il-276、Il-106（PAK VTA） | P2 |
| 安东诺夫（Antonov） | 11 → **17** | An-2、An-8、An-10、An-12、An-14、An-22、An-24、An-26、An-28、An-32、An-70、An-72、An-74、An-124、An-140、An-148、An-225 | An-3、An-30、An-38、An-71、An-132/An-178、An-180、An-218 等 | P2 |
| 米尔（Mil） | 5 → **10** | Mi-2、Mi-4、Mi-6、Mi-8T、Mi-14、Mi-17、Mi-24P、Mi-26、Mi-28N、Mi-35M | Mi-1、Mi-10、Mi-12（V-12）、Mi-34、Mi-38、Mi-28NM、Mi-171 系列 | P2 |
| 卡莫夫（Kamov） | 3 → **8** | Ka-25、Ka-26、Ka-27、Ka-31、Ka-32、Ka-50、Ka-52、Ka-226 | Ka-15/Ka-18、Ka-22、Ka-29、Ka-60/62、Ka-137、Ka-92 等 | P2 |
| 拉沃契金（Lavochkin） | 1 → **4** | LaGG-3、La-5、La-7、La-9 | La-11、La-15、La-17 无人靶机、La-200/250 截击机 | P2 |
| 彼得利亚科夫（Petlyakov） | 1 → **3** | Pe-2、Pe-3、Pe-8 | Pe-2 后期改型与 Pe-2I/M 等试验型（已在家族时间线） | P2 |
| 波利卡尔波夫（Polikarpov） | 1 → **4** | I-15、I-153、I-16 Type 24、Po-2 | I-185、I-180、I-17、TIS 等试验/未量产型号 | P2 |
| 别里耶夫（Beriev） | 0 → **4** | Be-6、Be-12、Be-200、A-50 | Be-10、A-40/A-42 Albatross、A-60 激光试验机、Be-103、A-100 等 | P2 |
| 米亚西舍夫（Myasishchev） | 0 → **4** | M-4、3M、VM-T Atlant、M-55 | M-50/M-52 超音速轰炸机原型、M-17 基本型、M-18/M-90 等轻型机 | P2 |
| 里苏诺夫（Lisunov） | 0 → **1** | Li-2（DC-3 许可生产） | 其它改型仅在家族时间线与备注中出现 | P3 |
| 伊尔库特（Irkut） | 1 个联合项目（v0.6 含 Su-27UB/Su-30MKI/Be-200 制造角色） | Yak-130、Su-27UB、Su-30MKI、Be-200 | MC-21（现为俄罗斯国产客机重点） | P2（苏联系谱之外） |
| 其他苏联小型设计局 | 尚未建档 | 未进入 taxonomy | 叶尔莫拉耶夫（Yer-2/Yer-4）、阿尔汉格尔斯基（Ar-2/Ar-3）、巴尔蒂尼（VVA-14、Stal-7）、切特韦里科夫（MDR-6）、格里戈罗维奇、莫斯卡列夫、泰罗夫、涅曼、别利亚耶夫、托马舍维奇、尼基京等历史 OKB | P3（历史补遗） |
| 俄罗斯直升机 / 联合航空制造集团（UAC） | 父级组织 | 作为 Mil/Kamov/Tupolev/Sukhoi/Ilushin/Beriev/Myasishchev 等的母公司出现 | 不是独立设计局，不按整机品牌重复计数 | — |

## 3. 美国主要制造商

| 机构 | 本轮后代表数 | 已覆盖的主要家族/档案 | 审计发现的缺口 | 优先级 |
|---|---:|---|---|---|
| 波音（Boeing） | 45 | 707/727/737/747/757/767/787、B-17/29/47/52、KC-135、KC-46、T-7A 等 | 777、717、B-50、C-97 等 | P1 777 |
| 洛克希德 / 洛克希德·马丁 / 臭鼬工厂 | 20（联合统计） | F-22、F-35、U-2、SR-71、C-5、C-130、F-104、L-1011 等 | F-117、P-38、F-80、F-104 改型、C-130 更多型别 | P1 F-117、P-38 |
| 诺斯罗普 / 诺斯罗普·格鲁曼 / 格鲁曼 | 11（联合统计） | B-2、B-21、E-2、EA-6B、F-14、RQ-4、F-35 联合项目 | F-5、B-49、A-6、F6F、TBF、X-47B | P1 F-5、A-6 |
| 麦克唐纳-道格拉斯 | 11（与道格拉斯联合统计） | F-4、F-15、F/A-18、T-45、DC-10、C-17 | AV-8B Harrier II、F-4 更多改型、MD-80 | P1 AV-8B |
| 通用动力（General Dynamics） | 2 | F-16C Block 70、F-16A 等 | F-111、F-16 更多型别 | P1 F-111 |
| 北美航空（North American） | 4 | P-51、F-86、F-100、X-15 | B-25、A-36、T-6 家族（T-6 现归德事隆） | P1 B-25 |
| 贝尔（Bell） | 2 | UH-1、AH-1 | V-22、P-39、UH-1 更多型别 | P1 V-22 |
| 西科斯基（Sikorsky） | 3 | SH-3、UH-60、CH-53 | CH-53K、S-76、H-34 | P2 |
| 道格拉斯（Douglas） | 与麦克唐纳-道格拉斯联合统计 | DC-3、DC-8、DC-10、C-47 | A-4、A-1、B-26、DC-9/MD-80 | P1 A-4 |
| 康维尔（Convair） | 2 | B-36、B-58 | F-102、F-106 | P1 F-106 |
| 共和国（Republic） | 0 | — | P-47、F-84、F-105 | P1 |
| 费尔柴尔德-共和（Fairchild Republic） | 0 | — | A-10 | P1（图标级缺口） |
| 钱斯·沃特（Vought） | 1 | F4U | A-7、F-8 | P1 |
| 德事隆（Textron） | 1 | T-6 相关 | T-6 更多型别、OH-58 等 | P2 |
| 通用原子（General Atomics） | 2 | MQ-1、MQ-9 | MQ-9B、MQ-1C | P2 |
| 美国国家航空航天局（NASA） | 3 | X-15、X-37B、航天飞机相关 | 更多 X 系列 | P2 |

## 4. 英国、法国、德国、意大利、瑞典与其他欧洲国家

| 机构 | 本轮前 → 本轮后 | 已覆盖的主要家族/档案 | 审计发现的缺口 | 优先级 |
|---|---:|---|---|---|
| 超级马林（Supermarine） | 1 → 1 | Spitfire Mk IX | Seafire、喷火后期型 | P2 |
| 霍克（Hawker） | 0 → 1 | Hurricane Mk IIC | Hunter、Sea Fury、Tempest | P1 Hunter |
| 阿芙罗（Avro） | 0 → 1 | Vulcan B.2 | Lancaster、Shackleton、748 | P1 Lancaster |
| 格罗斯特（Gloster） | 0 → 1 | Meteor F.8 | Javelin | P2 |
| BAE 系统（含联合项目） | 5 → 6 | Eurofighter、F-35 项目、T-45C、Harrier GR.9 | Tornado（Panavia）、Sea Harrier、Nimrod | P1 Tornado |
| 德·哈维兰（de Havilland） | 0 → 0 | — | Mosquito、Vampire、Comet、Sea Vixen | P1 Mosquito/Comet |
| 英国电气（English Electric） | 0 → 0 | — | Canberra、Lightning | P1 Canberra |
| 帕纳维亚（Panavia） | 0 → 0 | — | Tornado IDS/ECR/ADV | P1 |
| 维克斯（Vickers） | 0 → 0 | — | VC10、Wellington | P2 |
| 汉德利·佩季（Handley Page） | 0 → 0 | — | Halifax、Victor | P2 |
| 韦斯特兰（Westland） | 0 → 0 | — | Sea King、Lynx | P2 |
| 达索（Dassault） | 1 → 2 | Rafale C、Mirage 2000-5 | Mirage III、Mirage F1、Super Etendard、Mystère、Falcon | P1 Mirage III/F1 |
| 法国宇航（Aérospatiale） | 1 → 1 | Concorde（与 BAC 联合） | Caravelle、Alouette | P2 |
| 空中客车（Airbus） | 1 → 1 | A320neo | A321neo、A330、A350、A380、A319 等 | P1 宽体 |
| 梅塞施密特（Messerschmitt） | 3 → 3 | Bf 109E-3/G-6、Me 262A | Bf 110、Me 163 | P2 |
| 亨克尔（Heinkel） | 1 → 1 | He 111H-6 | He 162、He 177 | P2 |
| 容克（Junkers） | 2 → 2 | Ju 52/3m、Ju 87B-2 | Ju 88、Ju 290 | P1 Ju 88 |
| 福克-沃尔夫（Focke-Wulf） | 0 → 1 | Fw 190A-8 | Ta 152、Fw 200 | P2 |
| 多尼尔（Dornier） | 0 → 0 | — | Do 17、Do 228、Do 31 | P2 |
| 阿拉多（Arado） | 0 → 0 | — | Ar 234 | P2 |
| 莱昂纳多（Leonardo） | 2 → 2 | M-346、Eurofighter 联合项目 | C-27J、AW101、AW139 | P1 C-27J/AW101 |
| 马基（Macchi） | 0 → 0 | — | C.202、C.205 | P1 |
| 菲亚特 / 阿莱尼亚（Fiat / Aeritalia） | 0 → 0 | — | G.91、Tornado 联合项目 | P2 |
| 阿古斯塔（Agusta） | 0 → 0 | — | A109/AW109、AW129 | P2 |
| 萨博（Saab） | 1 个联合项目 → 2 个 prime / 3 个含联合项目 | JAS 39C、JA 37、T-7A 联合项目 | J 35 Draken、J 29 Tunnan、Gripen E | P1 J 35 |
| CASA / 空中客车西班牙 | 0 个 prime | A400M、Eurofighter 联合项目 | C-295、CN-235、C-101 | P1 C-295 |
| 皮拉图斯（Pilatus） | 0 → 0 | — | PC-21、PC-12、PC-7 | P1 PC-21 |
| 福克（Fokker） | 0 → 0 | — | F27、F28、F.VII | P1 F28 |
| 爱罗（Aero Vodochody） | 0 → 0 | — | L-39、L-159、L-39NG | P1 L-39 |
| PZL | 0 → 0 | — | TS-11、M28 | P2 |
| 土耳其航空航天工业（TAI） | 0 → 0 | — | T-129、Hürjet、KAAN | P1 |
| 拜卡（Baykar） | 1 → 1 | TB2 | TB3、Kızılelma | P2 |

## 5. 亚太、中东与美洲其他国家

| 机构 | 本轮后状态 | 已覆盖的主要家族/档案 | 审计发现的缺口 | 优先级 |
|---|---|---|---|---|
| 中国航空工业集团及厂所 | ● | 歼-5、歼-6C、歼-7E、歼-8B、歼-10 系列、歼-11/15/16、歼-20、歼-35、强-5E、歼轰-7/7A、运-8C、运-9、运-20、空警-500/600/3000、直-8G/9/19、直-10/20、教-9G、AG600M、彩虹-5 等 | 歼-7/歼-8 更多型别、运-7、空警-200/2000、更多中国无人机与早期教练机 | P2 |
| 巴基斯坦航空综合企业（PAC） | ● | K-8（中巴合作）、JF-17 Block 3（与成飞合作） | JF-17 Block 1/2 单列、更多 PAC 自主机型 | P2 |
| 日本三菱重工 | ◐ | A6M5 | F-2、F-15J、T-4、X-2、SpaceJet | P1 F-2/F-15J |
| 日本川崎重工 | ○ | — | P-1、C-2、T-4 | P1 P-1 |
| 印度斯坦航空（HAL） | ○ | — | Tejas、Dhruv、Rudra、HJT-36 | P1 Tejas |
| 韩国航空工业（KAI） | ○ | — | FA-50、KF-21、Surion | P1 FA-50 |
| 以色列航空工业（IAI） | ○ | — | Kfir、Nesher、Lavi、Kfir C.10 | P1 Kfir |
| 巴西航空工业（Embraer） | ○ | — | E170/E175/E190/E195、EMB 314、KC-390 | P1 E190 |
| 加拿大：Avro Canada / Bombardier / De Havilland Canada | ○ | — | CF-105 Arrow、CRJ、Dash 8、DHC-6 | P1 CF-105 |
| 澳大利亚：CAC / GAF | ○ | — | CA-27、Nomad | P2 |
| 印度尼西亚：PT Dirgantara | ○ | — | CN-235、N-219 | P2 |
| 南非：Atlas / Denel | ○ | — | Cheetah、Rooivalk | P2 |
| 阿根廷：FMA | ○ | — | IA 58 Pucará | P2 |
| 伊朗：HESA | ○ | — | IrAn-140、Simorgh | P2 |

## 6. 米高扬本轮覆盖细目

| 家族 | 已建档机型（ID） | 家族时间线中的其他主要改型（未单列） |
|---|---|---|
| MiG-1 / MiG-3 | `mig-1`、`mig-3` | I-200、MiG-3U 等 |
| MiG-9 | `mig-9` | I-300、MiG-9M、MiG-9UTI |
| MiG-15 | `mig-15`、`mig-15bis`、`mig-15uti` | I-310、MiG-15SB 等 |
| MiG-17 | `mig-17f` | MiG-17、MiG-17PF、MiG-17AS |
| MiG-19 | `mig-19s` | MiG-19、MiG-19P、MiG-19PM |
| MiG-21 | `mig-21f-13`、`mig-21mf`、`mig-21bis` | MiG-21PF、MiG-21PFM、MiG-21UM 等 |
| MiG-23 / MiG-27 | `mig-23mld`、`mig-23bn`、`mig-27k` | MiG-23M、MiG-23ML、MiG-23UB、MiG-27M |
| MiG-25 / MiG-31 | `mig-25p`、`mig-25rb`、`mig-31bm` | MiG-25PD、MiG-25RU、MiG-31、MiG-31K |
| MiG-29 / MiG-35 | `mig-29a`、`mig-29k`、`mig-29smt`、`mig-35` | MiG-29UB、MiG-29M/M2、MiG-29KUB、MiG-29UPG |

## 7. 本轮其他新增（按机构）

- 苏霍伊：Su-25、Su-27S、Su-30SM、Su-34、Su-57。
- 图波列夫：Tu-22M3、Tu-144。
- 雅科夫列夫：Yak-9、Yak-38。
- 伊留申：Il-2M3、Il-28、Il-62M。
- 米尔：Mi-28N。
- 卡莫夫：Ka-27、Ka-50。
- 拉沃契金：La-7；彼得利亚科夫：Pe-2。
- 萨博：JAS 39C、JA 37；达索：Mirage 2000-5。
- 霍克：Hurricane Mk IIC；阿芙罗：Vulcan B.2；格罗斯特：Meteor F.8；BAE：Harrier GR.9。
- 福克-沃尔夫：Fw 190A-8。

## 8. v0.5 中国/巴基斯坦补录（2026-12-31）

本轮专门处理用户指出的“歼轰-7 在哪里”。v0.4 审计已把歼轰-7A 列入 P1，但当时没有建档，属于审计未闭环；v0.5 补齐，并把同一中国/巴基斯坦缺口清单一次处理：

- **歼击轰炸机/战斗机**：歼轰-7、歼轰-7A、JF-17 Block 3、歼-5、歼-6C、强-5E。
- **运输/特种**：运-8C、运-9、AG600M。
- **直升机/教练机/无人机**：直-8G、直-9、直-19、教练-9G“山鹰”、彩虹-5。

新增 14 款机型、13 个家族（jh-7-family、jf-17-family、j-5-family、j-6-family、q-5-family、y-8-family、y-9-family、ag600-family、z-8-family、z-9-family、z-19-family、jl-9-family、ch-5-family）；新增组织 `casc` 和 `avic-general-aircraft`，用于彩虹-5 和 AG600M。

需要明确的状态/口径：

- 歼轰-7 基本型记 retired，歼轰-7A 记 in-service；歼轰-7A2 进入家族时间线但未单列档案。
- JF-17 家族以 Block 3 为已建档代表，Block 1/2、JF-17B、FC-1 原型在时间线中列出；国家/地区写为巴基斯坦/中国。
- AG600M 2025 年取证、2026 年处于小批量初期运营，档案如实写明，不写成大规模成熟运营。
- 彩虹-5 首个可确认用户为伊拉克陆军航空兵；因武器目录尚无 AR 系列，未编造 armament，只记录载荷与挂载能力。

## 9. v0.6 前苏联/俄罗斯设计局补录（2026-12-31）

本轮专门处理用户指出的“前苏联的很多飞机都有缺失”。不再零散追加，而是按 **设计局/制造厂 → 家族 → 具体型号** 逐行盘点，并与 v0.4/v0.5 审计表逐项对照后补录。详细清单、数值争议与验证结果见 [expansion-v0.6.md](expansion-v0.6.md)。

**新增 64 款**：

- **苏霍伊（8）**：Su-7B（`su-7b`）、Su-15TM（`su-15`）、Su-17M4（`su-17m4`）、Su-24M（`su-24m`）、Su-27UB（`su-27ub`）、Su-30MKI（`su-30mki`）、Su-33（`su-33`）、Su-47（`su-47`）。
- **图波列夫（8）**：Tu-2、Tu-4、Tu-22、Tu-104、Tu-114、Tu-128、Tu-134、Tu-214。
- **雅科夫列夫（8）**：Yak-1、Yak-3、Yak-15、Yak-28P、Yak-40、Yak-42、Yak-52、Yak-141。
- **伊留申（7）**：Il-4、Il-10、Il-18、Il-38、Il-78、Il-96、Il-114。
- **别里耶夫（4）**：Be-6、Be-12、Be-200、A-50。
- **米亚西舍夫（4）**：M-4、3M、VM-T、M-55。
- **米尔（5）**：Mi-2、Mi-4、Mi-6、Mi-14、Mi-35M。
- **卡莫夫（5）**：Ka-25、Ka-26、Ka-31、Ka-32、Ka-226。
- **拉沃契金（3）**：LaGG-3、La-5、La-9；**波利卡尔波夫（3）**：Po-2、I-15、I-153；**彼得利亚科夫（2）**：Pe-3、Pe-8；**里苏诺夫（1）**：Li-2；**安东诺夫（6）**：An-10、An-14、An-28、An-70、An-140、An-148。

**新增 53 个家族**，并把 `su-27ub`、`su-30mki`、`su-33` 并入既有 `flanker-family`，`il-10` 并入 `il-2-family`，`mi-35m` 并入 `mi-24-family`，`ka-31`/`ka-32` 并入 `ka-27-family`，`pe-3` 并入 `pe-2-family`（这些家族只补 `aircraftId` 或追加条目，未破坏既有时间线）。

**新增 taxonomy**：组织 `beriev`、`myasishchev`、`lisunov`；武器 `r-4`（Tu-128 主武器）、`r-8`（Su-15/Yak-28P 的 R-8/R-98 系列）与 `fab-50`（50 kg 级航弹，用于 La-9 朝鲜战场临时挂载等）。

**同时修复的数据/schema 问题**：

- 纯机炮战斗机（Yak-3、Yak-15）此前会被迫用不相关炸弹占位；v0.6 起 `armament.weapons` 允许空数组，机炮继续写入 `gun`，不再填充虚假武器。La-9 改为真实对应的 `fab-50`（integration = `unconfirmed`，因为仅见 1953 年战场临时改装记载）。
- `scripts/download-media.ts` 的缩略图档位从 Wikimedia 不存在的 1600px 改为标准的 1920px，并增加重试与上传源路径回退；新增 146 张图片全部通过代理本地化。
- 64 款此前缺失的苏联/俄罗斯机型（不含已覆盖的 MiG 细分改型）现在都有独立档案、家族时间线与至少 2 张本地图片。

**仍未覆盖（明确记录，不隐藏）**：

- 米高扬的细分改型（MiG-17PF、MiG-21PFM、MiG-23UB、MiG-29UB、MiG-31K 等）仍主要在家族时间线中，尚未逐型建档。
- 苏霍伊 Su-9/Su-11、Su-24MR/MP、Su-25UB/UTG；图波列夫 Tu-142、Tu-160 基本型；雅科夫列夫 Yak-7/Yak-28 其它改型；伊留申 Il-14/Il-86/Il-112；安东诺夫 An-30/An-71/An-178；米尔 Mi-10/Mi-12/Mi-38；卡莫夫 Ka-29/Ka-60；拉沃契金 La-11/La-15；别里耶夫 Be-10/A-40/Be-103；米亚西舍夫 M-50/M-52 等作为 P2 后续批次。
- 其他苏联小型 OKB（叶尔莫拉耶夫、阿尔汉格尔斯基、巴尔蒂尼、切特韦里科夫、格里戈罗维奇、莫斯卡列夫、泰罗夫、涅曼、别利亚耶夫、托马舍维奇、尼基京等）尚未建立组织与档案，列为 P3 历史补遗。

## 10. 下一步建议（按优先级）

1. **P2 尚未进入国家目录的航空工业国**：阿根廷（IA 58 Pucará）、南非（Atlas Cheetah、Rooivalk）、印度尼西亚（CN-235）、伊朗（IrAn-140）、罗马尼亚（IAR 99）、南斯拉夫/塞尔维亚（J-21、G-4）等；详见 [country-coverage-audit.md](country-coverage-audit.md)。
2. **P2 主要国家剩余图标/改型**：A-6、P-47、F-84、F-105、Comet、Sea Vixen、He 162、Ar 234、AW101、C-27J、Mirage 2000D/N、Rafale M、CN-235、Gripen E、X-2、HF-24 Marut 等。
3. **P2 苏联剩余改型与小型 OKB**：MiG-29UB/MiG-31K、Su-24MR/Su-25UB、Tu-142、Il-14/Il-86、Mi-10/Mi-12、Ka-29/Ka-60、Be-10/A-40、M-50/M-52；再评估叶尔莫拉耶夫 Yer-2、巴尔蒂尼 VVA-14 等历史补遗。
4. **P2 细分改型**：优先补有独立技术意义的改型，不把所有试验型都强行做成独立档案。

## 11. v0.7 国家/地区维度补全（2026-12-31）

v0.7 按“国家/地区 → 主要机构 → 代表家族”重新审计并补齐：新增 64 款机型、62 个家族、10 个国家/地区、24 个组织与 9 种武器（R.530、R.550 Magic、Red Top、AAM-3、AAM-4、Astra Mk1、Python 5、AIM-4 Falcon、FIM-92 Stinger）。所有 28 个国家/地区现在都有至少一款代表机型。分组清单、数值争议与验证结果见 [expansion-v0.7.md](expansion-v0.7.md)；逐国家/地区的现状、代表家族与剩余缺口见 [country-coverage-audit.md](country-coverage-audit.md)。

本清单随每次扩充更新。任何新增机型都必须能在一个机构行和一个家族行中找到归属；若找不到，说明分类或审计清单本身需要先修订。
