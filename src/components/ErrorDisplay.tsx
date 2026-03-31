"use client";

import { UI_TEXT } from "@/config/constants";

interface ErrorDisplayProps {
  message: string;
  onRetry: () => void;
  language: "th" | "en";
}

export function ErrorDisplay({ message, onRetry, language }: ErrorDisplayProps) {
  const t = UI_TEXT[language];

  return (
    <div className="w-full max-w-2xl mx-auto mt-8">
      <div className="rounded-2xl border border-red-100 bg-red-50 p-6">
        <div className="flex items-start gap-3">
          <svg className="h-6 w-6 text-red-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
          <div className="flex-1">
            <h3 className="font-semibold text-red-800">{t.error}</h3>
            <p className="text-red-700 mt-1">{message}</p>
          </div>
        </div>
        <button
          onClick={onRetry}
          className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 transition-colors"
        >
          {t.tryAgain}
        </button>
      </div>
    </div>
  );
}
