"use client";

import { UI_TEXT } from "@/config/constants";

interface InsightsCardProps {
  insights: string[];
  language: "th" | "en";
}

export function InsightsCard({ insights, language }: InsightsCardProps) {
  const t = UI_TEXT[language];

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:col-span-2">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <svg className="h-5 w-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        {t.keyInsights}
      </h3>
      <ul className="space-y-2">
        {insights.map((insight, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className="text-amber-400 mt-1 shrink-0">&#9679;</span>
            <span className="text-gray-700">{insight}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
