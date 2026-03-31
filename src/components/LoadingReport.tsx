"use client";

import { UI_TEXT } from "@/config/constants";

interface LoadingReportProps {
  language: "th" | "en";
  statusMessage?: string;
}

export function LoadingReport({ language, statusMessage }: LoadingReportProps) {
  const t = UI_TEXT[language];

  return (
    <div className="w-full max-w-4xl mx-auto mt-8">
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-3 rounded-full bg-blue-50 px-5 py-2.5">
          <svg className="animate-spin h-5 w-5 text-blue-600" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <span className="text-blue-700 font-medium">
            {statusMessage || t.searching}
          </span>
        </div>
        <p className="text-gray-400 text-sm mt-2">{t.searchingDetail}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className={`rounded-2xl border border-gray-100 bg-white p-6 shadow-sm ${
              i === 3 ? "md:col-span-2" : ""
            }`}
          >
            <div className="animate-pulse">
              <div className="h-5 w-1/3 bg-gray-200 rounded mb-4" />
              <div className="space-y-3">
                <div className="h-4 w-full bg-gray-100 rounded" />
                <div className="h-4 w-5/6 bg-gray-100 rounded" />
                <div className="h-4 w-4/6 bg-gray-100 rounded" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
