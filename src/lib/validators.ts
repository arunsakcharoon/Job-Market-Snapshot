import { z } from "zod/v4";
import { APP_CONFIG } from "@/config/constants";

export const analyzeRequestSchema = z.object({
  query: z
    .string()
    .min(APP_CONFIG.QUERY.MIN_LENGTH, "Query must be at least 2 characters")
    .max(APP_CONFIG.QUERY.MAX_LENGTH, "Query must be under 100 characters")
    .regex(
      /^[\p{L}\p{N}\s\-\/&.,()]+$/u,
      "Query contains invalid characters"
    ),
  language: z.enum(["th", "en"]).default("en"),
});

export type ValidatedRequest = z.infer<typeof analyzeRequestSchema>;
