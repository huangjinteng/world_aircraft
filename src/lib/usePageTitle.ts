import { useEffect } from "react";

export function usePageTitle(title: string) {
  useEffect(() => {
    const previous = document.title;
    document.title = title.includes("世界飞机大全") ? title : `${title} · 世界飞机大全`;
    return () => {
      document.title = previous;
    };
  }, [title]);
}
