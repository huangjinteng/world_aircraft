import type { ReactNode } from "react";
import { CategoryGlyph } from "./CategoryGlyph";
import { Breadcrumbs, type Crumb } from "./ui";

export function HeroBand({
  crumbs,
  kicker,
  title,
  titleEn,
  description,
  glyph,
  meta,
  actions,
}: {
  crumbs?: Crumb[];
  kicker: string;
  title: string;
  titleEn?: string;
  description?: ReactNode;
  glyph?: string;
  meta?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <section className="blueprint-grid relative isolate overflow-hidden text-paper">
      <div
        className="pointer-events-none absolute -right-32 top-0 h-[30rem] w-[30rem] rounded-full bg-teal/20 blur-3xl"
        aria-hidden="true"
      />
      {glyph ? (
        <CategoryGlyph
          icon={glyph}
          className="pointer-events-none absolute -bottom-10 right-[6%] hidden size-72 text-ice/10 lg:block"
        />
      ) : null}

      <div className="site-frame relative py-8 sm:py-11">
        {crumbs?.length ? <Breadcrumbs tone="light" items={crumbs} /> : null}

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_16rem] lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="size-1.5 rounded-full bg-orange" aria-hidden="true" />
              <span className="tech-label text-[10px] text-ice/55">{kicker}</span>
            </div>
            <h1 className="mt-4 text-[clamp(2.7rem,6vw,4.7rem)] font-black leading-[0.95] tracking-[-0.035em]">
              {title}
            </h1>
            {titleEn ? (
              <p className="mt-3 font-display text-xl uppercase tracking-wide text-ice/50 sm:text-2xl">
                {titleEn}
              </p>
            ) : null}
            {description ? (
              <div className="mt-5 max-w-3xl text-sm leading-8 text-paper/65">{description}</div>
            ) : null}
            {meta ? <div className="mt-7">{meta}</div> : null}
          </div>

          {actions ? (
            <div className="flex flex-col items-start gap-3 lg:items-end">{actions}</div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
