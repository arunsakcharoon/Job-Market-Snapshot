"use client";

import { UI_TEXT } from "@/config/constants";
import { formatDate } from "@/lib/utils";
import { SkillsCard } from "./SkillsCard";
import { SalaryCard } from "./SalaryCard";
import { JobTitlesCard } from "./JobTitlesCard";
import { InsightsCard } from "./InsightsCard";
import type { JobMarketReport } from "@/types";

interface ReportDisplayProps {
  report: JobMarketReport;
}

export function ReportDisplay({ report }: ReportDisplayProps) {
  const t = UI_TEXT[report.language];

  return (
    <div className="w-full max-w-4xl mx-auto mt-8">
      {/* Report Header */}
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-gray-900">{report.query}</h2>
        <p className="text-sm text-gray-400 mt-1">
          {t.generatedAt}: {formatDate(report.generatedAt, report.language)}
        </p>
        {report.sources.length > 0 && (
          <p className="text-xs text-gray-400 mt-1">
            {report.sources.length} {t.sources.toLowerCase()}
          </p>
        )}
      </div>

      {/* Report Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {report.topSkills.length > 0 && (
          <SkillsCard skills={report.topSkills} language={report.language} />
        )}
        {report.salaryRanges.length > 0 && (
          <SalaryCard salaryRanges={report.salaryRanges} language={report.language} />
        )}
        {report.commonJobTitles.length > 0 && (
          <JobTitlesCard jobTitles={report.commonJobTitles} language={report.language} />
        )}
        {report.keyInsights.length > 0 && (
          <InsightsCard insights={report.keyInsights} language={report.language} />
        )}
      </div>

      {/* Sources */}
      {report.sources.length > 0 && (
        <div className="mt-8 rounded-2xl border border-gray-100 bg-gray-50 p-5">
          <h4 className="text-sm font-semibold text-gray-600 mb-2">{t.sources}</h4>
          <ul className="space-y-1">
            {report.sources.map((source, i) => (
              <li key={i} className="text-xs text-gray-400 truncate">
                <a
                  href={source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-500 transition-colors"
                >
                  {source}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
