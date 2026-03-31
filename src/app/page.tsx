"use client";

import { useState, useCallback, useRef } from "react";
import { UI_TEXT } from "@/config/constants";
import { LanguageToggle } from "@/components/LanguageToggle";
import { SearchForm } from "@/components/SearchForm";
import { LoadingReport } from "@/components/LoadingReport";
import { ErrorDisplay } from "@/components/ErrorDisplay";
import { ReportDisplay } from "@/components/ReportDisplay";
import type { JobMarketReport, StreamEvent } from "@/types";

export default function Home() {
  const [language, setLanguage] = useState<"th" | "en">("th");
  const [report, setReport] = useState<JobMarketReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>("");
  const lastQueryRef = useRef<string>("");

  const t = UI_TEXT[language];

  const handleSearch = useCallback(
    async (query: string) => {
      lastQueryRef.current = query;
      setLoading(true);
      setError(null);
      setReport(null);
      setStatusMessage("");

      try {
        const response = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query, language }),
        });

        // Handle non-streaming error responses
        if (response.status === 429 || response.status === 400) {
          const data = await response.json();
          setError(data.message || t.error);
          setLoading(false);
          return;
        }

        if (!response.body) {
          setError(t.error);
          setLoading(false);
          return;
        }

        // Read streaming response
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          // Keep the last incomplete line in the buffer
          buffer = lines.pop() || "";

          for (const line of lines) {
            if (!line.trim()) continue;
            try {
              const event: StreamEvent = JSON.parse(line);

              if (event.type === "status" && event.message) {
                setStatusMessage(event.message);
              } else if (event.type === "result" && event.data) {
                setReport(event.data);
                setLoading(false);
              } else if (event.type === "error" && event.message) {
                setError(event.message);
                setLoading(false);
              }
            } catch {
              // Skip malformed lines
            }
          }
        }

        // Process any remaining buffer
        if (buffer.trim()) {
          try {
            const event: StreamEvent = JSON.parse(buffer);
            if (event.type === "result" && event.data) {
              setReport(event.data);
            } else if (event.type === "error" && event.message) {
              setError(event.message);
            }
          } catch {
            // Skip malformed data
          }
        }
      } catch {
        setError(t.error);
      } finally {
        setLoading(false);
      }
    },
    [language, t.error]
  );

  const handleRetry = useCallback(() => {
    if (lastQueryRef.current) {
      handleSearch(lastQueryRef.current);
    }
  }, [handleSearch]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-gray-100 bg-white">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">{t.appTitle}</h1>
            <p className="text-sm text-gray-400">{t.appSubtitle}</p>
          </div>
          <LanguageToggle language={language} onChange={setLanguage} />
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-5xl mx-auto px-4 py-12 w-full">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">{t.appTitle}</h2>
          <p className="text-gray-500">{t.appSubtitle}</p>
        </div>

        <SearchForm onSubmit={handleSearch} loading={loading} language={language} />

        {loading && (
          <LoadingReport language={language} statusMessage={statusMessage} />
        )}

        {error && !loading && (
          <ErrorDisplay message={error} onRetry={handleRetry} language={language} />
        )}

        {report && !loading && <ReportDisplay report={report} />}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white">
        <div className="max-w-5xl mx-auto px-4 py-4 text-center">
          <p className="text-xs text-gray-400">{t.poweredBy}</p>
          <p className="text-xs text-gray-300 mt-1">{t.disclaimer}</p>
        </div>
      </footer>
    </div>
  );
}
