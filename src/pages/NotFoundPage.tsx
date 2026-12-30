import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { CategoryGlyph } from "../components/CategoryGlyph";
import { usePageTitle } from "../lib/usePageTitle";

export function NotFoundPage() {
  usePageTitle("页面未找到");
  return (
    <div className="site-frame py-20 sm:py-28">
      <div className="blueprint-grid relative mx-auto max-w-4xl overflow-hidden border border-ice/15 p-8 text-paper sm:p-14">
        <div className="flex items-center gap-4">
          <CategoryGlyph icon="fighter" className="size-16 text-ice/70" />
          <div>
            <p className="tech-label text-[10px] text-ice/50">Error / 404</p>
            <h1 className="mt-2 text-4xl font-black tracking-tight sm:text-6xl">档案未找到</h1>
          </div>
        </div>
        <p className="mt-6 max-w-xl text-sm leading-7 text-paper/60">
          这条航线没有对应页面。可能是机型 ID 已变更、地址输入有误，或该档案还没有发布。
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/browse" className="btn btn-primary bg-paper-light text-navy hover:bg-orange">
            浏览全部机型
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link to="/" className="btn btn-on-dark">
            回到首页
          </Link>
        </div>
      </div>
    </div>
  );
}
