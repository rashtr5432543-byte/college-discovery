"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { COLLEGES } from "@/lib/mockData";
import { useCompareStore } from "@/store/compareStore";
import CompareTable from "@/components/compare/CompareTable";

export default function ComparePage() {
  const selectedColleges = useCompareStore((s) => s.selectedColleges);
  const addCollege = useCompareStore((s) => s.addCollege);
  const clearAll = useCompareStore((s) => s.clearAll);
  const [search, setSearch] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const suggestions = search.trim()
    ? COLLEGES.filter(
        (c) =>
          !selectedColleges.some((s) => s.id === c.id) &&
          selectedColleges.length < 3 &&
          c.name.toLowerCase().includes(search.toLowerCase())
      ).slice(0, 5)
    : [];

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node) &&
          inputRef.current && !inputRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleSelect = (id: string) => {
    const college = COLLEGES.find((c) => c.id === id);
    if (college) addCollege(college);
    setSearch("");
    setShowDropdown(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Compare Colleges</h1>
          <p className="text-sm text-gray-500 mt-1">Select up to 3 colleges to compare side by side</p>
        </div>
        {selectedColleges.length > 0 && (
          <button
            type="button"
            onClick={clearAll}
            className="px-4 py-2 text-sm font-medium text-red-500 border border-red-300 rounded-lg hover:bg-red-50 transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      <CompareTable />

      {selectedColleges.length < 3 && (
        <div className="mt-8 bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Add More Colleges</h3>
          <div className="relative">
            <input
              ref={inputRef}
              type="text"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setShowDropdown(true); }}
              onFocus={() => setShowDropdown(true)}
              placeholder="Search colleges by name..."
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {showDropdown && suggestions.length > 0 && (
              <div
                ref={dropdownRef}
                className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-30 max-h-60 overflow-y-auto"
              >
                {suggestions.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleSelect(c.id)}
                    className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 transition-colors flex items-center gap-3"
                  >
                    <span className="font-medium">{c.name}</span>
                    <span className="text-gray-400 text-xs">{c.location}</span>
                  </button>
                ))}
              </div>
            )}
            {showDropdown && search.trim() && suggestions.length === 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-30 p-4 text-center text-sm text-gray-400">
                {selectedColleges.length >= 3 ? "Maximum 3 colleges can be compared" : "No colleges found"}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
