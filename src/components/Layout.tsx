import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, Search, X } from "lucide-react";
import { BrandMark } from "./CategoryGlyph";
import { categories } from "../lib/catalog";

const NAV_ITEMS = [
  { to: "/", label: "首页", end: true },
  { to: "/browse", label: "机型图鉴", end: false },
  { to: "/categories", label: "分类", end: false },
  { to: "/manufacturers", label: "制造商", end: false },
  { to: "/method", label: "数据方法", end: false },
];

function scrollToTopOrHash(hash: string) {
  if (hash) {
    const element = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
  }
  window.scrollTo({ top: 0, left: 0 });
}

export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => scrollToTopOrHash(hash));
    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
}

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    [
      "relative py-2 text-sm font-medium tracking-wide transition-colors",
      "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-orange after:transition-transform hover:text-paper",
      isActive
        ? "text-paper after:scale-x-100"
        : "text-paper/62 hover:after:scale-x-100",
    ].join(" ");

  return (
    <header className="sticky top-0 z-50 border-b border-ice/15 bg-navy text-paper shadow-[0_10px_30px_-24px_rgba(0,0,0,0.8)]">
      <div className="h-[3px] bg-orange" />
      <div className="site-frame flex h-16 items-center justify-between gap-6">
        <Link
          to="/"
          className="group flex min-w-0 items-center gap-3"
          aria-label="世界飞机大全首页"
        >
          <span className="grid size-10 shrink-0 place-items-center border border-ice/25 bg-navy-deep/60 text-paper transition-colors group-hover:border-orange/80">
            <BrandMark className="size-7" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[17px] font-bold leading-tight tracking-wide">
              世界飞机大全
            </span>
            <span className="tech-label mt-1 block text-[9px] text-ice/60">
              World Aircraft Atlas
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="主导航">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/browse"
            className="group inline-flex items-center gap-2 border border-ice/25 px-3 py-2 text-xs font-semibold tracking-wider text-paper/80 transition-colors hover:border-orange hover:text-paper"
          >
            <Search className="size-3.5" aria-hidden="true" />
            检索全部机型
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center border border-ice/25 text-paper lg:hidden"
          aria-label={mobileOpen ? "关闭菜单" : "打开菜单"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {mobileOpen ? (
        <div id="mobile-menu" className="border-t border-ice/15 bg-navy-deep lg:hidden">
          <nav className="site-frame grid gap-1 py-4" aria-label="移动端主导航">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center justify-between border-b border-ice/10 px-1 py-3 text-base ${
                    isActive ? "text-paper" : "text-paper/68"
                  }`
                }
              >
                {item.label}
                <span className="tech-label text-ice/40">↗</span>
              </NavLink>
            ))}
            <Link
              to="/browse"
              className="btn btn-on-dark mt-3 w-full"
              onClick={() => setMobileOpen(false)}
            >
              <Search className="size-4" aria-hidden="true" />
              检索全部机型
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function Footer() {
  return (
    <footer className="blueprint-grid mt-20 border-t border-ice/15 text-paper">
      <div className="site-frame py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center border border-ice/25 text-paper">
                <BrandMark className="size-7" />
              </span>
              <div>
                <p className="text-xl font-bold leading-none">世界飞机大全</p>
                <p className="tech-label mt-2 text-[9px] text-ice/55">World Aircraft Atlas</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-7 text-paper/62">
              按机型归档的世界飞机技术资料库。乘员、性能、飞行包线、动力、飞控、起落架、武器与型号沿革，全部围绕可追溯的公开来源整理。
            </p>
            <p className="tech-label mt-6 text-ice/40">Editorial archive / static build</p>
          </div>

          <div>
            <p className="tech-label text-ice/45">Browse</p>
            <ul className="mt-4 grid gap-3 text-sm text-paper/72">
              <li>
                <Link to="/browse" className="transition-colors hover:text-orange">
                  全部机型
                </Link>
              </li>
              <li>
                <Link to="/categories" className="transition-colors hover:text-orange">
                  按类别浏览
                </Link>
              </li>
              <li>
                <Link to="/manufacturers" className="transition-colors hover:text-orange">
                  制造商与设计局
                </Link>
              </li>
              <li>
                <Link to="/method" className="transition-colors hover:text-orange">
                  数据与版权方法
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="tech-label text-ice/45">Categories</p>
            <ul className="mt-4 grid gap-3 text-sm text-paper/72">
              {categories.slice(0, 5).map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/category/${category.slug}`}
                    className="transition-colors hover:text-orange"
                  >
                    {category.name.zh}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="tech-label text-ice/45">More categories</p>
            <ul className="mt-4 grid gap-3 text-sm text-paper/72">
              {categories.slice(5).map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/category/${category.slug}`}
                    className="transition-colors hover:text-orange"
                  >
                    {category.name.zh}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-ice/15 pt-5 text-xs leading-6 text-paper/48 md:flex-row md:items-start md:justify-between">
          <p className="max-w-3xl">
            本站为公开资料汇编，不保证数据的完整性与实时性；估算数据均在图文中标注。飞行包线参考图不可用于真实飞行、训练或作战用途。
          </p>
          <p className="shrink-0 font-mono text-[11px] text-ice/50">
            REACT + TYPESCRIPT · LOCAL DATA
          </p>
        </div>
      </div>
    </footer>
  );
}

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main-content" className="skip-link">
        跳到主要内容
      </a>
      <Header />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
