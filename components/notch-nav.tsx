"use client";

import { forwardRef, useCallback, useEffect, useId, useRef, useState } from "react";
import { LayoutGroup, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import type { ButtonHTMLAttributes, ComponentType, KeyboardEvent, MouseEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface NotchItemData {
  id: string;
  label: string;
  icon?: ComponentType<{ className?: string }>;
}

/**
 * Concave curve that blends a notch's edge into the top of the viewport.
 * Only reads correctly when the notch sits flush at `top-0` — the curve's
 * top edge terminates exactly at the screen edge, so it looks like the pill
 * descends from a slot cut into the page rather than a floating wedge.
 */
function NotchLeftWing({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      shapeRendering="geometricPrecision"
      className={cn(
        "pointer-events-none absolute top-0 right-full size-2.5 overflow-visible text-zinc-950 select-none md:size-4",
        className,
      )}
    >
      <path d="M 0 0 C 11.046 0 20 8.954 20 20 H 21 V -1 H 0 Z" fill="currentColor" />
    </svg>
  );
}

function NotchRightWing({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      shapeRendering="geometricPrecision"
      className={cn(
        "pointer-events-none absolute top-0 left-full size-2.5 overflow-visible text-zinc-950 select-none md:size-4",
        className,
      )}
    >
      <path d="M 20 0 C 8.954 0 0 8.954 0 20 H -1 V -1 H 20 Z" fill="currentColor" />
    </svg>
  );
}

interface NotchItemProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onSelect"> {
  id: string;
  label: string;
  isActive: boolean;
  icon?: ComponentType<{ className?: string }>;
  onSelect: (id: string) => void;
}

const NotchItem = forwardRef<HTMLButtonElement, NotchItemProps>(
  ({ id, label, isActive, icon: Icon, className, onClick, onSelect, ...props }, ref) => {
    const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
      onSelect(id);
      onClick?.(event);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onSelect(id);
      }
    };

    return (
      <button
        ref={ref}
        type="button"
        role="tab"
        aria-selected={isActive}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className={cn(
          "relative flex h-9 cursor-pointer items-center gap-2 rounded-full px-3.5 text-sm font-medium transition-colors outline-none select-none",
          "focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-1",
          isActive ? "font-semibold text-zinc-50" : "text-zinc-400 hover:text-zinc-200",
          className,
        )}
        {...props}
      >
        {isActive && (
          <motion.span
            layoutId="notch-active-pill"
            className="bg-brand-orange absolute inset-0 rounded-full"
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          />
        )}

        <span className="relative z-10 flex items-center gap-2">
          {Icon && (
            <Icon className={cn("size-4 shrink-0 transition-colors", isActive ? "text-zinc-50" : "text-zinc-400")} />
          )}
          <span className="leading-none">{label}</span>
        </span>
      </button>
    );
  },
);
NotchItem.displayName = "NotchItem";

function NotchDropdownItem({
  item,
  isSelected,
  onSelect,
}: {
  item: NotchItemData;
  isSelected: boolean;
  onSelect: (id: string) => void;
}) {
  const Icon = item.icon;

  return (
    <button
      type="button"
      role="option"
      aria-selected={isSelected}
      onClick={() => onSelect(item.id)}
      className={cn(
        "flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-left text-sm outline-none transition-colors select-none",
        "focus-visible:ring-2 focus-visible:ring-zinc-400",
        isSelected
          ? "bg-brand-orange font-semibold text-zinc-50"
          : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200 active:bg-zinc-800",
      )}
    >
      <div className="flex items-center gap-2.5">
        {Icon && <Icon className={cn("size-4 shrink-0", isSelected ? "text-zinc-50" : "text-zinc-400")} />}
        <span>{item.label}</span>
      </div>
      {isSelected && <Check className="size-3.5 text-zinc-50" />}
    </button>
  );
}

export interface NotchNavProps {
  items: NotchItemData[];
  activeId: string;
  logo?: ReactNode;
  rightContent?: ReactNode;
  onActiveChange?: (id: string) => void;
}

