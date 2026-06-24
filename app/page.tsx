"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { COLLEGES } from "@/lib/mockData";
import CollegeCard from "@/components/college/CollegeCard";

const topColleges = [...COLLEGES].sort((a, b) => a.nirf_rank - b.nirf_rank).slice(0, 6);

const howItWorks = [
  {
    icon: "🔍",
    title: "Search",
    description: "Browse our comprehensive database of top Indian engineering colleges and find the ones that match your preferences.",
  },
  {
    icon: "📊",
    title: "Compare",
    description: "Select up to 3 colleges and compare them side by side across key metrics like fees, ratings, placements, and more.",
  },
  {
    icon: "🎯",
    title: "Predict",
    description: "Enter your JEE rank and category to get personalized college predictions based on previous year cutoff data.",
  },
];

const stats = [
  { number: "20+", label: "Colleges" },
  { number: "28", label: "States" },
  { number: "50+", label: "Courses" },
  { number: "1L+", label: "Students Helped" },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  return (
    <div>
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Find Your Dream College</h1>
          <p className="text-lg md:text-xl text-blue-100 mb-8">
            Discover, compare and predict colleges based on your JEE rank
          </p>
          <div className="flex items-center bg-white rounded-xl overflow-hidden shadow-lg max-w-xl mx-auto">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for colleges..."
              className="flex-1 px-5 py-4 text-gray-900 placeholder-gray-400 outline-none text-sm"
              onKeyDown={(e) => {
                if (e.key === "Enter" && query.trim()) {
                  router.push(`/colleges?search=${encodeURIComponent(query.trim())}`);
                }
              }}
            />
            <button
              type="button"
              onClick={() => {
                if (query.trim()) router.push(`/colleges?search=${encodeURIComponent(query.trim())}`);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-4 text-sm transition-colors"
            >
              Search Colleges
            </button>
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl md:text-4xl font-bold text-blue-600">{stat.number}</p>
                <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Top Ranked Colleges by NIRF</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topColleges.map((college) => (
            <CollegeCard key={college.id} college={college} />
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            href="/colleges"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            View All Colleges
          </Link>
        </div>
      </section>

      <section className="bg-white py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-10 text-center">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {howItWorks.map((item) => (
              <div key={item.title} className="text-center p-6">
                <span className="text-5xl block mb-4">{item.icon}</span>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-200 py-6 text-center text-sm text-gray-400">
        © 2026 CollegeDiscover. All rights reserved.
      </footer>
    </div>
  );
}
