"use client";

interface LanguageToggleProps {
  language: "th" | "en";
  onChange: (language: "th" | "en") => void;
}

export function LanguageToggle({ language, onChange }: LanguageToggleProps) {
  return (
    <div className="inline-flex rounded-lg border border-gray-200 bg-white p-0.5">
      <button
        onClick={() => onChange("th")}
        className={`rounded-md px-3 py-1 text-sm font-medium transition-colors ${
          language === "th"
            ? "bg-blue-600 text-white"
            : "text-gray-600 hover:text-gray-900"
        }`}
      >
        TH
      </button>
      <button
        onClick={() => onChange("en")}
        className={`rounded-md px-3 py-1 text-sm font-medium transition-colors ${
          language === "en"
            ? "bg-blue-600 text-white"
            : "text-gray-600 hover:text-gray-900"
        }`}
      >
        EN
      </button>
    </div>
  );
}
