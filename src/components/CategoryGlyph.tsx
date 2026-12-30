import type { SVGProps } from "react";

interface CategoryGlyphProps extends SVGProps<SVGSVGElement> {
  icon: string;
}

/**
 * Hand-drawn line glyphs for each aircraft family. They intentionally stay
 * schematic: this is a technical-drawing language, not a scale drawing.
 */
export function CategoryGlyph({ icon, className, ...props }: CategoryGlyphProps) {
  const common: SVGProps<SVGSVGElement> = {
    viewBox: "0 0 64 64",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    className,
    ...props,
  };

  switch (icon) {
    case "airliner":
      return (
        <svg {...common}>
          <path d="M32 4c3.2 0 4.4 6.4 4.4 14.2V29l20 11v5.2l-20-6v10l6.2 4v4.2L32 56l-10.6 3.4V55l6.2-4V41l-20 6v-5.2l20-11V18.2C27.6 10.4 28.8 4 32 4Z" />
          <path d="M27.8 18.2h8.4M27.6 24.5h8.8" />
          <circle cx="22.8" cy="37.6" r="1.2" />
          <circle cx="41.2" cy="37.6" r="1.2" />
        </svg>
      );
    case "fighter":
      return (
        <svg {...common}>
          <path d="M32 3.5 36.4 15 56 29v5l-19.6-5 1.2 12 6.4 4.4v4L32 60l-12-3.6v-4l6.4-4.4 1.2-12L8 34v-5l19.6-14L32 3.5Z" />
          <path d="M24.5 22.5 16 19m23.5 3.5L48 19M27.5 43.5 22 49m14.5-5.5L42 49" />
          <path d="M32 15v28" opacity=".55" />
        </svg>
      );
    case "transport":
      return (
        <svg {...common}>
          <path d="M32 5c3 0 4.8 5.4 4.8 11.4v5.8l20 8.7v6.8l-20-4.8v13l6.5 4.2v4.2L32 51.6l-11.3 2.7v-4.2l6.5-4.2V33L7.2 37.7v-6.8l20-8.7v-5.8C27.2 10.4 29 5 32 5Z" />
          <circle cx="19.3" cy="32.7" r="2.1" />
          <circle cx="25.4" cy="34.1" r="2.1" />
          <circle cx="38.6" cy="34.1" r="2.1" />
          <circle cx="44.7" cy="32.7" r="2.1" />
          <path d="M29.7 8.4h4.6" opacity=".6" />
        </svg>
      );
    case "bomber":
      return (
        <svg {...common}>
          <path d="M32 9c2.8 0 4.8 2.8 5.7 7.1L57.2 41l-1 5-24.2-9.7L7.8 46l-1-5 19.5-24.9C27.2 11.8 29.2 9 32 9Z" />
          <path d="M32 16.5v22.5M25.6 28.7 14.4 40.5m24-11.8L49.6 40.5" opacity=".7" />
          <path d="M26.5 48.4 32 51l5.5-2.6" />
        </svg>
      );
    case "helicopter":
      return (
        <svg {...common}>
          <ellipse cx="28" cy="28.5" rx="7" ry="12.5" />
          <path d="M28 41 20.2 53.8" />
          <circle cx="18.8" cy="55.4" r="4.6" />
          <path d="M28 27 7.5 16.5M28 27l20.5-10.5M28 27 7.5 37.5M28 27l20.5 10.5" />
          <circle cx="28" cy="27" r="2" />
          <path d="M33.5 37.5 43 41l-1.8 4.5L34 43" />
        </svg>
      );
    case "special":
      return (
        <svg {...common}>
          <path d="M32 10c2.8 0 4.6 5 4.6 10.4v6l19.6 9v6.4l-19.6-4.8v12l6.3 4v4.2L32 53.8l-10.9 3.4V53l6.3-4V37l-19.6 4.8v-6.4l19.6-9v-6C27.4 15 29.2 10 32 10Z" />
          <ellipse cx="32" cy="28.5" rx="12.2" ry="6.7" />
          <path d="M32 21.8v13.4M24.5 25.7h15M24.5 31.3h15" opacity=".65" />
          <path d="M17.2 34.2 17 45m29.8-10.8L47 45" opacity=".55" />
        </svg>
      );
    case "trainer":
      return (
        <svg {...common}>
          <path d="M7 34.5 20.2 29l7.2-9.4h6.4l2 8.7 21 6.2v4l-18.4 1.5-5.8 8.5-9.8.8 4-9.8L7 39.2Z" />
          <path d="M29.4 22.2c2.2-4 7-4 9.4-.4l-1.2 4.4-9.8.9Z" />
          <path d="M12 41.8l-6.2 5.7" opacity=".6" />
          <path d="M46.6 39.6 55 37" opacity=".6" />
        </svg>
      );
    case "spaceplane":
      return (
        <svg {...common}>
          <path d="M32 4.5c4.8 0 7.2 6.6 8.2 15.2L57 47.8v7.7l-18.5-9-6.5 1-6.5-1L7 55.5v-7.7L24 19.7C25 11.1 27.2 4.5 32 4.5Z" />
          <path d="M32 20v22M25.4 41.2 17.7 49m28.9-7.8L38.6 49" opacity=".65" />
          <path d="M28.8 15.3c0-3.2 1.3-5.4 3.2-5.4s3.2 2.2 3.2 5.4v3H28.8Z" />
        </svg>
      );
    case "uav":
      return (
        <svg {...common}>
          <path d="M32 9.5c2.4 0 3.4 3.7 3.4 7.8v14.4l23.8 4v4.1l-23.8-2.2-3.4 9.1-3.4-9.1-23.8 2.2v-4.1l23.8-4V17.3c0-4.1 1-7.8 3.4-7.8Z" />
          <path d="M27.2 51.3 19.4 58m17.4-6.7L44.6 58" opacity=".7" />
          <circle cx="32" cy="14.3" r="1.2" />
          <path d="M6 33.2v6.4m52-6.4v6.4" opacity=".4" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="20" />
          <path d="M18 32h28M32 18v28" />
        </svg>
      );
  }
}

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect width="48" height="48" fill="none" />
      <path
        d="M24 5c2 0 3 4 3.2 9.4L42 23v3.4l-14.8-4.1v8.8l4.6 3.2v3.2L24 35.2l-7.8 2.3v-3.2l4.6-3.2v-8.8L6 26.4V23l14.8-8.6C21 9 22 5 24 5Z"
        fill="currentColor"
      />
      <circle cx="24" cy="14.8" r="1.4" fill="var(--color-orange)" />
    </svg>
  );
}
