import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Image as ImageIcon,
  Layers,
  Scale,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { HeroBand } from "../components/HeroBand";
import { SectionHeading } from "../components/ui";
import {
  aircraftIndex,
  families,
  SOURCE_TYPE_LABELS,
} from "../lib/catalog";
import { usePageTitle } from "../lib/usePageTitle";

const METHOD_CARDS = [
  {
    icon: BookOpen,
    title: "来源优先，而不是填满字段",
    body: "关键规格优先采用制造商、军方、NASA、民航主管部门等官方或权威资料，并用第二来源交叉核对；维基百科与 Wikimedia Commons 主要用于线索、图像和交叉验证。没有可靠公开数据时，宁可留空或标注估算，也不补造数字。",
  },
  {
    icon: Scale,
    title: "每个数字都带口径",
    body: "数值分为官方、公开报道、估算和推算四类。来源之间差异较大时，记录一个主值并在 note 中写出差异；战斗机的载弹量还会区分内部弹舱、外部挂点和任务构型。",
  },
  {
    icon: Layers,
    title: "一个型号，一个改型",
    body: "档案以具体型号为粒度，例如歼-20A、歼-20S 和 F-35B 各自独立；同一家族的谱系放在时间线中，覆盖原型、量产型、改进型、取消的计划和试验平台。",
  },
  {
    icon: ImageIcon,
    title: "图片本地化并逐张署名",
    body: "所有展示图片都已下载到本地，不热链外部图片。每张图保留作者、许可、原始文件页面与许可链接；图集中可以逐张查看，后期重新部署也不会因为图床失效而丢图。",
  },
];

const IMAGE_POLICY = [
  "图片选用 Wikimedia Commons 上允许再利用的图像，逐张记录作者与许可；图集与灯箱内都可以打开原始文件页面。",
  "原图在本地按展示尺寸生成高质量静态资源，页面通过响应式尺寸加载；不把图片请求发送到第三方图床。",
  "三视图、剖视图、蓝图等图纸与普通照片一样核验来源与许可，并在图集中单独标注类型；无法确认来源的图纸不会被当作官方资料使用。",
  "如果需要替换或新增图片，将文件放入 public/media/aircraft/<机型ID>/，在机型 JSON 的 media 字段中登记作者、许可、来源和替代文本，再运行校验。",
];

function CodeBlock({ children }: { children: string }) {
  return (
    <pre className="overflow-x-auto border border-line bg-ink p-4 font-mono text-[12px] leading-6 text-paper/80">
      <code>{children}</code>
    </pre>
  );
}

