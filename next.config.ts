import type { NextConfig } from "next";
import { readFileSync } from "fs";
import { resolve } from "path";

// Manually load .env.local because the & in the directory path
// breaks Next.js built-in env file loading
try {
  const envPath = resolve(process.cwd(), ".env.local");
  const envContent = readFileSync(envPath, "utf8");
  for (const line of envContent.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex);
    const value = trimmed.slice(eqIndex + 1);
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
} catch {
  // .env.local may not exist in production (env vars set via hosting)
}

const nextConfig: NextConfig = {};

export default nextConfig;
