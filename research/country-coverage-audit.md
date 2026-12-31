# 国家/地区维度覆盖审计（v0.7，2026-12-31）

> 当前全库：**374 款机型 / 275 个家族 / 9 个类别 / 107 种武器 / 989 张本地图片**；国家/地区目录 28 个。v0.7 新增 10 个国家/地区（印度、韩国、巴西、加拿大、澳大利亚、波兰、捷克斯洛伐克、捷克、荷兰、芬兰）、64 款机型、62 个家族、24 个组织、9 种武器。本表按国家/地区逐行核对“是否至少有代表机型、代表家族是否齐全、下一批缺口是什么”。

## 判定口径

- 统计“涉及该国家/地区的机型数”= `countryIds` 中包含该国家/地区 id 的机型；**多国联合项目会在每个参与国各计一次**（例如 Tornado GR4 计入英国、德国、意大利；A400M 计入西班牙、英国、法国、德国、比利时、卢森堡、土耳其）。因此本表总数不能相加等于全库 374。
- “代表机型”：已建档、可打开独立档案的机型；家族时间线中未建档的改型不计入数量。
- “完整”在本审计中指：**所有国家/地区目录中的国家都有至少一款机型；主要航空工业国的核心家族（战斗机、轰炸机、运输机、客机、直升机、教练机）至少有一个代表档案**。不表示穷尽每个原型、试验型和一次性改型。
- v0.7 前，以色列、瑞士为 0；日本、意大利、西班牙、瑞典、印度、韩国、巴西、加拿大、澳大利亚、波兰、捷克斯洛伐克/捷克、荷兰、芬兰没有足够代表档案或未进入目录。v0.7 后，28 个国家/地区全部至少有 1 款机型。

## 各国家/地区覆盖现状（v0.7 后）

