import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, ExternalLink, X } from "lucide-react";
import type { Media } from "../lib/schema";
import { MEDIA_TYPE_LABELS } from "../lib/catalog";
import { ImageFallback } from "./ui";

function creditLine(media: Media): string {
  const license = media.license.name;
  return `${media.author} · ${license}`;
}

function isDiagramType(type: Media["type"]): boolean {
  return type === "orthographic" || type === "cutaway" || type === "blueprint" || type === "other";
}

function GalleryFallback({
  icon,
  label,
}: {
  icon: string;
  label: string;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-[1.25fr_0.75fr]">
      <ImageFallback icon={icon} label={label} className="aspect-[16/9] w-full" />
      <div className="flex flex-col justify-center border border-line bg-paper-light/50 p-6">
        <p className="tech-label text-[10px] text-ink-faint">Media pending</p>
        <p className="mt-3 text-lg font-semibold">这架飞机的图集尚未补齐</p>
        <p className="mt-2 text-sm leading-6 text-ink-soft">
          图片会在核对许可、作者与本地文件后加入。当前页面不会引用外部热链图片。
        </p>
      </div>
    </div>
  );
}

export function AircraftGallery({
  media,
  aircraftName,
  categoryIcon,
}: {
  media: Media[];
  aircraftName: string;
  categoryIcon: string;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected !== null && !dialog.open) dialog.showModal();
    if (selected === null && dialog.open) dialog.close();
  }, [selected]);

  useEffect(() => {
    if (selected === null) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        setSelected((current) => (current === null ? null : (current - 1 + media.length) % media.length));
      }
      if (event.key === "ArrowRight") {
        setSelected((current) => (current === null ? null : (current + 1) % media.length));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected, media.length]);

  const hero = media[0];
  if (!hero) {
    return <GalleryFallback icon={categoryIcon} label={aircraftName} />;
  }
  const rest = media.slice(1);
  const current = selected !== null ? media[selected] : null;

  return (
    <>
      <figure>
        <button
          type="button"
          onClick={() => setSelected(0)}
          className="group relative block w-full overflow-hidden border border-line bg-navy text-left"
          aria-label={`放大查看：${hero.caption}`}
        >
          <div
            className={`aspect-[16/9] max-h-[34rem] w-full ${
              isDiagramType(hero.type) ? "bg-paper-light" : ""
            }`}
          >
            <img
              src={hero.src}
              alt={hero.alt}
              loading="lazy"
              decoding="async"
              className={
                isDiagramType(hero.type)
                  ? "h-full w-full object-contain p-3"
                  : "img-cover transition-transform duration-700 group-hover:scale-[1.02]"
              }
            />
          </div>
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/10 to-transparent opacity-80"
            aria-hidden="true"
          />
          <span className="tech-label absolute left-4 top-4 border border-paper/20 bg-navy-deep/70 px-2.5 py-1.5 text-[9px] text-paper/70">
            {MEDIA_TYPE_LABELS[hero.type] ?? hero.type}
          </span>
          <span className="absolute right-4 top-4 grid size-9 place-items-center border border-paper/20 bg-navy-deep/70 text-paper opacity-0 transition-opacity group-hover:opacity-100">
            <Expand className="size-4" aria-hidden="true" />
          </span>
          <figcaption className="absolute bottom-0 left-0 right-0 p-4 text-paper sm:p-5">
            <p className="text-base font-semibold sm:text-lg">{hero.caption}</p>
            <p className="mt-1 text-[11px] text-paper/50">{creditLine(hero)}</p>
          </figcaption>
        </button>

        {rest.length > 0 ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((item, restIndex) => {
              const mediaIndex = restIndex + 1;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelected(mediaIndex)}
                  className="group border border-line bg-paper-light/40 text-left"
                  aria-label={`放大查看：${item.caption}`}
                >
                  <div
                    className={`relative aspect-[4/3] overflow-hidden ${
                      isDiagramType(item.type) ? "bg-paper-light" : "bg-navy"
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className={
                        isDiagramType(item.type)
                          ? "h-full w-full object-contain p-3"
                          : "img-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      }
                    />
                    <span className="tech-label absolute left-3 top-3 border border-paper/20 bg-navy-deep/70 px-2 py-1 text-[9px] text-paper/70">
                      {MEDIA_TYPE_LABELS[item.type] ?? item.type}
                    </span>
                    <span className="absolute right-3 top-3 grid size-7 place-items-center border border-paper/20 bg-navy-deep/50 text-paper opacity-0 transition-opacity group-hover:opacity-100">
                      <Expand className="size-3.5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="p-3">
                    <p className="line-clamp-2 text-xs font-medium leading-5 text-ink">{item.caption}</p>
                    <p className="mt-1 truncate text-[10px] text-ink-faint">{creditLine(item)}</p>
                  </div>
                </button>
              );
            })}
          </div>
        ) : null}
      </figure>

      <dialog
        ref={dialogRef}
        className="m-auto w-[min(96vw,84rem)] max-w-none border border-ice/20 bg-navy p-0 text-paper shadow-2xl backdrop:bg-navy-deep/85"
        aria-label={`${aircraftName} 图集大图`}
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelected(null);
        }}
      >
        {current ? (
          <div className="flex max-h-[92vh] flex-col">
            <div className="flex items-center justify-between border-b border-ice/15 px-4 py-3 text-xs text-paper/60">
              <span className="font-mono">
                {String((selected ?? 0) + 1).padStart(2, "0")} / {String(media.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="grid size-8 place-items-center border border-ice/20 text-paper/70 transition-colors hover:border-orange hover:text-paper"
                aria-label="关闭大图"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            <div
              className={`relative flex min-h-0 flex-1 items-center justify-center p-4 sm:p-8 ${
                isDiagramType(current.type) ? "bg-paper-light" : "bg-black/25"
              }`}
            >
              <img
                src={current.src}
                alt={current.alt}
                className="max-h-[64vh] w-auto max-w-full object-contain"
              />
              {media.length > 1 ? (
                <>
                  <button
                    type="button"
                    className="absolute left-2 top-1/2 grid size-10 -translate-y-1/2 place-items-center border border-ice/20 bg-navy-deep/70 text-paper transition-colors hover:border-orange sm:left-4"
                    onClick={() =>
                      setSelected((value) =>
                        value === null ? null : (value - 1 + media.length) % media.length,
                      )
                    }
                    aria-label="上一张"
                  >
                    <ChevronLeft className="size-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="absolute right-2 top-1/2 grid size-10 -translate-y-1/2 place-items-center border border-ice/20 bg-navy-deep/70 text-paper transition-colors hover:border-orange sm:right-4"
                    onClick={() =>
                      setSelected((value) => (value === null ? null : (value + 1) % media.length))
                    }
                    aria-label="下一张"
                  >
                    <ChevronRight className="size-5" aria-hidden="true" />
                  </button>
                </>
              ) : null}
            </div>

            <div className="border-t border-ice/15 px-4 py-4 sm:px-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-paper">{current.caption}</p>
                  <p className="mt-1 text-[11px] text-paper/50">
                    作者 {current.author} · 许可 {current.license.name}
                  </p>
                </div>
                <div className="flex items-center gap-4 text-[11px] text-paper/55">
                  <a
                    href={current.sourceUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-orange"
                  >
                    原始文件页面
                    <ExternalLink className="size-3" aria-hidden="true" />
                  </a>
                  {current.license.url ? (
                    <a
                      href={current.license.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-orange"
                    >
                      许可条款
                      <ExternalLink className="size-3" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
