"use client";

import Link from "next/link";
import { useCompareStore } from "@/store/compareStore";
import Badge from "@/components/ui/Badge";
import StarRating from "@/components/ui/StarRating";

export default function CompareTable() {
  const selectedColleges = useCompareStore((s) => s.selectedColleges);
  const removeCollege = useCompareStore((s) => s.removeCollege);

  if (selectedColleges.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <span className="text-6xl mb-4">🏫</span>
        <h2 className="text-xl font-bold text-gray-800 mb-2">No colleges to compare</h2>
        <p className="text-gray-500 mb-6">Add colleges from the listings to compare them side by side.</p>
        <Link
          href="/colleges"
          className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
        >
          Browse Colleges
        </Link>
      </div>
    );
  }

  if (selectedColleges.length === 1) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <span className="text-5xl mb-4">➕</span>
        <h2 className="text-xl font-bold text-gray-800 mb-2">{selectedColleges[0].name}</h2>
        <p className="text-gray-500 mb-6">Add 1 or 2 more colleges from the listings</p>
        <Link
          href="/colleges"
          className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
        >
          Browse Colleges
        </Link>
      </div>
    );
  }

  const bestFees = Math.min(...selectedColleges.map((c) => c.fees));
  const bestRating = Math.max(...selectedColleges.map((c) => c.rating));
  const bestRank = Math.min(...selectedColleges.map((c) => c.nirf_rank));

  const isBest = (college: (typeof selectedColleges)[number], field: "fees" | "rating" | "nirf_rank") => {
    if (field === "fees") return college.fees === bestFees;
    if (field === "rating") return college.rating === bestRating;
    return college.nirf_rank === bestRank;
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse min-w-[600px]">
        <thead>
          <tr>
            <th className="p-3 border border-gray-200 bg-gray-50 text-left font-semibold text-gray-700 min-w-[140px] sticky left-0 z-10">
              Attributes
            </th>
            {selectedColleges.map((college) => (
              <th key={college.id} className="p-3 border border-gray-200 bg-gray-50 text-center min-w-[200px]">
                <div className="flex items-center justify-center gap-2">
                  <span className="font-semibold text-gray-900">{college.name}</span>
                  <button
                    type="button"
                    onClick={() => removeCollege(college.id)}
                    className="text-gray-400 hover:text-red-500 text-lg leading-none"
                    aria-label={`Remove ${college.name}`}
                  >
                    ✕
                  </button>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="p-3 border border-gray-200 font-medium text-gray-700 text-sm sticky left-0 bg-white z-10">
              College Name
            </td>
            {selectedColleges.map((c) => (
              <td key={c.id} className="p-3 border border-gray-200 text-center text-sm font-semibold text-gray-900">
                {c.name}
              </td>
            ))}
          </tr>
          <tr>
            <td className="p-3 border border-gray-200 font-medium text-gray-700 text-sm sticky left-0 bg-white z-10">
              Type
            </td>
            {selectedColleges.map((c) => (
              <td key={c.id} className="p-3 border border-gray-200 text-center text-sm">
                <span className="inline-flex justify-center">
                  <Badge type={c.type} />
                </span>
              </td>
            ))}
          </tr>
          <tr>
            <td className="p-3 border border-gray-200 font-medium text-gray-700 text-sm sticky left-0 bg-white z-10">
              Location
            </td>
            {selectedColleges.map((c) => (
              <td key={c.id} className="p-3 border border-gray-200 text-center text-sm text-gray-600">
                {c.location}, {c.state}
              </td>
            ))}
          </tr>
          <tr>
            <td className="p-3 border border-gray-200 font-medium text-gray-700 text-sm sticky left-0 bg-white z-10">
              NIRF Rank
            </td>
            {selectedColleges.map((c) => (
              <td key={c.id} className={`p-3 border border-gray-200 text-center text-sm font-medium ${isBest(c, "nirf_rank") ? "bg-green-100 text-green-800 rounded" : ""}`}>
                #{c.nirf_rank}
              </td>
            ))}
          </tr>
          <tr>
            <td className="p-3 border border-gray-200 font-medium text-gray-700 text-sm sticky left-0 bg-white z-10">
              Fees / Year
            </td>
            {selectedColleges.map((c) => (
              <td key={c.id} className={`p-3 border border-gray-200 text-center text-sm font-medium ${isBest(c, "fees") ? "bg-green-100 text-green-800 rounded" : ""}`}>
                ₹{(c.fees / 100000).toFixed(2)} Lakh
              </td>
            ))}
          </tr>
          <tr>
            <td className="p-3 border border-gray-200 font-medium text-gray-700 text-sm sticky left-0 bg-white z-10">
              Rating
            </td>
            {selectedColleges.map((c) => (
              <td key={c.id} className={`p-3 border border-gray-200 text-center text-sm ${isBest(c, "rating") ? "bg-green-100 rounded" : ""}`}>
                <span className="inline-flex justify-center">
                  <StarRating rating={c.rating} size="sm" showNumber />
                </span>
              </td>
            ))}
          </tr>
          <tr>
            <td className="p-3 border border-gray-200 font-medium text-gray-700 text-sm sticky left-0 bg-white z-10">
              Total Seats
            </td>
            {selectedColleges.map((c) => (
              <td key={c.id} className="p-3 border border-gray-200 text-center text-sm text-gray-600">
                {c.total_seats.toLocaleString()}
              </td>
            ))}
          </tr>
          <tr>
            <td className="p-3 border border-gray-200 font-medium text-gray-700 text-sm sticky left-0 bg-white z-10">
              Placements
            </td>
            {selectedColleges.map((c) => (
              <td key={c.id} className="p-3 border border-gray-200 text-center text-sm text-gray-600 max-w-[200px]">
                <span className="block text-left">
                  {c.placements.length > 100 ? c.placements.slice(0, 100) + "..." : c.placements}
                </span>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
