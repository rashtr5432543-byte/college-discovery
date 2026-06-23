"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { COLLEGES } from "@/lib/mockData";
import { useCompareStore } from "@/store/compareStore";
import Badge from "@/components/ui/Badge";
import StarRating from "@/components/ui/StarRating";

const tabs = ["Overview", "Courses", "Placements", "Reviews"] as const;
type Tab = (typeof tabs)[number];

export default function CollegeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const college = COLLEGES.find((c) => c.id === id);
  const [activeTab, setActiveTab] = useState<Tab>("Overview");
  const [saved, setSaved] = useState(false);
  const addCollege = useCompareStore((s) => s.addCollege);
  const removeCollege = useCompareStore((s) => s.removeCollege);
  const isSelected = useCompareStore((s) => s.selectedColleges.some((c) => c.id === id));
  const canAdd = useCompareStore((s) => s.selectedColleges.length < 3);

  if (!college) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <span className="text-6xl mb-4">😕</span>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">College not found</h1>
        <p className="text-gray-500 mb-6">The college you are looking for does not exist.</p>
        <Link href="/colleges" className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
          Back to Colleges
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <nav className="text-sm text-gray-400 mb-6">
        <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
        <span className="mx-2">›</span>
        <Link href="/colleges" className="hover:text-blue-600 transition-colors">Colleges</Link>
        <span className="mx-2">›</span>
        <span className="text-gray-700 font-medium">{college.name}</span>
      </nav>

      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold text-gray-900">{college.name}</h1>
              <Badge type={college.type} />
            </div>
            <p className="text-gray-500 text-sm">📍 {college.location}, {college.state}</p>
            {college.established > 0 && (
              <p className="text-gray-400 text-xs mt-1">Est. {college.established}</p>
            )}
          </div>
          <div className="flex flex-col items-start md:items-end gap-1">
            <span className="text-3xl font-bold text-blue-600">#{college.nirf_rank}</span>
            <span className="text-xs text-gray-400">NIRF Rank</span>
            <StarRating rating={college.rating} size="sm" showNumber />
            <span className="text-xl font-bold text-gray-800 mt-1">₹{(college.fees / 100000).toFixed(2)} Lakh/yr</span>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-6 pt-4 border-t border-gray-100">
          <button
            type="button"
            onClick={() => setSaved((p) => !p)}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            {saved ? "❤️" : "🤍"} {saved ? "Saved" : "Save College"}
          </button>
          <button
            type="button"
            disabled={!isSelected && !canAdd}
            onClick={() => (isSelected ? removeCollege(college.id) : addCollege(college))}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              isSelected
                ? "bg-blue-600 text-white"
                : "border border-gray-300 text-gray-700 hover:bg-gray-50"
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {isSelected ? "✓ Selected for Compare" : canAdd ? "📊 Add to Compare" : "Max 3 Selected"}
          </button>
        </div>
      </div>

      <div className="border-b border-gray-200 mb-6">
        <div className="flex gap-6">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm font-medium transition-colors relative ${
                activeTab === tab
                  ? "text-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />
              )}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "Overview" && (
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <p className="text-gray-700 leading-relaxed mb-6">{college.overview}</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "State", value: college.state },
              { label: "Established", value: college.established },
              { label: "Total Seats", value: college.total_seats.toLocaleString() },
              { label: "Type", value: college.type },
            ].map((info) => (
              <div key={info.label} className="bg-gray-50 rounded-lg p-3 text-center">
                <p className="text-lg font-bold text-gray-900">{info.value}</p>
                <p className="text-xs text-gray-500 mt-0.5">{info.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "Courses" && (
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left p-4 text-sm font-semibold text-gray-700">Course Name</th>
                <th className="text-left p-4 text-sm font-semibold text-gray-700">Duration</th>
                <th className="text-left p-4 text-sm font-semibold text-gray-700">Annual Fees</th>
              </tr>
            </thead>
            <tbody>
              {college.courses.map((course, i) => (
                <tr key={course.id} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  <td className="p-4 text-sm text-gray-900 font-medium">{course.name}</td>
                  <td className="p-4 text-sm text-gray-600">{course.duration}</td>
                  <td className="p-4 text-sm text-gray-900 font-medium">₹{(course.fees / 100000).toFixed(2)} Lakh</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "Placements" && (
        <div className="space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <p className="text-gray-700 leading-relaxed">{college.placements}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-xl p-5 text-center">
              <p className="text-2xl font-bold text-green-700">
                ₹{(8 + Math.max(0, 7 - college.nirf_rank * 0.05)).toFixed(1)} LPA
              </p>
              <p className="text-sm text-green-600 mt-1">Avg Package</p>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 text-center">
              <p className="text-2xl font-bold text-blue-700">
                ₹{(20 + Math.max(0, 25 - college.nirf_rank * 0.15)).toFixed(1)} LPA
              </p>
              <p className="text-sm text-blue-600 mt-1">Highest Package</p>
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-5 text-center">
              <p className="text-2xl font-bold text-purple-700">
                {Math.min(98, 70 + Math.round(college.rating * 5))}%
              </p>
              <p className="text-sm text-purple-600 mt-1">Placement Rate</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === "Reviews" && (
        <div className="space-y-4">
          {college.reviews.map((review) => (
            <div key={review.id} className="bg-white border border-gray-200 rounded-xl p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-gray-900 text-sm">{review.author}</span>
                <StarRating rating={review.rating} size="sm" />
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">{review.text}</p>
              <p className="text-xs text-gray-400 mt-2">June 2024</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
