"use client";

import { UI_TEXT } from "@/config/constants";
import type { JobTitle } from "@/types";

interface JobTitlesCardProps {
  jobTitles: JobTitle[];
  language: "th" | "en";
}

const frequencyColors = {
  very_common: "bg-blue-100 text-blue-700",
  common: "bg-indigo-100 text-indigo-700",
  moderate: "bg-gray-100 text-gray-600",
} as const;

export function JobTitlesCard({ jobTitles, language }: JobTitlesCardProps) {
  const t = UI_TEXT[language];
  const frequencyLabels = {
    very_common: t.frequencyVeryCommon,
    common: t.frequencyCommon,
    moderate: t.frequencyModerate,
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <svg className="h-5 w-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        {t.commonTitles}
      </h3>
      <div className="space-y-3">
        {jobTitles.map((job, i) => (
          <div key={i} className="flex items-start gap-3">
            <span className="text-gray-400 font-medium text-sm mt-0.5 w-5 shrink-0">
              {i + 1}.
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-medium text-gray-900">{job.title}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${frequencyColors[job.frequency]}`}>
                  {frequencyLabels[job.frequency]}
                </span>
              </div>
              {job.companies.length > 0 && (
                <p className="text-xs text-gray-400 mt-1">
                  {t.companies}: {job.companies.join(", ")}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
