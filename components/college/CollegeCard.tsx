"use client";

import Link from "next/link";
import { useState } from "react";
import type { College } from "@/types";
import { useCompareStore } from "@/store/compareStore";
import Badge from "@/components/ui/Badge";
import StarRating from "@/components/ui/StarRating";
import { CollegeCardSkeleton } from "@/components/ui/Skeleton";

interface CollegeCardProps {
  college: College;
  isLoading?: boolean;
}

export default function CollegeCard({ college, isLoading }: CollegeCardProps) {
  const [saved, setSaved] = useState(false);
  const addCollege = useCompareStore((s) => s.addCollege);
  const removeCollege = useCompareStore((s) => s.removeCollege);
  const selected = useCompareStore((s) =>
    s.selectedColleges.some((c) => c.id === college.id)
  );
  const canAdd = useCompareStore((s) => s.selectedColleges.length < 3);

  if (isLoading) return <CollegeCardSkeleton />;

  const feesLakh = (college.fees / 100000).toFixed(2);

  return (
    <div className="border border-gray-200 rounded-xl p-4 bg-white transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <div className="flex items-start justify-between mb-2">
        <Badge type={college.type} />
        {college.nirf_rank > 0 && (
          <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
            #{college.nirf_rank}
          </span>
        )}
      </div>

      <Link href={`/colleges/${college.id}`}>
        <h3 className="text-lg font-bold text-gray-900 hover:text-blue-600 transition-colors">
          {college.name}
        </h3>
      </Link>

      <p className="text-sm text-gray-500 mt-1">
        📍 {college.location}, {college.state}
      </p>

      <div className="flex items-center gap-2 mt-2">
        <StarRating rating={college.rating} size="sm" />
        <span className="text-xs text-gray-400">({college.reviews.length} reviews)</span>
      </div>

      <p className="text-lg font-bold text-blue-600 mt-2">
        ₹{feesLakh} Lakh/year
      </p>

      {college.established > 0 && (
        <p className="text-xs text-gray-400 mt-1">Est. {college.established}</p>
      )}

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
        <div className="relative group">
          <button
            type="button"
            disabled={!selected && !canAdd}
            onClick={() => (selected ? removeCollege(college.id) : addCollege(college))}
            className={`flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg border transition-colors ${
              selected
                ? "bg-blue-600 text-white border-blue-600"
                : "border-gray-300 text-gray-600 hover:border-blue-400 hover:text-blue-600"
            } disabled:opacity-40 disabled:cursor-not-allowed`}
            title="Compare college"
          >
            <span className={`w-4 h-4 rounded border flex items-center justify-center text-[10px] ${
              selected ? "bg-white border-white text-blue-600" : "border-gray-400 bg-transparent"
            }`}>
              {selected && "✓"}
            </span>
            Compare
          </button>
          {!selected && !canAdd && (
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              Max 3
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setSaved((p) => !p)}
          className="text-lg transition-transform hover:scale-110"
          aria-label={saved ? "Unsave college" : "Save college"}
        >
          {saved ? "❤️" : "🤍"}
        </button>
      </div>
    </div>
  );
}
