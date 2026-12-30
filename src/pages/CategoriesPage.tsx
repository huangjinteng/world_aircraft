import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { CategoryGlyph } from "../components/CategoryGlyph";
import { HeroBand } from "../components/HeroBand";
import { categories, getCategoryCount } from "../lib/catalog";
import { usePageTitle } from "../lib/usePageTitle";

export function CategoriesPage() {
  usePageTitle("按类别浏览");
  const categoryCount = categories.length;
  const entryCount = categories.reduce((total, category) => total + getCategoryCount(category.id), 0);

  return (
    <div>
      <HeroBand
        crumbs={[{ label: "首页", to: "/" }, { label: "分类" }]}
        kicker="Categories"
        title="按飞机种类进入"
        titleEn="Browse by category"
        description="九条主线覆盖客机、战斗机、军用运输机、轰炸机、直升机、特种任务机、教练机、航天飞机与无人机。每个类别都保留独立的档案列表与统计。"
        meta={
          <div className="flex flex-wrap gap-x-9 gap-y-4">
            <div>
              <p className="tech-label text-[9px] text-ice/45">类别</p>
              <p className="mt-1 font-display text-4xl font-semibold leading-none text-paper">
                {categoryCount}
              </p>
            </div>
            <div>
              <p className="tech-label text-[9px] text-ice/45">已建档机型</p>
              <p className="mt-1 font-display text-4xl font-semibold leading-none text-paper">
                {entryCount}
              </p>
            </div>
          </div>
        }
        actions={
          <Link to="/browse" className="btn btn-primary bg-paper-light text-navy hover:bg-orange">
            打开完整图鉴
          </Link>
        }
      />

      <div className="site-frame py-12 sm:py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const count = getCategoryCount(category.id);
            return (
              <Link
                key={category.id}
                to={`/category/${category.slug}`}
                className="group relative flex min-h-[19rem] flex-col border border-line bg-paper-light/55 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-paper-light sm:p-6"
              >
                <div className="flex items-start justify-between">
                  <CategoryGlyph
                    icon={category.icon}
                    className="size-16 text-ink-soft transition-colors group-hover:text-orange-dark"
                  />
                  <span className="font-mono text-xs tracking-widest text-ink-faint">
                    {String(category.order).padStart(2, "0")}
                  </span>
                </div>
                <div className="mt-6">
                  <h2 className="text-2xl font-bold leading-tight transition-colors group-hover:text-orange-dark">
                    {category.name.zh}
                  </h2>
                  <p className="mt-1 font-display text-sm uppercase tracking-wide text-ink-faint">
                    {category.name.en}
                  </p>
                </div>
                <p className="mt-3 text-sm leading-6 text-ink-soft">{category.tagline}</p>
                <p className="mt-2 line-clamp-2 text-xs leading-5 text-ink-faint">
                  {category.description}
                </p>
                <div className="mt-auto flex items-center justify-between border-t border-line pt-4 text-xs text-ink-soft">
                  <span className="font-mono">{count} 款档案</span>
                  <ArrowUpRight
                    className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
