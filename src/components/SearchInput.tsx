import type { FormEvent } from "react";
import { Search, X } from "lucide-react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: () => void;
  placeholder?: string;
  ariaLabel?: string;
  autoFocus?: boolean;
  size?: "md" | "lg";
  showSubmit?: boolean;
  submitLabel?: string;
  className?: string;
}

export function SearchInput({
  value,
  onChange,
  onSubmit,
  placeholder = "搜索机型、国家、制造商或武器……",
  ariaLabel = "搜索机型",
  autoFocus = false,
  size = "md",
  showSubmit = true,
  submitLabel = "检索",
  className,
}: SearchInputProps) {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit?.();
  };

  return (
    <form
      role="search"
      onSubmit={submit}
      className={`flex w-full items-stretch border border-line-strong bg-paper-light shadow-[0_18px_45px_-35px_rgba(7,28,37,0.4)] transition-colors focus-within:border-ink ${
        className ?? ""
      }`}
    >
      <label className="flex min-w-0 flex-1 items-center gap-3 px-4">
        <Search className="size-4 shrink-0 text-ink-faint" aria-hidden="true" />
        <span className="sr-only">{ariaLabel}</span>
        <input
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          aria-label={ariaLabel}
          autoFocus={autoFocus}
          autoComplete="off"
          spellCheck={false}
          className={`min-w-0 flex-1 bg-transparent text-ink outline-none placeholder:text-ink-faint ${
            size === "lg" ? "py-4 text-base" : "py-3 text-sm"
          }`}
        />
        {value ? (
          <button
            type="button"
            onClick={() => onChange("")}
            className="grid size-7 shrink-0 place-items-center text-ink-faint transition-colors hover:text-orange-dark"
            aria-label="清除搜索"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        ) : null}
      </label>
      {showSubmit ? (
        <button
          type="submit"
          className={`m-1.5 inline-flex shrink-0 items-center justify-center bg-ink px-4 font-semibold text-paper transition-colors hover:bg-orange ${
            size === "lg" ? "px-6 text-sm" : "text-xs"
          }`}
        >
          {size === "lg" ? <Search className="mr-2 size-4" aria-hidden="true" /> : null}
          {submitLabel}
        </button>
      ) : null}
    </form>
  );
}