| 国家/地区 | 机型数（含联合项目） | v0.7 新增 | 已覆盖代表 | 仍缺 / 下一批优先（P2 除非另注） |
|---|---:|---:|---|---|
| 中国 cn | 60 | 0 | J-5/6/7/8/10/11/15/16/20/35 系列、JH-7/7A、JF-17 Block 3、H-6K/N、Y-8C/Y-9/Y-20 系列、KJ-500/600/3000、Z-8G/9/10/19/20、JL-9G/10、C909/C919、AG600M、WZ-7、GJ-11、CH-5 | Y-7、Y-12、KJ-200/2000、更多 J-7/J-8 改型、Z-10ME、Y-5、JL-8、更多无人机（P2） |
| 美国 us | 108 | 8 | F-4/5/14/15/16/22/35、F-86/100/104、F-117A、F-111F、A-4E、A-10C、AV-8B、B-1/2/17/21/24/25/29/36/47/52/58、B-25J、P-38L、P-51D、B-52D/G/H、C-5/17/130/141、KC-135/46、E-3/E-2、P-3/P-8、MQ-1/9、RQ-4、X-15/X-37B、航天飞机等 | A-6、A-7、F-84、F-105、P-47、P-40、B-26、B-50、C-97、CH-53K、MQ-1C、MQ-9B、F-16 更多改型、F-15E（仅 F-15EX/A/C）、C-130 更多型别（P2） |
| 苏联 su（历史） | 110 | 1（An-71） | v0.4/v0.6 形成的完整谱系：MiG 21 款、苏霍伊/图波列夫/雅科夫列夫/伊留申/米尔/卡莫夫/拉沃契金/波利卡尔波夫/彼得利亚科夫/别里耶夫/米亚西舍夫/里苏诺夫/安东诺夫主要家族 | MiG-17PF、MiG-19PM、MiG-21PFM、MiG-23M/UB、MiG-27M、MiG-25PD/RU、MiG-29M/M2/UB、MiG-31K；Su-9/11、Su-24MR/MP、Su-25UB/UTG；Tu-142；Yak-7/Yak-28 其它改型；Mi-10/Mi-12/Mi-38；Ka-29/Ka-60；La-11/La-15；Be-10/A-40；M-50/M-52；小型 OKB 等（P2/P3，详见 v0.6 审计） |
| 俄罗斯 ru | 45（多与 su 重叠） | 0（Ak-71 为 su） | Su-27/30/33/34/35/47/57、MiG-29/35、Tu-160M/Tu-214、Il-76/78/96/114、A-50、Be-200、Mi-17/28/35、Ka-52/226、Yak-130、Buran | Tu-160 基本型、Tu-142、Su-24MR、MiG-31K/B、MiG-29UB、Su-30MKK/MK2、Mi-38、Ka-60、MC-21、Il-106/276、更多俄罗斯直升机改型（P2） |
| 英国 gb | 16 | 5（Lancaster、Mosquito、Canberra、Lightning、Tornado GR4；另 AV-8B 计入英美） | Spitfire、Hurricane、Meteor、Vulcan、Harrier GR9、Tornado GR4、Lightning、Canberra、Mosquito、Lancaster、Eurofighter、Concorde、A320neo/A400M 联合项目、F-35B、T-45C（联合项目） | Comet、Sea Vixen、VC10、Shackleton、Nimrod、Hawk、Sea Harrier、Wellington、Halifax、Victor、Lynx/Sea King 等（P2） |
| 法国 fr | 9 | 4（Mirage IIIE、Mirage F1C、Super Étendard、Caravelle） | Rafale C、Mirage 2000-5、Mirage IIIE、Mirage F1C、Super Étendard、Caravelle、Concorde、A320neo/A400M 联合项目 | Mirage 2000D/N、Rafale M、Super Mystère、Mystère IV、Falcon 20/50、Alouette/Dauphin/Gazelle、Airbus 宽体（P2） |
| 德国 de | 15 | 4（Bf 110G-4、Ju 88A-4、Me 163B、Tornado GR4） | Bf 109E-3/G-6、Bf 110G-4、Fw 190A-8、He 111H-6、Ju 52/87/88、Me 262A、Me 163B、Tornado GR4、Eurofighter、A320neo/A400M、F-104G 联合项目 | He 162、Ar 234、Do 17、Ta 152、Fw 200、Ju 290、Bf 109K、Tornado ECR/IDS 具体改型（P2） |
| 意大利 it | 6 | 3（C.202、G.91、MB-339；另 Tornado 计入） | Fiat G.91R、Macchi C.202、MB-339、M-346、Tornado GR4、Eurofighter | AW101、C-27J、SM.79、P.108、MB-345、意大利空军 Tornado IDS/ECR 具体型别（P2） |
| 西班牙 es | 5 | 2（C-295、C-101） | C-295M、C-101EB、A400M、A320neo、Eurofighter | CN-235（与印尼联合）、EF-18、C-212、Eurofighter 改型（P2） |
| 瑞典 se | 5 | 3（J 35F、J 29F、Saab 105） | J 35F Draken、J 29F Tunnan、JA 37 Viggen、JAS 39C Gripen、Saab 105/SK 60 | Gripen E、J 32 Lansen、J 21、Saab 340/2000、更多 Saab 105 改型（P2） |
| 瑞士 ch | 2 | 2（PC-21、PC-12） | Pilatus PC-21、PC-12 | PC-7、PC-9、F/A-18C/D、瑞士 F-5E/F、PC-24（P2） |
| 荷兰 nl | 2 | 2（F27、F28） | Fokker F27、Fokker F28 | Fokker D.XXI、G.1、C.X、Fokker 50/70/100、Koolhoven（P2/P3） |
| 芬兰 fi | 2 | 2（VL Myrsky、Valmet Vinka） | VL Myrsky、Valmet Vinka | VL Pyörremyrsky、VL Humu、Valmet Redigo、F/A-18C/D（P3） |
| 土耳其 tr | 4 | 2（KAAN、T-129） | Bayraktar TB2、TAI KAAN、TAI T-129 ATAK、A400M 联合项目 | Bayraktar Akıncı 等更多无人机、Hürjet、T929/T629、TB3（P2） |
| 乌克兰 ua | 5 | 1（An-178） | An-140、An-148、An-178、An-70、An-225 | An-30、An-132/An-38、An-71（已归 su 研制，时间线可关联）、更多 An-2/24 改型（P2） |
| 以色列 il | 2 | 2（Kfir、Lavi） | IAI Kfir、IAI Lavi | Nesher、Arava、Westwind、Hermes 450/900、更多 IAI 无人机/导弹载机（P2） |
| 日本 jp | 6 | 5（F-2A、F-15J、T-4、P-1、C-2） | A6M5、F-2A、F-15J、T-4、P-1、C-2 | X-2、OH-1、E-767、KC-767、UH-60J、C-1、T-1/T-3/T-5、Ki-43/Ki-84（P2） |
| 韩国 kr | 3 | 3（FA-50、KF-21、Surion） | KAI FA-50、KAI KF-21、KAI KUH-1 Surion | KT-1、KC-100、KF-21 Block II/III、ROK UAV、T-50 其它改型（P2） |
| 印度 in | 2 | 2（Tejas、Dhruv） | HAL Tejas Mk1、HAL Dhruv ALH | HF-24 Marut、HAL Rudra/Prachand、HJT-36、HTT-40、Tejas Mk2/AMCA（计划中）、Jaguar IS（P2） |
| 巴基斯坦 pk | 2 | 0 | JF-17 Block 3、K-8（联合项目） | JF-17 Block 1/2/B、JF-17 PFX、Super Mushshak、更多 PAC 无人机（P3） |
| 巴西 br | 3 | 3（E190、Super Tucano、KC-390） | Embraer E190、EMB 314 Super Tucano、KC-390 Millennium | E195-E2、ERJ-145、EMB 120/110、T-27 Tucano、AMX（与意大利联合）、更多 KC-390 改型（P2） |
| 加拿大 ca | 3 | 3（CF-105、CRJ700、DHC-6） | Avro Canada CF-105 Arrow、Bombardier CRJ700、DHC-6 Twin Otter | Dash 8、CL-215/CL-415、CF-100、Challenger/Global、CT-114 Tutor（P2） |
| 澳大利亚 au | 2 | 2（CA-27 Sabre、Nomad） | CAC CA-27 Sabre、GAF Nomad | CAC Boomerang、GAF Jindivik、Hawk 127、更多 RAAF 改型（P2/P3） |
| 波兰 pl | 3 | 3（TS-11、M28、P.11c） | PZL P.11c、PZL TS-11 Iskra、PZL M28 Skytruck | PZL.23 Karaś、PZL.37 Łoś、PZL-130 Orlik、SW-4、W-3 Sokół、更多许可生产型（P2） |
| 捷克斯洛伐克 cs（历史） | 2 | 2（L-39C、L-29） | Aero L-39C Albatros、Aero L-29 Delfín | Avia S-199、Zlin Z-26/Z-142、Let L-410、L-39NG（P3） |
| 捷克 cz | 1 | 1（L-159） | Aero L-159 ALCA | Let L-410、L-159 更多改型、L-39NG（P2） |
| 比利时 be | 1 | 0 | 仅 A400M 联合项目参与 | 无独立整机品牌；SABCA、F-16 许可生产、Alphajet（联合项目）等（P3） |
| 卢森堡 lu | 1 | 0 | 仅 A400M 联合项目参与 | 无国产整机品牌；保留为联合项目参与国（P3/—） |