export function MethodPage() {
  usePageTitle("数据与版权方法");
  const imageCount = aircraftIndex.reduce((total, entry) => total + entry.imageCount, 0);
  const sourceCount =
    aircraftIndex.reduce((total, entry) => total + entry.sourceCount, 0) +
    families.reduce((total, family) => total + family.sources.length, 0);
  const estimatedFields = aircraftIndex.filter(
    (entry) => entry.status === "testing" || entry.status === "prototype",
  ).length;

  return (
    <div>
      <HeroBand
        crumbs={[{ label: "首页", to: "/" }, { label: "数据与版权方法" }]}
        kicker="Method & provenance"
        title="数据与版权方法"
        titleEn="How the archive is built"
        description="这个站点不是从某个数据库导出的“标准答案”，而是一份持续维护的公开资料汇编。我们把来源、口径、不确定性、图片许可和型号迭代放在与技术参数同等重要的位置。"
        meta={
          <div className="flex flex-wrap gap-x-9 gap-y-4">
            <div>
              <p className="tech-label text-[9px] text-ice/45">已建档机型</p>
              <p className="mt-1 font-display text-4xl font-semibold leading-none text-paper">
                {aircraftIndex.length}
              </p>
            </div>
            <div>
              <p className="tech-label text-[9px] text-ice/45">型号家族</p>
              <p className="mt-1 font-display text-4xl font-semibold leading-none text-paper">
                {families.length}
              </p>
            </div>
            <div>
              <p className="tech-label text-[9px] text-ice/45">本地图片</p>
              <p className="mt-1 font-display text-4xl font-semibold leading-none text-paper">
                {imageCount}
              </p>
            </div>
            <div>
              <p className="tech-label text-[9px] text-ice/45">来源条目</p>
              <p className="mt-1 font-display text-4xl font-semibold leading-none text-paper">
                {sourceCount}
              </p>
            </div>
          </div>
        }
        actions={
          <Link to="/browse" className="btn btn-primary bg-paper-light text-navy hover:bg-orange">
            带着方法去看图鉴
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        }
      />

      <div className="site-frame space-y-16 py-12 sm:py-16">
        <section>
          <SectionHeading
            index="01"
            kicker="Principles"
            title="四条工作原则"
          />
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {METHOD_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <article key={card.title} className="border border-line bg-paper-light/50 p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center border border-line text-orange">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-bold">{card.title}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-ink-soft">{card.body}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section>
          <SectionHeading
            index="02"
            kicker="Evidence"
            title="来源与数值口径"
            description="每个机型文件内部维护自己的来源列表（s1、s2……），每个数值、乘员数据、技术段落和图集都能回到这些来源。家族沿革使用独立来源列表。"
          />
          <div className="mt-7 grid gap-4 lg:grid-cols-2">
            <div className="border border-line bg-paper-light/50 p-5 sm:p-6">
              <p className="tech-label text-[10px] text-ink-faint">Source types</p>
              <dl className="mt-4 divide-y divide-line">
                {Object.entries(SOURCE_TYPE_LABELS).map(([key, label]) => (
                  <div key={key} className="grid grid-cols-[8rem_minmax(0,1fr)] gap-4 py-3 text-sm">
                    <dt className="font-medium text-ink">{label}</dt>
                    <dd className="text-xs leading-6 text-ink-soft">
                      {key === "official" && "制造商、军方、NASA、适航当局等官方或半官方资料。"}
                      {key === "wikipedia" && "用于背景线索、规格汇总、型号列表与交叉核对，关键数据尽量寻找第二来源。"}
                      {key === "commons" && "图片、三视图与图纸的来源；逐张记录作者与许可。"}
                      {key === "news" && "用于 2025–2026 年新型号状态、首飞、服役与交付等时效信息。"}
                      {key === "reference" && "专业媒体、行业数据库、学术或技术参考资料。"}
                      {key === "other" && "其他可追溯来源。"}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="border border-line bg-paper-light/50 p-5 sm:p-6">
              <p className="tech-label text-[10px] text-ink-faint">Basis labels</p>
              <dl className="mt-4 grid gap-4">
                {[
                  ["official", "官方", "来自制造商、军方或政府的正式规格、情况说明或新闻稿。"],
                  ["reported", "公开报道", "来自可靠公开资料或维基百科汇总的数值，通常与官方口径一致但不一定由官方直接发布。"],
                  ["estimated", "估算", "没有官方或可靠精确值时，依据同系列、同类机型或公开分析给出的量级；页面上会显示估算标记。"],
                  ["calculated", "推算", "由已记录参数换算或推导得出，例如由 Mach 数换算速度；note 中会尽量写明依据。"],
                ].map(([key, label, text]) => (
                  <div key={key} className="grid grid-cols-[6rem_minmax(0,1fr)] gap-4">
                    <dt>
                      <span className="inline-flex border border-line bg-paper-light px-2 py-0.5 text-[11px] text-ink-soft">
                        {label}
                      </span>
                    </dt>
                    <dd className="text-xs leading-6 text-ink-soft">{text}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 border-t border-line pt-4 text-xs leading-6 text-ink-faint">
                当前已收录 {estimatedFields} 个处于试飞/原型状态的型号；估算字段并不等于“已证实”。
              </p>
            </div>
          </div>
        </section>

        <section>
          <SectionHeading
            index="03"
            kicker="Flight envelope"
            title="飞行包线的三种状态"
            description="真实的飞行包线需要具体测试条件、重量、挂载与飞行限制，公开资料往往不完整。因此页面严格区分以下三种状态。"
          />
          <div className="mt-7 grid gap-4 lg:grid-cols-3">
            {[
              {
                badge: "公开包线",
                tone: "border-emerald-700/40 bg-emerald-700/10 text-emerald-800",
                text: "从公开资料逐点录入的速度—高度曲线。每条曲线都有来源；不同测试条件造成的差异会保留在备注中。",
              },
              {
                badge: "参考示意",
                tone: "border-orange/40 bg-orange/10 text-orange-dark",
                text: "没有可用的公开曲线时，程序按已核验的最大速度、巡航速度和升限生成参考区域。它只展示性能量级，不代表真实飞行限制，不能用于飞行或训练。",
              },
              {
                badge: "暂无数据",
                tone: "border-line-strong bg-paper-deep/70 text-ink-soft",
                text: "连生成参考图所需的基本参数也不完整时，页面不会绘制曲线，而是明确显示暂无数据。",
              },
            ].map((item) => (
              <article key={item.badge} className="border border-line bg-paper-light/50 p-5">
                <span className={`inline-flex border px-2 py-0.5 text-[11px] ${item.tone}`}>
                  {item.badge}
                </span>
                <p className="mt-4 text-sm leading-7 text-ink-soft">{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading
            index="04"
            kicker="Capacity & lineage"
            title="乘员、载荷与迭代信息"
          />
          <div className="mt-7 grid gap-4 lg:grid-cols-2">
            <div className="border border-line bg-paper-light/50 p-5 sm:p-6">
              <p className="tech-label text-[10px] text-ink-faint">Crew & payload</p>
              <div className="mt-4 space-y-4 text-sm leading-7 text-ink-soft">
                <p>
                  每条机型档案都有乘员数据；无人机或无人航天器写为 0，并说明无人属性。客机采用“典型布局 / 最大座位”两个口径，运输机另列兵员与货舱载荷；战斗机、轰炸机与武装直升机使用“最大载弹量 + 挂点/弹舱 + 武器清单”。
                </p>
                <p>
                  武器按对空、对地、反舰、对陆打击、反辐射等用途归类，并标注“已集成 / 已试验 / 计划中 / 未证实”。挂载能力、武器数量与集成状态都引用公开来源；无法确认的传闻不会被写成确定能力。
                </p>
              </div>
            </div>

            <div className="border border-line bg-paper-light/50 p-5 sm:p-6">
              <p className="tech-label text-[10px] text-ink-faint">Lineage</p>
              <div className="mt-4 space-y-4 text-sm leading-7 text-ink-soft">
                <p>
                  家族时间线不仅覆盖有独立档案的型号，也尽量纳入原型机、验证机、出口型、取消的计划和试验平台。例如歼-20 家族包含歼-20、歼-20A、歼-20S，以及更早的 J-XX 与原型机；运-20 家族包含运输型、加油型与以运-20B 为平台的预警机。
                </p>
                <p>
                  部分改型只有公开报道、没有完整档案，时间线中会保留它们但不作为独立机型卡片展示。这让“迭代关系”可见，同时避免把未经核实的型号包装成完整条目。
                </p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <SectionHeading index="05" kicker="Media & licensing" title="图片、图纸与许可" />
          <div className="mt-7 grid gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
            <ul className="grid gap-4">
              {IMAGE_POLICY.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border border-line bg-paper-light/50 p-4 text-sm leading-7 text-ink-soft"
                >
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-orange" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <aside className="blueprint-grid border border-ice/15 p-5 text-paper">
              <ShieldCheck className="size-5 text-orange" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-bold">版权说明</h3>
              <p className="mt-3 text-xs leading-6 text-paper/60">
                本站的文字概述、结构化数据与原创界面由项目维护者整理；引用的图片、文章来源与商标归各自权利人所有。每张图片的许可与署名均可在图集和灯箱中查看。
              </p>
              <p className="mt-3 text-xs leading-6 text-paper/45">
                如权利人认为某张图片的使用需要调整，请按图中来源信息联系项目维护者进行替换或移除。
              </p>
            </aside>
          </div>
        </section>

        <section>
          <SectionHeading
            index="06"
            kicker="Maintenance"
            title="如何扩展与维护"
            description="数据存放在 data/ 目录，机型是一机一 JSON，家族、分类、国家、组织与武器是独立目录。没有数据库，也没有需要常驻的后端。"
          />
          <div className="mt-7 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div>
              <CodeBlock>{`# 校验数据 + 生成运行所需索引
pnpm data:validate
pnpm data:prepare

# 本地开发 / 生产构建
pnpm dev
pnpm build`}</CodeBlock>
              <p className="mt-3 text-xs leading-6 text-ink-faint">
                结构规则由 src/lib/schema.ts 的 Zod 定义；任何字段、引用或本地媒体文件缺失都会在校验阶段暴露。详细流程见项目文档 docs/DATA_GUIDE.md。
              </p>
            </div>
            <div className="space-y-3 border border-line bg-paper-light/50 p-5 text-sm leading-7 text-ink-soft">
              <div className="flex items-center gap-2">
                <Terminal className="size-4 text-orange" aria-hidden="true" />
                <span className="font-semibold text-ink">扩展路径</span>
              </div>
              <p>新增机型：新建 data/aircraft/&lt;id&gt;.json → 在家族时间线中追加或新建家族 → 加入本地图片 → 校验。</p>
              <p>新增类别/国家/组织：编辑 data/taxonomy 下对应的 JSON；引用只使用稳定 ID，页面会自动更新导航与筛选。</p>
              <p>新增武器：先在 weapons.json 中登记，再在机型的 armament.weapons 中用 weaponId 引用；UI 会按角色自动分组。</p>
            </div>
          </div>
        </section>

        <section>
          <div className="border border-orange/40 bg-orange/5 p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <span className="grid size-11 shrink-0 place-items-center border border-orange/40 text-orange">
                <AlertTriangle className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="tech-label text-[10px] text-orange-dark">Important</p>
                <h2 className="mt-2 text-2xl font-bold">免责声明</h2>
                <p className="mt-3 max-w-4xl text-sm leading-7 text-ink-soft">
                  本站是公开资料汇编，不是飞行手册、维护文件或作战条令。规格可能随型号批次、测试条件、挂载与软件状态而变化；估算值和参考包线尤其不应被用于真实飞行、训练、工程决策或作战。对因使用本站信息造成的任何直接或间接损失，项目维护者不承担责任。
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
