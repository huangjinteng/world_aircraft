# 世界飞机大全 · World Aircraft Atlas

一个用 **TypeScript + React SPA** 构建的世界飞机技术档案站。按机型类别、国家/地区、制造商/设计局检索，也可全局浏览；每架飞机都围绕可追溯的公开资料整理，包含乘员与载客、性能与飞行包线、动力、飞控、起落架、武器、图集/图纸和完整型号沿革。

站点是纯静态构建产物：**没有数据库、Redis、运行时后端或外部图片热链**。数据是版本库里的 JSON 与本地媒体文件，在构建前由 Zod 校验并生成浏览器即可使用的静态数据。

> 当前收录：**374 款机型 / 275 个型号家族 / 9 个类别 / 107 种武器 / 989 张本地图片**，时间跨度从 1930 年代到 2020 年代。每架飞机都有独立档案与家族迭代时间线，图片全部本地化。

## 预览

![首页：世界飞机技术档案](docs/screenshots/home.jpg)

![安东诺夫设计局页面](docs/screenshots/antonov.jpg)

![米高扬-格列维奇设计局：21 款已建档机型](docs/screenshots/mig.jpg)

![米格-25 / 米格-31 家族时间线](docs/screenshots/mig-family.jpg)

![歼轰-7A“飞豹”档案页](docs/screenshots/jh-7a.jpg)

![歼轰-7“飞豹”家族时间线](docs/screenshots/jh-7-family.jpg)

![波音 737 家族：15 个已建档型号的时间线](docs/screenshots/family-737.jpg)

![B-17G 档案页](docs/screenshots/b-17g.jpg)

![飞行包线与公开数据示例](docs/screenshots/envelope.jpg)

## 功能

