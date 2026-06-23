"use client";

import { useState } from "react";
import type { CollegeFilters as Filters, CollegeType } from "@/types";

interface CollegeFiltersProps {
  onFilterChange: (filters: Filters) => void;
  initialFilters?: Filters;
}

const collegeTypes: CollegeType[] = ["IIT", "NIT", "IIIT", "PRIVATE", "DEEMED"];

const states = [
  "Delhi", "Maharashtra", "Tamil Nadu", "Telangana", "Karnataka",
  "Rajasthan", "Uttar Pradesh", "Punjab", "West Bengal", "Kerala", "Gujarat",
];

type CollapsibleKey = "type" | "state" | "fees" | "rating" | "sort";

function buildFilters(search: string, type: CollegeType[], state: string, minFees: string, maxFees: string, minRating: number, sortBy: string): Filters {
  const filters: Filters = {};
  if (search) filters.search = search;
  if (type.length === 1) filters.type = type[0];
  if (state) filters.state = state;
  if (minFees) filters.minFees = Number(minFees) * 100000;
  if (maxFees) filters.maxFees = Number(maxFees) * 100000;
  if (minRating) filters.minRating = minRating;
  if (sortBy) filters.sortBy = sortBy as Filters["sortBy"];
  return filters;
}

export default function CollegeFilters({ onFilterChange, initialFilters }: CollegeFiltersProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState<Record<CollapsibleKey, boolean>>({
    type: false,
    state: false,
    fees: false,
    rating: false,
    sort: false,
  });

  const [search, setSearch] = useState(initialFilters?.search ?? "");
  const [type, setType] = useState<CollegeType[]>(initialFilters?.type ? [initialFilters.type] : []);
  const [state, setState] = useState(initialFilters?.state ?? "");
  const [minFees, setMinFees] = useState(initialFilters?.minFees?.toString() ?? "");
  const [maxFees, setMaxFees] = useState(initialFilters?.maxFees?.toString() ?? "");
  const [minRating, setMinRating] = useState(initialFilters?.minRating ?? 0);
  const [sortBy, setSortBy] = useState(initialFilters?.sortBy ?? "");

  const emitFilters = (overrides?: Partial<{ type: CollegeType[]; minFees: string; maxFees: string }>) => {
    const t = overrides?.type ?? type;
    const mf = overrides?.minFees ?? minFees;
    const xf = overrides?.maxFees ?? maxFees;
    onFilterChange(buildFilters(search, t, state, mf, xf, minRating, sortBy));
  };

  const toggleType = (t: CollegeType) => {
    const next = type.includes(t) ? type.filter((x) => x !== t) : [...type, t];
    setType(next);
    emitFilters({ type: next });
  };

  const handleStateChange = (value: string) => {
    setState(value);
    onFilterChange(buildFilters(search, type, value, minFees, maxFees, minRating, sortBy));
  };

  const handleMinFeesBlur = () => {
    onFilterChange(buildFilters(search, type, state, minFees, maxFees, minRating, sortBy));
  };

  const handleMaxFeesBlur = () => {
    onFilterChange(buildFilters(search, type, state, minFees, maxFees, minRating, sortBy));
  };

  const handleRatingClick = (star: number) => {
    const next = minRating === star ? 0 : star;
    setMinRating(next);
    onFilterChange(buildFilters(search, type, state, minFees, maxFees, next, sortBy));
  };

  const handleSortChange = (value: string) => {
    setSortBy(value);
    onFilterChange(buildFilters(search, type, state, minFees, maxFees, minRating, value));
  };

  const clearAll = () => {
    setSearch("");
    setType([]);
    setState("");
    setMinFees("");
    setMaxFees("");
    setMinRating(0);
    setSortBy("");
    onFilterChange({});
  };

  const toggleCollapse = (key: CollapsibleKey) => {
    setCollapsed((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const sectionHeader = (label: string, key: CollapsibleKey) => (
    <button
      type="button"
      onClick={() => toggleCollapse(key)}
      className="flex items-center justify-between w-full text-left font-semibold text-gray-700 py-2"
    >
      {label}
      <span className={`transition-transform ${collapsed[key] ? "" : "rotate-180"}`}>▼</span>
    </button>
  );

  const filterPanel = (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-gray-800 text-lg">Filters</h3>
        <button
          type="button"
          onClick={clearAll}
          className="text-sm text-red-500 hover:text-red-700 font-medium"
        >
          Clear All Filters
        </button>
      </div>

      <div>
        {sectionHeader("College Type", "type")}
        {!collapsed.type && (
          <div className="space-y-1.5 mt-1">
            {collegeTypes.map((t) => (
              <label key={t} className="flex items-center gap-2 cursor-pointer text-sm text-gray-600">
                <input
                  type="checkbox"
                  checked={type.includes(t)}
                  onChange={() => toggleType(t)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                {t}
              </label>
            ))}
          </div>
        )}
      </div>

      <div>
        {sectionHeader("State", "state")}
        {!collapsed.state && (
          <select
            title="Filter by state"
            value={state}
            onChange={(e) => handleStateChange(e.target.value)}
            className="w-full mt-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All States</option>
            {states.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        )}
      </div>

      <div>
        {sectionHeader("Fees Range", "fees")}
        {!collapsed.fees && (
          <div className="flex items-center gap-2 mt-1">
            <input
              type="number"
              min={0}
              placeholder="Min (L)"
              value={minFees}
              onChange={(e) => setMinFees(e.target.value)}
              onBlur={handleMinFeesBlur}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-gray-400">–</span>
            <input
              type="number"
              min={0}
              placeholder="Max (L)"
              value={maxFees}
              onChange={(e) => setMaxFees(e.target.value)}
              onBlur={handleMaxFeesBlur}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        )}
      </div>

      <div>
        {sectionHeader("Minimum Rating", "rating")}
        {!collapsed.rating && (
          <div className="flex items-center gap-1 mt-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => handleRatingClick(star)}
                className={`text-2xl leading-none transition-colors ${
                  star <= minRating ? "text-yellow-400" : "text-gray-300"
                }`}
              >
                ★
              </button>
            ))}
            {minRating > 0 && (
              <span className="text-xs text-gray-500 ml-1">& up</span>
            )}
          </div>
        )}
      </div>

      <div>
        {sectionHeader("Sort By", "sort")}
        {!collapsed.sort && (
          <select
            title="Sort colleges by"
            value={sortBy}
            onChange={(e) => handleSortChange(e.target.value)}
            className="w-full mt-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Default</option>
            <option value="nirf_rank">NIRF Rank</option>
            <option value="rating">Rating High–Low</option>
            <option value="fees">Fees Low–High</option>
          </select>
        )}
      </div>
    </div>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setMobileOpen((p) => !p)}
        className="md:hidden flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 mb-4"
      >
        {mobileOpen ? "✕ Close" : "☰ Filters"}
      </button>

      <div className="hidden md:block w-64 shrink-0">{filterPanel}</div>

      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-black/30" onClick={() => setMobileOpen(false)}>
          <div
            className="absolute right-0 top-0 h-full w-80 bg-white p-5 overflow-y-auto shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-end mb-2">
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="text-gray-500 hover:text-gray-700 text-lg"
              >
                ✕
              </button>
            </div>
            {filterPanel}
          </div>
        </div>
      )}
    </>
  );
}
