"use client";

import { useState, useRef, useCallback } from "react";

interface CollegeSearchProps {
  onSearch: (value: string) => void;
  resultCount?: number;
  initialValue?: string;
  placeholder?: string;
}

export default function CollegeSearch({
  onSearch,
  resultCount,
  initialValue = "",
  placeholder = "Search colleges by name, location, or type...",
}: CollegeSearchProps) {
  const [value, setValue] = useState(initialValue);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const debouncedSearch = useCallback((val: string) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      onSearch(val);
    }, 300);
  }, [onSearch]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setValue(val);
    debouncedSearch(val);
  };

  const handleClear = () => {
    setValue("");
    if (timerRef.current) clearTimeout(timerRef.current);
    onSearch("");
  };

  return (
    <div>
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">
          🔍
        </span>
        <input
          type="text"
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          className="w-full pl-12 pr-10 py-3.5 rounded-xl border border-gray-300 bg-white text-gray-900 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
        />
        {value && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-lg leading-none"
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>
      {resultCount !== undefined && (
        <p className="mt-2 text-sm text-gray-500">
          Showing {resultCount} college{resultCount !== 1 ? "s" : ""}
        </p>
      )}
    </div>
  );
}
