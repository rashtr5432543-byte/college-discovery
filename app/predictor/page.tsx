"use client";

import PredictorForm from "@/components/predictor/PredictorForm";

export default function PredictorPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">College Predictor</h1>
        <p className="text-sm text-gray-500 mt-1">
          Predict your chances of getting into top colleges based on your JEE rank and category
        </p>
      </div>
      <PredictorForm />
    </div>
  );
}
