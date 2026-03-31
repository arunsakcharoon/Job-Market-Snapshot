import type { Metadata } from "next";
import { Inter, Noto_Sans_Thai } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai"],
  variable: "--font-noto-sans-thai",
});

export const metadata: Metadata = {
  title: "Job Market Snapshot | วิเคราะห์ตลาดงานไทย",
  description:
    "AI-powered Thai job market analysis. Search trending jobs, in-demand skills, and salary ranges in Thailand. วิเคราะห์ตลาดงานไทยด้วย AI",
  openGraph: {
    title: "Job Market Snapshot",
    description: "AI-powered Thai job market analysis",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" className={`${inter.variable} ${notoSansThai.variable}`}>
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
