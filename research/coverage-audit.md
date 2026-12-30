# 全球飞机覆盖审计（v0.4，2026-12-30）

> 本轮结束时全库为 **232 款机型 / 147 个家族 / 95 种武器 / 662 张本地图片**；米高扬 21 款、9 个主要家族。新增 43 款机型的细目见 [expansion-v0.4.md](expansion-v0.4.md)。

## 0. 审计结论

这次不再按“想到哪款补哪款”的方式追加，而是按 **机构 → 家族 → 代表档案** 三级检查。本轮完成：

- 米高扬-格列维奇从 **3 款增加到 21 款**，覆盖 9 个主要家族：MiG-1/3、MiG-9、MiG-15、MiG-17、MiG-19、MiG-21、MiG-23/27、MiG-25/31、MiG-29/35。
- 苏霍伊、图波列夫、雅科夫列夫、伊留申、米尔、卡莫夫、拉沃契金、彼得利亚科夫补充代表机型；瑞典萨博、法国达索、英国霍克/阿芙罗/格罗斯特/BAE、德国福克-沃尔夫补充代表家族。
- 全部机型仍是一机一 JSON、独立家族时间线、逐项来源、本地图片。

**边界说明**：任何“全世界所有飞机”的清单都不可能穷尽所有原型、试验型、许可生产型和一次性改型。本审计的“完整”指：对主要设计局/制造商，其**主要作战、运输、轰炸、客机、直升机、教练与特种家族**均有组织和至少一个代表档案；家族页再列出未建档改型。仍缺的家族在下表明确标注，不再隐藏在“已收录”的表述里。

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
| 米高扬-格列维奇（MiG） | 3 → **21** | MiG-1/3、MiG-9、MiG-15、MiG-17、MiG-19、MiG-21、MiG-23/27、MiG-25/31、MiG-29/35（9 个家族） | 主要是细分改型：MiG-17PF、MiG-19P/PM、MiG-21PFM、MiG-23M/ML、MiG-27M、MiG-31K、MiG-29M/M2/UB、MiG-29UPG 等；已进入家族时间线 | P2 |
| 苏霍伊（Sukhoi） | 1 → 6 | Su-25、Su-27S、Su-30SM、Su-34、Su-35S、Su-57 | Su-24、Su-17/22、Su-7、Su-15、Su-33、Su-30MKI、Su-27UB | P1 |
| 图波列夫（Tupolev） | 4 → 6 | Tu-16、Tu-22M3、Tu-95MS、Tu-144、Tu-154、Tu-160M | Tu-2、Tu-22、Tu-134、Tu-204/214、Tu-4 | P1 |
| 雅科夫列夫（Yakovlev） | 1 → 3 | Yak-9、Yak-38、Yak-130 | Yak-1/3/7、Yak-28、Yak-40/42、Yak-141 | P1 |
| 伊留申（Ilyushin） | 1 → 4 | Il-2M3、Il-28、Il-62M、Il-76MD | Il-18、Il-38、Il-96、Il-114、Il-112 | P1 |
| 安东诺夫（Antonov） | 11 → 11 | An-2、An-8、An-12、An-22、An-24、An-26、An-32、An-72、An-74、An-124、An-225 | An-10、An-14、An-28、An-70、An-140、An-148 | P2 |
| 米尔（Mil） | 4 → 5 | Mi-8T、Mi-17、Mi-24P、Mi-26、Mi-28N | Mi-2、Mi-4、Mi-6、Mi-14、Mi-35M | P1 |
| 卡莫夫（Kamov） | 1 → 3 | Ka-27、Ka-50、Ka-52 | Ka-25、Ka-28、Ka-29、Ka-31、Ka-32、Ka-60/62 | P1 |
| 拉沃契金（Lavochkin） | 0 → 1 | La-7 | LaGG-3、La-5、La-9/11 | P1 |
| 彼得利亚科夫（Petlyakov） | 0 → 1 | Pe-2 | Pe-3、Pe-8 | P2 |
| 波利卡尔波夫（Polikarpov） | 1 → 1 | I-16 Type 24 | Po-2、I-15 | P2 |
| 别里耶夫（Beriev） | 0 → 0 | — | A-50、Be-200、Be-12、A-40/42 | P1 |
| 米亚西舍夫（Myasishchev） | 0 → 0 | — | M-4/3M、VM-T、M-17/55、M-50 | P1 |
| 里苏诺夫（Lisunov） | 0 → 0 | Li-2（DC-3 许可型）尚未单列 | Li-2 | P2 |
| 伊尔库特（Irkut） | 0 个 prime；1 个联合项目 | Yak-130 的制造方 | MC-21、MS-21 系列 | P1 |
| 俄罗斯直升机 / 联合航空制造集团（UAC） | 父级组织 | 作为 Mil/Kamov/Tupolev/Sukhoi 等的母公司出现 | 不是独立设计局，不按整机品牌重复计数 | — |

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
| 中国航空工业集团及厂所 | ● | 歼-7E、歼-8B、歼-10 系列、歼-11/15/16、歼-20、歼-35、运-20、空警、直-10/20 等 | 歼-6、歼-5、强-5、歼轰-7A、运-8/9、AG600、直-8/9/19、彩虹-5 等 | P1 歼轰-7A、歼-6 |
| 巴基斯坦航空综合企业（PAC） | ◐ | K-8（中巴合作） | **JF-17/FC-1 整个家族未建档** | P0/P1 JF-17 |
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

## 8. 下一步建议（按优先级）

1. **P1 全球图标缺口**：JF-17、A-10、F-117、F-111、B-25、P-38、F-5、AV-8B、Tornado、Mirage III、Airbus 宽体。
2. **P1 小国/被忽略工业国**：Tejas、FA-50、Kfir、PC-21、E190、CF-105、L-39。
3. **P1 苏联剩余设计局**：别里耶夫（A-50/Be-200）、米亚西舍夫（M-4/VM-T）、伊尔库特（MC-21）。
4. **P2 细分改型**：优先补有独立技术意义的改型，不把所有试验型都强行做成独立档案。

本清单随每次扩充更新。任何新增机型都必须能在一个机构行和一个家族行中找到归属；若找不到，说明分类或审计清单本身需要先修订。
