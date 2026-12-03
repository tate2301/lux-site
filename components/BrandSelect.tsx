"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { CaretDown, Check } from "./Icons";

export interface BrandSelectOption<T extends string = string> {
  value: T;
  label: string;
}

interface BrandSelectProps<T extends string = string> {
  value: T;
  onChange: (value: T) => void;
  options: BrandSelectOption<T>[];
  ariaLabel: string;
  align?: "left" | "right";
  tone?: "light-pill" | "dark-field";
  highlightActive?: boolean;
  prefixIcon?: React.ReactNode;
}

export function BrandSelect<T extends string = string>({
  value,
  onChange,
  options,
  ariaLabel,
  align = "left",
  tone = "light-pill",
  highlightActive = false,
  prefixIcon,
}: BrandSelectProps<T>) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const listboxId = useId();

  const selectedOption =
    options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isDarkField = tone === "dark-field";

  const triggerClass = isDarkField
    ? `w-full h-12 px-4 rounded-xl bg-[#181818] border ${
        open ? "border-makro-yellow" : "border-neutral-800 hover:border-neutral-600"
      } text-sm font-medium text-white flex items-center justify-between gap-3 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-makro-yellow`
    : `h-9 px-3.5 rounded-full text-xs font-semibold inline-flex items-center gap-2 whitespace-nowrap transition-all duration-150 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-makro-yellow ${
        highlightActive || open
          ? "bg-[#141414] text-white border border-[#141414] shadow-sm"
          : "bg-neutral-100/90 hover:bg-neutral-200/80 text-[#141414] border border-neutral-200/80"
      }`;

  return (
    <div
      ref={rootRef}
      className={`relative ${isDarkField ? "w-full" : "inline-block"}`}
    >
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={() => setOpen((v) => !v)}
        className={triggerClass}
      >
        <span className="inline-flex items-center gap-1.5 min-w-0 truncate">
          {prefixIcon}
          <span className="truncate">{selectedOption?.label}</span>
        </span>
        <CaretDown
          size={13}
          weight="bold"
          className={`flex-shrink-0 transition-transform duration-150 ${
            open ? "rotate-180 text-makro-yellow" : "opacity-75"
          }`}
        />
      </button>

      {open && (
        <div
          id={listboxId}
          role="listbox"
          aria-label={ariaLabel}
          className={`absolute ${
            align === "right" ? "right-0" : "left-0"
          } ${
            isDarkField ? "w-full" : "min-w-[208px]"
          } top-[calc(100%+8px)] z-50 rounded-2xl bg-[#141414] text-white border border-white/15 p-1.5 shadow-[0_18px_44px_rgba(0,0,0,0.34)]`}
        >
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`w-full px-3 py-2.5 rounded-xl text-left text-xs sm:text-[13px] flex items-center justify-between gap-3 transition-colors duration-100 ${
                  active
                    ? "bg-makro-yellow text-makro-ink font-semibold"
                    : "text-neutral-200 hover:bg-white/10 hover:text-white font-medium"
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {active && (
                  <Check size={14} weight="bold" className="flex-shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
