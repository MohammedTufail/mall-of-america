import { motion } from "motion/react";
import { useBusinessType } from "../contexts/BusinessTypeContext";
import type { BusinessType } from "../types";

interface FilterOption {
  value: BusinessType;
  label: string;
}

const FILTER_OPTIONS: FilterOption[] = [
  { value: "all", label: "All Opportunities" },
  { value: "retail", label: "Retail Partner" },
  { value: "event", label: "Event Organizer" },
  { value: "sponsor", label: "Sponsor" },
];

export function BusinessTypeFilter() {
  const { activeFilter, setActiveFilter } = useBusinessType();

  return (
    <div
      data-ocid="filter.bar"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 hidden md:flex items-center gap-1 bg-black/80 backdrop-blur-md border border-white/10 p-1"
    >
      {FILTER_OPTIONS.map((option, i) => {
        const isActive = activeFilter === option.value;
        return (
          <button
            key={option.value}
            data-ocid={`filter.pill.${i + 1}`}
            type="button"
            onClick={() => setActiveFilter(option.value)}
            className="relative px-4 py-1.5 text-xs font-display font-semibold tracking-widest uppercase transition-cinematic"
            style={{ color: isActive ? "oklch(0.08 0 0)" : "oklch(0.6 0 0)" }}
          >
            {isActive && (
              <motion.span
                layoutId="filter-active-bg"
                className="absolute inset-0"
                style={{ backgroundColor: "oklch(0.65 0.18 70)" }}
                transition={{ type: "spring", stiffness: 400, damping: 35 }}
              />
            )}
            <span className="relative z-10 transition-cinematic hover:text-foreground">
              {isActive ? option.label : option.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