- **机型图鉴**：全文搜索 + 类别、国家/地区、制造商/设计局、状态、首飞年代组合筛选；筛选条件同步到 URL。
- **别名检索**：搜索“臭鼬”可定位洛马臭鼬工厂的作品，搜索“图波列夫”可进入图波列夫远程航空谱系；支持中英文名称、别名、厂商、国家和武器名。
- **技术档案**：性能与飞行包线、乘员/载客/兵员/货物载荷、动力装置、飞控、起落架布局、武器（载弹量、挂点/弹舱、对空/对地/反舰导弹）、图集与图纸、来源与核验日期。
- **型号迭代**：一个具体改型一条档案；家族时间线完整列出原型、试验型、量产型、出口型和未采用的计划，已建档型号可直接打开。
- **中国机型与完整谱系**：歼-20/20A/20S、歼-35/35A、歼-10/10A/10B/10C/10S/10CE/10CY、歼-11/11A/11B/11BS/11BG/11D、歼-15/15D/15T/15DT、歼-16/16D、运-20/20A/20B、运油-20A/20B、空警-500/600/3000、直-10/20、C909/C919、教-10、攻击-11 等；这些型号都在对应家族时间线中可跳转。
- **中国历史与支援机型补全**：歼-5、歼-6C、强-5E、歼轰-7/7A“飞豹”、JF-17 Block 3“枭龙”、运-8C、运-9、直-8G、直-9、直-19、教练-9G“山鹰”、AG600M“鲲龙”、彩虹-5；每个型号都有完整家族时间线。
- **国际谱系补全**：波音 737（15 个已建档型号，覆盖 Original/Classic/NG/MAX）、747（8 个）、侧卫家族（苏-27/歼-11/歼-15/歼-16）、C-130、B-52、F-15、F-16 等，以及 C-5A/B/M、B-17G、B-29A、B-36H、B-47E、B-58A、B-1A、B-2A Block 30、B-21A、Tu-16K、Tu-95MS。
- **安东诺夫谱系**：An-2、An-8、An-10、An-12、An-14、An-22、An-24、An-26、An-28、An-32、An-70、An-72、An-74、An-124、An-140、An-148、An-225 共 17 款已建档，覆盖从 1947 年 An-2 到 1988 年 An-225 的苏联/乌克兰运输机发展线。
- **米高扬完整谱系**：MiG-1、MiG-3、MiG-9、MiG-15、MiG-15bis、MiG-15UTI、MiG-17F、MiG-19S、MiG-21F-13、MiG-21MF、MiG-21bis、MiG-23MLD、MiG-23BN、MiG-27K、MiG-25P、MiG-25RB、MiG-31BM、MiG-29A、MiG-29K、MiG-29SMT、MiG-35，覆盖 9 个主要家族；时间线另列 MiG-17PF、MiG-21PFM、MiG-31K 等未单列改型。
- **前苏联/俄罗斯设计局系统补录（v0.6）**：苏霍伊 Su-7B、Su-15TM、Su-17M4、Su-24M、Su-25、Su-27S/UB、Su-30MKI/SM、Su-33、Su-34、Su-35S、Su-47、Su-57；图波列夫 Tu-2/4/16/22/22M3/95/104/114/128/134/144/154/160/214；雅科夫列夫 Yak-1/3/9/15/28P/38/40/42/52/130/141；伊留申 Il-2/4/10/18/28/38/62/76/78/96/114；别里耶夫 Be-6/Be-12/Be-200、A-50；米亚西舍夫 M-4/3M/VM-T/M-55；米尔 Mi-2/4/6/8/14/17/24/26/28/35M；卡莫夫 Ka-25/26/27/31/32/50/52/226；拉沃契金 LaGG-3/La-5/La-7/La-9；彼得利亚科夫 Pe-2/3/8；波利卡尔波夫 I-15/I-153/I-16/Po-2；里苏诺夫 Li-2；安东诺夫 17 款。v0.6 单轮新增 64 款机型、53 个家族、3 个组织（别里耶夫、米亚西舍夫、里苏诺夫）与 3 种武器（R-4、R-8、FAB-50）。
- **国家/地区维度补全（v0.7）**：新增印度、韩国、巴西、加拿大、澳大利亚、波兰、捷克斯洛伐克、捷克、荷兰、芬兰 10 个国家/地区；补齐美国 A-10C、F-117A、F-111F、B-25J、P-38L、F-5E、AV-8B、A-4E，英国 Lancaster、Mosquito、Canberra、Lightning、Tornado GR4，法国 Mirage IIIE、Mirage F1C、Super Étendard、Caravelle，德国 Bf 110G-4、Ju 88A-4、Me 163B，意大利 C.202、G.91、MB-339，西班牙 C-295、C-101，瑞典 J 35F、J 29F、Saab 105，瑞士 PC-21、PC-12，荷兰 F27、F28，芬兰 VL Myrsky、Vinka，日本 F-2A、F-15J、T-4、P-1、C-2，韩国 FA-50、KF-21、Surion，印度 Tejas、Dhruv，以色列 Kfir、Lavi，土耳其 KAAN、T-129，巴西 E190、Super Tucano、KC-390，加拿大 CF-105、CRJ700、Twin Otter，澳大利亚 CA-27 Sabre、Nomad，捷克斯洛伐克 L-39C、L-29，捷克 L-159，波兰 TS-11、M28、P.11c，乌克兰 An-178、苏联 An-71 等共 64 款；v0.7 新增 62 个家族、24 个组织、9 种武器。详见 [国家/地区覆盖审计](research/country-coverage-audit.md)。
- **全球覆盖**：萨博 JAS 39C/JA 37、达索 Mirage 2000-5、霍克 Hurricane Mk IIC、BAe Harrier GR.9、阿芙罗 Vulcan B.2、格罗斯特 Meteor F.8、福克-沃尔夫 Fw 190A-8；[全球覆盖审计](research/coverage-audit.md) 按机构列出已覆盖家族和下一批优先缺口。
- **年代纵深**：覆盖 1930–2020 年代。1930 年代包括 Bf 109E-3、I-16 Type 24、He 111H-6、Ju 52/3m、Ju 87B-2、DC-3；其后有 MiG-15/21、F-4E、F-14A、F-15A/C、F-16A、F/A-18A、F-104G、C-141B、707/727/757/767、L-1011、DC-10、Tu-154 等历史机型。
- **可追溯性**：关键数值逐项关联来源；数值带 “官方 / 公开报道 / 估算 / 推算” 口径，差异与争议写在 `note` 中。
- **飞行包线三态**：`公开包线`（逐点录入并附来源）、`参考示意`（由最大速度、巡航速度和升限生成的参考区域，明确标注不可用于飞行）、`暂无数据`（不绘制，也不编造）。
- **本地媒体**：高清照片、三视图、图纸全部下载到 `public/media/`，逐张显示作者、许可与原始文件页面；图集灯箱支持键盘左右切换。
- **纯静态、无运行时依赖**：构建产物可部署到任何静态托管；页面不会请求数据库或自建 API。

## 技术栈

- React 19 + React Router + Vite 8 + TypeScript（strict）
- Tailwind CSS v4，自建设计令牌与“航空技术档案 / 蓝图”视觉系统
- Zod 数据模型 + 构建前校验
- Vitest（数据/搜索/包线单元测试）、Playwright（关键浏览路径）
- 本地字体（Barlow Condensed / IBM Plex Sans / IBM Plex Mono），无外部字体 CDN

## 快速开始

要求 Node.js 22+、pnpm 12+。

```bash
pnpm install
pnpm dev          # 校验数据、生成本地索引并启动开发服务器
pnpm build        # 校验 + 类型检查 + 生成静态站点
pnpm preview      # 预览 dist
```

常用数据命令：

```bash
pnpm data:validate            # 校验全部 JSON、引用关系与本地媒体
pnpm data:validate --strict   # 把警告也当作失败
pnpm data:prepare             # 校验并生成 src/generated 下的数据
pnpm data:new <id>            # 新建机型/家族草稿
pnpm data:export-csv          # 导出 exports/aircraft.csv
pnpm media:download           # 根据 media.sourceUrl 下载本地图片（支持 --force）
pnpm test                     # 数据校验 + Vitest
pnpm test:e2e                 # 构建 + Playwright（使用本机 Chrome）
```