export function NotchNav({ items, activeId, logo, rightContent, onActiveChange }: NotchNavProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const layoutGroupId = useId();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const activeItem = items.find((item) => item.id === activeId) ?? items[0];

  const handleSelect = useCallback(
    (id: string) => {
      setIsDropdownOpen(false);
      onActiveChange?.(id);
    },
    [onActiveChange],
  );

  useEffect(() => {
    if (!isDropdownOpen) return;

    const handleClickOutside = (event: globalThis.MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isDropdownOpen]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50">
      {/* Desktop: left logo notch */}
      {logo && (
        <aside
          aria-label="Brand logo"
          className="pointer-events-auto absolute top-0 left-0 hidden h-16 items-center rounded-br-[24px] bg-zinc-950 px-5 select-none xl:flex"
        >
          <div className="flex items-center text-zinc-50">{logo}</div>
          <NotchRightWing />
        </aside>
      )}

      {/* Desktop: center menu notch */}
      <header
        role="tablist"
        aria-orientation="horizontal"
        aria-label="Primary"
        className="pointer-events-auto absolute top-0 left-1/2 hidden h-13 -translate-x-1/2 items-center rounded-b-[24px] bg-zinc-950 px-4 text-zinc-50 select-none xl:flex"
      >
        <NotchLeftWing />
        <NotchRightWing />
        <LayoutGroup id={layoutGroupId}>
          <div className="flex items-center gap-1">
            {items.map((item) => (
              <NotchItem
                key={item.id}
                id={item.id}
                label={item.label}
                icon={item.icon}
                isActive={item.id === activeId}
                onSelect={handleSelect}
              />
            ))}
          </div>
        </LayoutGroup>
      </header>

      {/* Desktop: right action notch */}
      {rightContent && (
        <aside
          aria-label="Contact actions"
          className="pointer-events-auto absolute top-0 right-0 hidden h-16 items-center rounded-bl-[24px] bg-zinc-950 px-5 select-none xl:flex"
        >
          <NotchLeftWing />
          <div className="flex items-center text-zinc-50">{rightContent}</div>
        </aside>
      )}

      {/* Tablet & mobile: single compact notch island */}
      <div
        ref={containerRef}
        className="pointer-events-auto absolute top-0 left-1/2 flex w-auto max-w-[calc(100vw-1.5rem)] -translate-x-1/2 flex-col rounded-b-[24px] bg-zinc-950 px-4 text-zinc-50 select-none xl:hidden"
      >
        <NotchLeftWing />
        <NotchRightWing />

        <div className="flex h-12 w-auto items-center justify-between gap-3 sm:gap-5">
          {logo && <div className="flex shrink-0 items-center text-zinc-50">{logo}</div>}

          <button
            type="button"
            aria-expanded={isDropdownOpen}
            aria-haspopup="listbox"
            aria-label="Toggle navigation menu"
            onClick={() => setIsDropdownOpen((prev) => !prev)}
            className="flex h-8 min-w-0 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full px-2.5 text-xs font-semibold text-zinc-50 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 sm:h-9 sm:text-sm sm:hover:bg-white/10"
          >
            {activeItem?.icon && <activeItem.icon className="size-3.5 shrink-0 text-zinc-400 sm:size-4" />}
            <span className="min-w-0 truncate leading-none">{activeItem?.label}</span>
            <ChevronDown
              className={cn(
                "size-3.5 shrink-0 text-zinc-400 transition-transform duration-200",
                isDropdownOpen && "rotate-180",
              )}
            />
          </button>

          {rightContent && (
            <div className="flex w-max shrink-0 items-center justify-end text-zinc-50">{rightContent}</div>
          )}
        </div>

        <div
          role="listbox"
          aria-label="Navigation options"
          className={cn(
            "grid w-full transition-[grid-template-rows,opacity] duration-200 ease-out",
            isDropdownOpen ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="overflow-hidden">
            <div className="flex w-full flex-col gap-0.5 px-0.5 pt-1.5 pb-2.5">
              {items.map((item) => (
                <NotchDropdownItem
                  key={item.id}
                  item={item}
                  isSelected={item.id === activeId}
                  onSelect={handleSelect}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
