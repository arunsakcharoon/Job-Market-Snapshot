"use client";

import { UI_TEXT } from "@/config/constants";
import { formatTHB } from "@/lib/utils";
import type { SalaryRange } from "@/types";

interface SalaryCardProps {
  salaryRanges: SalaryRange[];
  language: "th" | "en";
}

export function SalaryCard({ salaryRanges, language }: SalaryCardProps) {
  const t = UI_TEXT[language];
  const maxSalary = Math.max(...salaryRanges.map((s) => s.max).filter((v) => v > 0), 1);

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <svg className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        {t.salaryRanges}
      </h3>
      <div className="space-y-4">
        {salaryRanges.map((salary, i) => (
          <div key={i}>
            <div className="flex items-baseline justify-between mb-1">
              <span className="font-medium text-gray-900 text-sm">{salary.role}</span>
              <span className="text-xs text-gray-400">{salary.experienceLevel}</span>
            </div>
            {salary.min === 0 && salary.max === 0 ? (
              <span className="text-sm text-gray-400 italic">N/A</span>
            ) : (
              <>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-gray-700">
                    {formatTHB(salary.min)} - {formatTHB(salary.max)} {salary.currency}{t.perMonth}
                  </span>
                </div>
                <div className="mt-1.5 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full"
                    style={{
                      marginLeft: `${(salary.min / maxSalary) * 100}%`,
                      width: `${((salary.max - salary.min) / maxSalary) * 100}%`,
                    }}
                  />
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
