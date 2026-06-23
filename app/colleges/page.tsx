"use client";

import { Suspense, useState, useMemo, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { COLLEGES } from "@/lib/mockData";
import type { CollegeFilters } from "@/types";
import CollegeCard from "@/components/college/CollegeCard";
import CollegeSearch from "@/components/college/CollegeSearch";
import CollegeFiltersPanel from "@/components/college/CollegeFilters";
import { CollegeCardSkeleton } from "@/components/ui/Skeleton";
import { useCompareStore } from "@/store/compareStore";

const PER_PAGE = 9;

function CollegesPageContent() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get("search") || "";

  const [filters, setFilters] = useState<CollegeFilters>({ search: initialSearch });
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);

  const selectedColleges = useCompareStore((s) => s.selectedColleges);
  const addCollege = useCompareStore((s) => s.addCollege);
  const removeCollege = useCompareStore((s) => s.removeCollege);
  const clearAll = useCompareStore((s) => s.clearAll);

  const handleFilterChange = useCallback((newFilters: CollegeFilters) => {
    setLoading(true);
    setFilters(newFilters);
    setPage(1);
    setTimeout(() => setLoading(false), 500);
  }, []);

  const filtered = useMemo(() => {
    let result = [...COLLEGES];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.location.toLowerCase().includes(q) ||
          c.state.toLowerCase().includes(q) ||
          c.type.toLowerCase().includes(q)
      );
    }

    if (filters.type) {
      result = result.filter((c) => c.type === filters.type);
    }

    if (filters.state) {
      result = result.filter((c) => c.state === filters.state);
    }

    if (filters.minFees) {
      result = result.filter((c) => c.fees >= filters.minFees!);
    }

    if (filters.maxFees) {
      result = result.filter((c) => c.fees <= filters.maxFees!);
    }

    if (filters.minRating) {
      result = result.filter((c) => c.rating >= filters.minRating!);
    }

    if (filters.sortBy) {
      switch (filters.sortBy) {
        case "nirf_rank":
          result.sort((a, b) => a.nirf_rank - b.nirf_rank);
          break;
        case "rating":
          result.sort((a, b) => b.rating - a.rating);
          break;
        case "fees":
          result.sort((a, b) => a.fees - b.fees);
          break;
      }
    }

    return result;
  }, [filters]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const startItem = (page - 1) * PER_PAGE + 1;
  const endItem = Math.min(page * PER_PAGE, filtered.length);

  const getPageNumbers = () => {
    const pages: number[] = [];
    const start = Math.max(1, page - 2);
    const end = Math.min(totalPages, page + 2);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Explore Colleges
          {!loading && <span className="text-gray-400 font-normal text-lg ml-2">({filtered.length})</span>}
        </h1>
      </div>

      <div className="mb-6">
        <CollegeSearch
          initialValue={initialSearch}
          onSearch={(value) => handleFilterChange({ ...filters, search: value })}
          resultCount={loading ? undefined : filtered.length}
        />
      </div>

      <div className="md:flex md:gap-8">
        <CollegeFiltersPanel onFilterChange={handleFilterChange} initialFilters={filters} />

        <div className="flex-1 min-w-0 mt-4 md:mt-0">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <CollegeCardSkeleton key={i} />
              ))}
            </div>
          ) : paginated.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginated.map((college) => (
                  <CollegeCard key={college.id} college={college} />
                ))}
              </div>

              <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-500">
                  Showing {startItem}–{endItem} of {filtered.length} colleges
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={page === 1}
                    onClick={() => setPage((p) => p - 1)}
                    className="px-3 py-1.5 text-sm font-medium border border-gray-300 rounded-lg disabled:opacity-30 hover:bg-gray-50 transition-colors"
                  >
                    Previous
                  </button>
                  {getPageNumbers().map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPage(p)}
                      className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                        p === page
                          ? "bg-blue-600 text-white"
                          : "border border-gray-300 hover:bg-gray-50"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                  <button
                    type="button"
                    disabled={page === totalPages}
                    onClick={() => setPage((p) => p + 1)}
                    className="px-3 py-1.5 text-sm font-medium border border-gray-300 rounded-lg disabled:opacity-30 hover:bg-gray-50 transition-colors"
                  >
                    Next
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <span className="text-5xl mb-4">🔎</span>
              <h2 className="text-xl font-bold text-gray-800 mb-2">No colleges match your filters</h2>
              <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
            </div>
          )}
        </div>
      </div>

      {selectedColleges.length >= 2 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-40 px-4 py-3">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-sm font-semibold text-gray-700">Compare ({selectedColleges.length}):</span>
              {selectedColleges.map((c) => (
                <span
                  key={c.id}
                  className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-sm px-3 py-1 rounded-full"
                >
                  {c.name}
                  <button
                    type="button"
                    onClick={() => removeCollege(c.id)}
                    className="hover:text-red-500 leading-none"
                  >
                    ✕
                  </button>
                </span>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={clearAll}
                className="text-sm text-gray-500 hover:text-gray-700 font-medium"
              >
                Clear All
              </button>
              <Link
                href="/compare"
                className="px-5 py-2 bg-blue-600 text-white font-semibold text-sm rounded-lg hover:bg-blue-700 transition-colors"
              >
                Compare Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CollegesPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-8"><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{Array.from({ length: 6 }, (_, i) => <CollegeCardSkeleton key={i} />)}</div></div>}>
      <CollegesPageContent />
    </Suspense>
  );
}