## 尚未进入国家/地区目录的航空工业国（下一批）

| 国家/地区 | 代表机型建议 | 优先级 |
|---|---|---|
| 阿根廷 | FMA IA 58 Pucará；FMA IA 63 Pampa | P2 |
| 南非 | Atlas Cheetah；Denel Rooivalk；Atlas Oryx | P2 |
| 印度尼西亚 | IPTN/CASA CN-235；PT Dirgantara N-219；N-250（取消） | P2 |
| 伊朗 | HESA IrAn-140；HESA Simorgh；Shahed 系列无人机（范围需谨慎） | P2/P3 |
| 罗马尼亚 | IAR 99 Șoim；IAR 330 Puma 许可型 | P3 |
| 南斯拉夫/塞尔维亚 | Soko J-21 Jastreb、Soko G-4 Super Galeb、UTVA Lasta | P3 |
| 挪威、丹麦、葡萄牙、奥地利、匈牙利、保加利亚等 | 多为许可生产/联合项目（F-16、Eurofighter、JAS 39 等），可先通过现有联合项目与组织说明覆盖，暂不设独立档案 | P3 |

## 结论

1. **国家目录层面**：v0.7 后 28 个国家/地区全部至少有 1 款机型；10 个新国家/地区的首批代表机型已补齐；以色列、瑞士从 0 变为 2。
2. **代表家族层面**：美国 P1 图标缺口（A-10、F-117、F-111、B-25、P-38、F-5、AV-8B、A-4）已补齐；英国、法国、德国、意大利、瑞典、日本补齐了各自经典/现代代表家族；苏联/俄罗斯在 v0.6 后保持最完整的历史谱系。
3. **尚未“完整”的部分**：上面每行的“仍缺”列以及“尚未进入目录的航空工业国”表；这些属于 P2/P3 的细化改型和中小国家补遗，不再影响“主要国家均有代表档案”的结论。
4. 后续若继续扩充，建议顺序：① 阿根廷/南非/印度尼西亚/伊朗等 P2 国家；② MiG 细分改型、Tu-142、Su-24MR、Mi-10/Mi-12、An-30/An-38、Be-10/A-40、M-50/M-52 等 P2；③ 更多试验型与一次性改型（P3）。
