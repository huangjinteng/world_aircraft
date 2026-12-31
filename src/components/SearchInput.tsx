import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, CompositionEvent, FormEvent } from "react";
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
  const [draft, setDraft] = useState(value);
  const composingRef = useRef(false);
  const lastValueRef = useRef(value);

  useEffect(() => {
    if (value === lastValueRef.current) return;
    lastValueRef.current = value;
    if (!composingRef.current) setDraft(value);
  }, [value]);

  const commit = (next: string) => {
    if (next === lastValueRef.current) return;
    lastValueRef.current = next;
    onChange(next);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (composingRef.current) return;
    onSubmit?.();
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const next = event.target.value;
    setDraft(next);
    if (!composingRef.current) commit(next);
  };

  const handleCompositionStart = () => {
    composingRef.current = true;
  };

  const handleCompositionEnd = (event: CompositionEvent<HTMLInputElement>) => {
    composingRef.current = false;
    const next = event.currentTarget.value;
    setDraft(next);
    commit(next);
  };

  const clear = () => {
    composingRef.current = false;
    setDraft("");
    commit("");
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
          value={draft}
          onChange={handleChange}
          onCompositionStart={handleCompositionStart}
          onCompositionEnd={handleCompositionEnd}
          placeholder={placeholder}
          aria-label={ariaLabel}
          autoFocus={autoFocus}
          autoComplete="off"
          spellCheck={false}
          className={`min-w-0 flex-1 bg-transparent text-ink outline-none placeholder:text-ink-faint ${
            size === "lg" ? "py-4 text-base" : "py-3 text-sm"
          }`}
        />
        {draft ? (
          <button
            type="button"
            onClick={clear}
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