## 目录

```text
data/
  aircraft/            一机一 JSON
  families/            型号家族与完整迭代时间线
  taxonomy/            categories / countries / organizations / weapons
docs/
  DATA_GUIDE.md        字段、来源、创建与发布规则
  SOURCES.md           数据来源与图片许可说明
public/media/aircraft/ 本地图片与图纸
research/              检索与人工复核记录（不进入站点）
scripts/               校验、索引生成、媒体下载、CSV 导出、脚手架
src/
  components/          页面组件与 UI
  lib/                 schema、检索、单位换算、包线模型、数据访问
  pages/               首页、图鉴、机型详情、类别/国家/组织/家族、方法
  generated/           构建生成，不手改
e2e/                   Playwright 端到端测试
```

## 数据模型

唯一事实源在 `data/`，结构由 [src/lib/schema.ts](src/lib/schema.ts) 定义：

- **Aircraft**：一个具体型号/改型。必填字段包括类别、原产国家/地区、组织、状态、首飞、定位摘要、概述、乘员/载客、尺寸、重量、性能、飞行包线、动力、飞控、起落架、来源；战斗机与轰炸机还必须有 `armament`。
- **Family**：一个型号家族的 `timeline`，条目可链接到完整档案（`aircraftId`）；已建档的每一个型号都必须在所属家族时间线中出现。
- **Organization**：制造商/设计局/部门/联合体，支持 `parentId` 与别名。例如 `lockheed-martin-skunk-works` 的父组织是 `lockheed-martin`；按父组织筛选时默认包含下属部门。
- **Weapon**：统一的武器目录；机型里的 `weaponId` 只引用目录，`roles` 标注该机使用它的任务用途（对空、对地、反舰、对陆、反辐射等），并区分集成状态。

更多字段说明、数量口径和创建流程见 [docs/DATA_GUIDE.md](docs/DATA_GUIDE.md)。

## 检索与筛选

- 检索索引在构建时生成，运行时完全在浏览器内完成。
- 检索字段带权重：型号名称、别名、组织/部门、国家/地区、武器、类别、标签、摘要与 ID。
- 中文按子串/字符匹配，并支持去掉连字符后的英文型号（如 `J-20` 与 `j20`）。
- 全部筛选写入 URL（`q`、`cat`、`country`、`org`、`status`、`decade`、`sort`），链接可分享。
- URL 变化不重置筛选状态；浏览器前进/后退可回到之前的筛选路径。

## 数据、来源与版权

- 数值优先采用官方或权威来源，并用第二来源交叉核对；维基百科用于线索、规格汇总和交叉验证。
- 每个数值都有源 ID；估算、推算和争议都在页面上直接标明。
- 图片只使用 Wikimedia Commons 上可再利用的文件；逐张保留作者、许可、原始文件页面与许可链接，全部存放在本地。
- 详细方法和免责声明见站内“数据方法”页与 [docs/SOURCES.md](docs/SOURCES.md)。

## 部署

`pnpm build` 后把 `dist/` 部署到任意静态托管即可。站点使用 `BrowserRouter`，因此需要配置 SPA fallback（所有未知路径回退到 `index.html`）：

- Nginx：`try_files $uri $uri/ /index.html;`
- Netlify：添加 `_redirects` 规则 `/* /index.html 200`
- GitHub Pages：把 `index.html` 复制为 `404.html`（并使用自定义 404 或 hash 方案）

### 当前托管说明

本仓库只负责生成静态文件，不包含服务器代码。本地验证可运行 `pnpm preview`。

## 已知限制

- “估算”字段不是厂家或官方精确规格；飞行包线参考示意不能用于真实飞行、训练或作战。
- 现代军机的部分性能、武器集成和飞控细节不公开，档案中以公开资料与显式标注为准。
- 部分改型仅存在于家族时间线中，尚无完整独立档案。
- 标题、摘要与数据内容以中文为主，保留英文型号名便于检索。
- 站点为静态构建；修改 JSON 后需要重新校验和构建才会生效（不需要数据库迁移）。

## 数据更新流程

1. 编辑 `data/aircraft/<id>.json`，或运行 `pnpm data:new <id>` 创建草稿。
2. 在 `data/families/` 中创建/更新家族时间线；为战斗机/轰炸机填写 `armament`，必要时在 `data/taxonomy/weapons.json` 中补充武器。
3. 将本地图片放入 `public/media/aircraft/<id>/`，在 `media` 中登记作者、许可、来源；也可先写 `sourceUrl`，再运行 `pnpm media:download`。
4. 运行 `pnpm data:validate --strict`，然后 `pnpm build`。

## 许可与引用

本仓库中的原创代码、界面与中文整理文字由项目维护者编写。引用的第三方文字、图片、商标、军机与民航产品名称归各自权利人所有；站内保留每张图片的许可与署名。项目不构成对任何飞机产品的官方背书或适航/作战建议。
