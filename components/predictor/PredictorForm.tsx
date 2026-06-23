"use client";

import { useState } from "react";
import type { ExamType, Category } from "@/types";
import { PREDICTOR_DATA, COLLEGES } from "@/lib/mockData";
import CollegeCard from "@/components/college/CollegeCard";
import { CollegeCardSkeleton } from "@/components/ui/Skeleton";

type PageState = "idle" | "loading" | "results";

export default function PredictorForm() {
  const [exam, setExam] = useState<ExamType>("JEE_MAIN");
  const [rank, setRank] = useState("");
  const [category, setCategory] = useState<Category>("GENERAL");
  const [pageState, setPageState] = useState<PageState>("idle");
  const [results, setResults] = useState<typeof COLLEGES>([]);
  const [resultCount, setResultCount] = useState(0);

  const handleSubmit = () => {
    const userRank = Number(rank);
    if (!rank || userRank < 1 || userRank > 999999) return;

    setPageState("loading");

    setTimeout(() => {
      const matched = PREDICTOR_DATA.filter(
        (entry) =>
          entry.exam === exam &&
          entry.closingRanks[category] >= userRank
      );

      const seen = new Set<string>();
      const matchedColleges = matched
        .map((entry) => COLLEGES.find((c) => c.id === entry.collegeId))
        .filter((c): c is (typeof COLLEGES)[number] => {
          if (!c || seen.has(c.id)) return false;
          seen.add(c.id);
          return true;
        });

      setResults(matchedColleges);
      setResultCount(matched.length);
      setPageState("results");
    }, 800);
  };

  const exams: ExamType[] = ["JEE_MAIN", "JEE_ADVANCED"];
  const categories: Category[] = ["GENERAL", "OBC", "SC", "ST"];

  return (
    <div>
      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm space-y-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Select Exam</label>
          <div className="flex gap-2">
            {exams.map((e) => (
              <button
                key={e}
                type="button"
                onClick={() => setExam(e)}
                className={`flex-1 py-3 px-4 rounded-lg font-semibold text-sm transition-colors ${
                  exam === e
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {e === "JEE_MAIN" ? "JEE Main" : "JEE Advanced"}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Enter Your Rank</label>
          <input
            type="number"
            min={1}
            max={999999}
            value={rank}
            onChange={(e) => setRank(e.target.value)}
            placeholder="Enter Your Rank"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
          <div className="flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`flex-1 min-w-[80px] py-3 px-3 rounded-lg font-semibold text-sm transition-colors ${
                  category === cat
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={pageState === "loading" || !rank || Number(rank) < 1 || Number(rank) > 999999}
          className="w-full py-3.5 bg-blue-600 text-white font-bold text-base rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
        >
          {pageState === "loading" ? (
            <>
              <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Predicting...
            </>
          ) : (
            "Predict My Colleges 🎯"
          )}
        </button>
      </div>

      {pageState === "loading" && (
        <div className="mt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <CollegeCardSkeleton key={i} />
            ))}
          </div>
        </div>
      )}

      {pageState === "results" && (
        <div className="mt-8">
          {results.length > 0 ? (
            <>
              <h2 className="text-lg font-bold text-gray-800 mb-4">
                {resultCount} college{resultCount !== 1 ? "s" : ""} found for your rank
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.map((college) => (
                  <CollegeCard key={college.id} college={college} />
                ))}
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <span className="text-5xl mb-4">😔</span>
              <h2 className="text-xl font-bold text-gray-800 mb-2">No colleges found</h2>
              <p className="text-gray-500">Try a higher rank or different category.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
