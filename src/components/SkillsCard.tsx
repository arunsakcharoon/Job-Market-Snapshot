"use client";

import { UI_TEXT } from "@/config/constants";
import type { Skill } from "@/types";

interface SkillsCardProps {
  skills: Skill[];
  language: "th" | "en";
}

const demandColors = {
  high: "bg-green-100 text-green-700",
  medium: "bg-amber-100 text-amber-700",
  low: "bg-gray-100 text-gray-600",
} as const;

export function SkillsCard({ skills, language }: SkillsCardProps) {
  const t = UI_TEXT[language];
  const demandLabels = {
    high: t.demandHigh,
    medium: t.demandMedium,
    low: t.demandLow,
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <svg className="h-5 w-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
        {t.topSkills}
      </h3>
      <div className="space-y-3">
        {skills.map((skill, i) => (
          <div key={i} className="flex items-start gap-3">
            <span className="text-gray-400 font-medium text-sm mt-0.5 w-5 shrink-0">
              {i + 1}.
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-medium text-gray-900">{skill.name}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${demandColors[skill.demandLevel]}`}>
                  {demandLabels[skill.demandLevel]}
                </span>
              </div>
              <p className="text-sm text-gray-500 mt-0.5">{skill.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
